import { FC, useState } from 'react';
import * as yup from 'yup';
import { Radio } from 'antd';

import { Box, Button, Flex, Modal, Text } from 'atoms';
import { Form, Formik, FormikHelpers } from 'formik';
import { FormInput } from 'molecules';

import useConnections from 'pages/Connections/context/connections';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

const SupervisorValidationSchema = yup.object().shape({
	reasons: yup.string().required('Reason is required'),
	description: yup.string().trim().max(1024, 'Maximum 1024 characters allowed'),
	reasonVal : yup.number()
});

type SupervisorType = {
	reasons: [];
	description?: any;
	reasonVal : number;
};

export type BreakDeclineReasonsProps = {
	show: boolean;
	onSubmit?: (
		values?: SupervisorType,
		formikHelpers?: FormikHelpers<SupervisorType>
	) => void | Promise<void>;
	onClose?: () => void;
	title?: string;
	description?: any;
	reasons?: any;
	reasonVal?: Number;
	submitButtonText?: string;
	isBreakConnection?: boolean; // New prop to differentiate between break and decline
};

export const BreakDeclineReasonsConnection: FC<BreakDeclineReasonsProps> = ({
	onSubmit,
	show,
	onClose,
	title,
	submitButtonText,
	isBreakConnection = false, // Default to false (decline scenario)
}) => {
	const {
		//state: { declineReasons },
		//actions: { fetchDeclineReasons },
	} = useConnections();

	// useEffect(() => {
	// 	if (show) fetchDeclineReasons({ all: true });
	// }, [show]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue] = useState({
		reasons: undefined,
		description: undefined,
		reasonVal : undefined
	});

	// Reasons for breaking an existing connection (coachee/coach)
	const breakConnectionReasons = [
		{
			name: 'It feels like we are not best suited to work together',
			value: '1',
		},
		{
			name: 'There might be conflict of interest',
			value: '2',
		},
		{
			name: 'My circumstances have changed',
			value: '3',
		},
		{
			name: 'Other',
			value: '4',
		},
	];

	// Reasons for declining a coaching request (coach) - DIFFERENT from break reasons
	const declineRequestReasons = [
		{
			name: 'It feels like we are not best suited to work together',
			value: '5',
		},
		{
			name: 'There might be conflict of interest',
			value: '6',
		},
		{
			name: 'My circumstances have changed',
			value: '7',
		},
		{
			name: 'Other',
			value: '8',
		},
	];

	// Select the appropriate reasons based on the scenario
	let reasonsList = isBreakConnection ? breakConnectionReasons : declineRequestReasons;

	return (
		<Modal isOpen={show} onClose={onClose} minWidthPct={50}>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues: any) => {
					onSubmitHandler({ 
						...formValues, 
						reasons: [formValues?.reasons],
						reasonVal: formValues?.reasonVal,
						isBreakConnection: isBreakConnection // Add flag to identify break vs decline
					});
				}}
				enableReinitialize
				validationSchema={SupervisorValidationSchema}
			>
				{({ values, setFieldValue }) => (
					<Form>
						<Box p="10px" minWidth={'500px'}>
							<Box m="20px">
							<Text
								fontSize="h4"
								fontFamily={'Archivo-Bold'}
								marginBottom="1.5rem"
								textTransform="capitalize"
							>
								{title || 'Decline coaching request'}
							</Text>

							<Text mb="1.6rem">
								{ "Tell us why you don't want to continue with this connection."
								}
							</Text>

								<Box mb="1rem">
									{' '}
				<Radio.Group
					name="reasons"
					onChange={(checkedValues: any) => {
						// Find the selected reason object to get both name and value
						const selectedReason = reasonsList.find(r => r.name === checkedValues?.target?.value);
						setFieldValue('reasons', selectedReason?.name);
						setFieldValue('reasonVal', selectedReason?.value);
					}}
				>
					{reasonsList?.map((x: any) => {
						return (
							<Box width="100%" mb="8px" key={x?.value}>
								<Radio value={x?.name}>{x?.name}</Radio>
							</Box>
						);
					})}
				</Radio.Group>
								</Box>

								<FormInput
									label="Additional information (Only visible to the My Coaching Place team)"
									name="description"
									showOptional={true}
									type="textarea"
									onChange={(e: any) => {
										setFieldValue('description', e.target.value);
									}}
								/>

								{values?.reasons && (
									<Text color="primary.150">
										This will not be shared with the requester.
									</Text>
								)}

								<Flex mt="2rem" mb="3rem">
									<Button
										type="submit"
										textDecoration="capitalize"
										disabled={!values?.reasons}
									>
										{submitButtonText || 'Decline request'}
									</Button>
									<Button ml="1rem" variant="secondary" onClick={onClose}>
										Cancel
									</Button>
								</Flex>
							</Box>
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

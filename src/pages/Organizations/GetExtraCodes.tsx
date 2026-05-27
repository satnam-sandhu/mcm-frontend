import { FC, useState, useEffect } from 'react';
import * as yup from 'yup';
import { Form, Formik, FormikHelpers } from 'formik';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Flex, Modal, Text } from 'atoms';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { FormInput } from 'molecules';

const SupervisorValidationSchema = yup.object().shape({
	// isAccredited: yup.boolean().required(Supervisor.isAccredited.required),
});

type SupervisorType = {
	sessionPackageType?: string;
};

export type ExtraCodesProps = {
	show: boolean;
	onSubmit?: (
		values?: SupervisorType,
		formikHelpers?: FormikHelpers<SupervisorType>
	) => void | Promise<void>;
	onClose?: () => void;
	defaultValue?: any;
};

export const GetExtraCodes: FC<ExtraCodesProps> = ({ onSubmit, show, onClose, defaultValue }) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue, setInitialValue] = useState({
		sessionPackageType: undefined,
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	return (
		<Modal isOpen={show} onClose={onClose} minWidthPct={window?.screen?.width < 700 ? 90 : 50}>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues, actions) => {
					onSubmitHandler(formValues);
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}}
				enableReinitialize
				validationSchema={SupervisorValidationSchema}
			>
				{({ values, isSubmitting }) => (
					<Form>
						<Box p="10px" minWidth={{ xs: '100%', md: '500px' }}>
							{/* Actual Form */}
							<Box m="20px">
								<Text fontSize="h4" fontFamily={'Archivo-Bold'} marginBottom="3rem">
									Add Codes
									<MemoCloseIcon
										fill="black"
										stroke="black"
										style={{
											cursor: 'pointer',
											float: 'right',
										}}
										onClick={onClose}
									/>
								</Text>

								<FormInput
									name="extraCode"
									label="How many codes?"
									placeholder="Codes"
								/>

								<Flex mt="2rem" mb="3rem">
									<Button type="submit" disabled={isSubmitting}>
										Add Codes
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

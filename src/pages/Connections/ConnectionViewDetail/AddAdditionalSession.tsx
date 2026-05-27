import { Box, Button, Flex, Modal, Text } from 'atoms';
import { Form, Formik, FormikHelpers } from 'formik';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
//import { Debug } from 'molecules/Debug';
import { FormInput } from 'molecules/FormInput';
import MemoCloseIcon from 'assets/icons/CloseIcon';
import { FC, useState } from 'react';
import * as yup from 'yup';
//import Strings from '../../strings';

//const { Supervisor } = Strings;

const SupervisorValidationSchema = yup.object().shape({
	// isAccredited: yup.boolean().required(Supervisor.isAccredited.required),
	// supervisionType: yup.string().trim().required(Supervisor.supervisionType.required),
	// supervisionHours: yup.number().required(Supervisor.supervisionHours.required),
	// timezone: yup.string().trim().required(Supervisor.timezone.required),
	// timeToStart: yup.string().trim().required(Supervisor.timeToStart.required),
});

type SupervisorType = {
	count?: string;
	//usersList?: any;
};

export type AdditionalSessionProps = {
	show: boolean;
	onSubmit?: (
		values?: SupervisorType,
		formikHelpers?: FormikHelpers<SupervisorType>
	) => void | Promise<void>;
	onClose?: () => void;
};

export const AddAdditionalSession: FC<AdditionalSessionProps> = ({ onSubmit, show, onClose }) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue] = useState({
		couny: undefined,
	});

	return (
		<Modal isOpen={show} onClose={onClose}>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues: any, actions) => {
					onSubmitHandler(formValues);
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}}
				enableReinitialize
				validationSchema={SupervisorValidationSchema}
			>
				{({ values, setFieldValue, isSubmitting }) => (
					<Form>
						<Box p="10px" minWidth={'500px'}>
							{/* Actual Form */}
							<Box m="20px">
								<Text
									fontSize="h4"
									fontFamily={'Archivo-Bold'}
									marginBottom="3rem"
									textTransform="capitalize"
								>
									Add additional sessions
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
									label="Additional sessions"
									name="count"
									placeholder="Additional sessions"
								/>

								<Flex mt="2rem" mb="3rem">
									<Button
										type="submit"
										textDecoration="capitalize"
										disabled={isSubmitting}
									>
										Add sessions
									</Button>
									<Button ml="1rem" variant="secondary" onClick={onClose}>
										Cancel
									</Button>
								</Flex>
							</Box>
							{/* Submit */}
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

import { FC, useState } from 'react';
import * as yup from 'yup';
import { Form, Formik, FormikHelpers } from 'formik';

import { Box, Button, Flex, Modal, Text } from 'atoms';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { FormInput, FormSelect } from 'molecules';
import RadioButtonGroup from 'molecules/RadioBtnGroup';
import MemoCloseIcon from 'assets/icons/CloseIcon';

const SupervisorValidationSchema = yup.object().shape({
	// isAccredited: yup.boolean().required(Supervisor.isAccredited.required),
	// supervisionType: yup.string().trim().required(Supervisor.supervisionType.required),
	// supervisionHours: yup.number().required(Supervisor.supervisionHours.required),
	// timezone: yup.string().trim().required(Supervisor.timezone.required),
	// timeToStart: yup.string().trim().required(Supervisor.timeToStart.required),
});

type SupervisorType = {
	isAccredited: any;
	coachingBody: any;
	supervisionType: any;
	supervisionHours: any;
	timezone: any;
	timeToStart: any;
};

export type FindSupervisorProps = {
	show: boolean;
	onSubmit?: (
		values?: SupervisorType,
		formikHelpers?: FormikHelpers<SupervisorType>
	) => void | Promise<void>;
	onClose?: () => void;
};

export const FindSupervisor: FC<FindSupervisorProps> = ({ onSubmit, show, onClose }) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue] = useState({
		isAccredited: 'false',
		coachingBody: undefined,
		supervisionType: undefined,
		supervisionHours: 1,
		timezone: undefined,
		timeToStart: 'month',
	});

	return (
		<Modal isOpen={show} onClose={onClose}>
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
				{({ values, setFieldValue, isSubmitting }) => (
					<Form>
						<Box p="10px">
							{/* Actual Form */}
							<Box m="20px">
								<Text
									as="h3"
									fontSize="h1"
									fontWeight="semibold"
									marginBottom="3rem"
								>
									Supervisor Finder{' '}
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
								<Text mb="20px" fontFamily="Poppins-Regular">
									Please fill in the information below to help us match you <br />{' '}
									with a supervisor and we will contact you very soon.
								</Text>
								<Box mb="2rem">
									<RadioButtonGroup
										label="Are you working towards a credential, eg ICF ACC?"
										onChange={(value: any) => {
											setFieldValue('isAccredited', value);
										}}
										selectedValue={values?.isAccredited}
										items={[
											{
												label: 'Yes',
												value: 'true',
											},
											{
												label: 'No',
												value: 'false',
											},
										]}
									/>
								</Box>

								{values.isAccredited === 'true' && (
									<FormSelect
										name="coachingBody"
										label="For which coaching body?"
										placeholder="Select Coaching Body"
										options={[
											{
												label: 'ICF',
												value: 'icf',
											},
											{
												label: 'AC',
												value: 'ac',
											},
											{
												label: 'EMCC',
												value: 'emcc',
											},
											{
												label: 'IAC',
												value: 'iac',
											},
											{
												label: 'Other',
												value: 'other',
											},
										]}
									/>
								)}

								<FormSelect
									name="supervisionType"
									label="Are you looking for"
									placeholder="Select Supervision Type"
									options={[
										{
											label: 'Group Supervision',
											value: 'group',
										},
										{
											label: '1:1 Supervision',
											value: 'one',
										},
										{
											label: 'Both',
											value: 'both',
										},
									]}
								/>

								<FormInput
									label="How many hours of supervision you need (approx)?"
									name="supervisionHours"
									placeholder="Enter hours"
								/>

								<FormSelect
									name="timezone"
									label="Which Timezone do you need?"
									placeholder="Select Timezone"
									options={[
										{
											label: 'EST',
											value: 1,
										},
										{
											label: 'GMT',
											value: 2,
										},
										{
											label: 'MST',
											value: 3,
										},
										{
											label: 'IST',
											value: 4,
										},
									]}
								/>

								<Box mb="4rem">
									<RadioButtonGroup
										label="How soon do you want to start the supervision session?"
										onChange={(value: any) => {
											setFieldValue('timeToStart', value);
										}}
										selectedValue={values?.timeToStart}
										items={[
											{
												label: 'This week',
												value: 'week',
											},
											{
												label: 'This Month',
												value: 'month',
											},
											{
												label: 'I’m in no hurry',
												value: 'nohurry',
											},
										]}
									/>
								</Box>
							</Box>
							{/* Submit */}

							<Flex justifyContent="center" alignItems="center" marginBottom="3rem">
								<Button
									variant="transparent"
									px="30px"
									py="5px"
									border="1px solid"
									borderColor="secondary.50"
									mr="2rem"
									onClick={onClose}
								>
									Cancel
								</Button>

								<Button
									variant="secondary"
									px="30px"
									py="5px"
									type="submit"
									disabled={isSubmitting}
								>
									Find Supervisor
								</Button>
							</Flex>
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

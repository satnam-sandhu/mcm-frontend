import { Box, Button, Grid, Text } from 'atoms';
import { Form, Formik, FormikHelpers } from 'formik';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { FormInput } from 'molecules/FormInput';
import { FormSelect } from 'molecules/FormSelect';
import { Radio } from 'antd';
import { FC, useState } from 'react';
import * as yup from 'yup';
import { PageHeader, PageFooter } from 'molecules';
import Strings from '../../strings';
import { TimeZones } from 'settings/timezones';

const { Supervisor } = Strings;

const SupervisorValidationSchema = yup.object().shape({
	accrediation: yup.boolean().required(Supervisor.accrediation.required),
	supervisionType: yup.string().trim().required(Supervisor.supervisionType.required),
	hours: yup
		.number()
		.required(Supervisor.supervisionHours.required)
		.moreThan(0, 'Hours must be greater than 0')
		.max(9999.99, 'Hours must be less than or equal to 9999.99'),
	timezone: yup.string().trim().required(Supervisor.timezone.required),
	priority: yup.string().trim().required(Supervisor.priority.required),
});

type SupervisorType = {
	accrediation: any;
	coachingBody?: any;
	supervisionType: any;
	hours: any;
	timezone?: any;
	priority?: any;
};

export type FindSupervisorProps = {
	show?: boolean;
	onSubmit?: (
		values?: SupervisorType,
		formikHelpers?: FormikHelpers<SupervisorType>
	) => void | Promise<void>;
	onClose?: () => void;
	user: any;
};

export const FindSupervisor: FC<FindSupervisorProps> = ({ onSubmit, show, onClose, user }) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	const [initialValue] = useState({
		accrediation: false,
		coachingBody: undefined,
		supervisionType: undefined,
		hours: 1,
		timezone: undefined,
		priority: '2',
		timezone: 'Europe/London',
	});

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues, actions) => {
				let newVal: any = {
					...formValues,
					coach: user?._id,
					priority: parseInt(formValues?.priority),
					timezone: TimeZones?.find((x: any) => x?.value === formValues?.timezone),
				};
				onSubmitHandler(newVal);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={SupervisorValidationSchema}
		>
			{({ values, errors, setFieldValue, isSubmitting }) => (
				<Form>
					<Box p="10px">
						<PageHeader title={'Supervisor finder'} pl="10px"></PageHeader>
						{/* Actual Form */}
						<Box
							m="20px"
							py="3.2rem"
							px="3.2rem"
							bg="white"
							boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
							borderRadius="5px"
							mb="8rem"
							width={{ xs: '100%', md: '70%' }}
						>
							<Grid gridColumnGap="24px" gridRowGap={'1rem'}>
								<Box mb="2rem">
									<Text mb="24px" fontFamily={'semibold'} fontSize={'1.6rem'}>
										Are you working towards a credential, eg ICF ACC?
									</Text>
									<Radio.Group
										name="accrediation"
										defaultValue={1}
										style={{ width: '100%' }}
										value={values?.accrediation}
										onChange={(e) => {
											setFieldValue('accrediation', e.target.value);
										}}
									>
										<Radio value={true}>Yes</Radio>
										<Radio value={false}>No</Radio>
									</Radio.Group>
								</Box>

								{values?.accrediation && (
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
									label="Type of supervision"
									placeholder="Select Supervision Type"
									options={[
										{
											label: 'Group Supervision',
											value: 1,
										},
										{
											label: '1:1 Supervision',
											value: 2,
										},
										{
											label: 'Both',
											value: 3,
										},
									]}
								/>

								<FormInput
									label="How many hours of supervision would you like?"
									name="hours"
									placeholder="Enter hours"
								/>

								<FormSelect
									name="timezone"
									label="Preferred Timezone"
									placeholder="Select Timezone"
									options={TimeZones}
								/>

								<Box mb="4rem">
									<FormSelect
										name="priority"
										label="How soon would you like to start supervision?"
										placeholder="Select Supervision session"
										options={[
											{
												label: 'Within a month',
												value: 1,
											},
											{
												label: 'Within the next few months',
												value: 2,
											},
											{
												label: 'As soon as possible',
												value: 3,
											},
										]}
									/>
								</Box>
							</Grid>
						</Box>

						<PageFooter isForm={true}>
							<Button type="submit" disabled={isSubmitting}>
								Find Supervisor
							</Button>
							<Button variant="secondary" onClick={onClose}>
								Cancel
							</Button>
						</PageFooter>
					</Box>
				</Form>
			)}
		</Formik>
	);
};

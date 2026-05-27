import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';
import moment from 'moment';
import { Input } from 'antd';
import { isEmpty } from 'lodash';
import { toast as message } from 'react-toastify';

import { Box, Button, Flex, Grid, Text, Icon } from 'atoms';
import { FormInput, FormDatePicker, PageFooter, FormSelect } from 'molecules';

import { Debug } from 'molecules/Debug';

import useReports from 'pages/Reports/context/reports';

const NewUserValidationSchema = yup.object().shape({
	sessionType: yup.string().required('Session type is required'),
	superVisorName: yup
		.string()
		.min(2, 'Supervisor name should accept a minimum 2 characters length')
		.max(20, 'Supervisor name should accept a maximum 20 characters length')
		.required('Supervisor name is required.'),
	email: yup.string().email('Enter valid email').required('Email required'),
	sessionDate: yup.string().required('Date field is required'),
	// sessionEndDate: yup
	// 	.date()
	// 	.required('End date is required')
	// 	.when('sessionDate', (startDate, schema) => {
	// 		if (startDate) {
	// 			return schema.min(startDate, 'End date must be after start date');
	// 		}
	// 		return schema;
	// 	}),
	durationOfSession: yup
		.number()
		.positive('Duration must be a positive number')
		.max(10000, 'Duration of session should accept maximum 10000')
		.test(
			'is-decimal',
			'Duration of session should be a decimal with maximum two digits',
			(val: any) => {
				let patternTwoDigisAfterComma = /^\d+(\.\d{0,2})?$/;
				if (val != undefined) {
					return patternTwoDigisAfterComma.test(val);
				}
				return true;
			}
		),
	supervisionType: yup.string().trim().required('Supervision type is required'),
	reflectionOrLearnings: yup
		.string()
		.max(10000, 'Learnings should accept maximum 10000 characters allowed'),
	applicationInPractice: yup
		.string()
		.max(10000, 'Application in Practice should accept maximum 10000 characters allowed'),
});

export type NewSupervisionLogProps = {
	onSubmit: (values: any) => void | Promise<void>;
	onClose: () => void;
	isEdit?: boolean;
	defaultValue?: any;
	clientId?: any;
	duration?: any;
	mode?: any;
};

export const NewSupervisionLog = ({
	onSubmit,
	onClose,
	isEdit = false,
	mode,
	defaultValue = null,
	clientId = null,
	duration = null,
	...props
}: NewSupervisionLogProps) => {
	const [name, setName] = useState('');
	const inputRef = useRef<any>(null);

	const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setName(event.target.value);
	};

	const [initialValue, setInitialValue] = useState({
		superVisorName: undefined,
		email: '',
		//sessionDate: moment().format('YYYY-MM-DDThh:mm:ss'),
		sessionDate: moment(moment().local().format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')),
		//sessionEndDate: moment().format('YYYY-MM-DDThh:mm:ss'),
		durationOfSession: 60,
		reflectionOrLearnings: '',
		applicationInPractice: '',
		isActive: true,
		supervisionType: undefined,
		sessionType: undefined,
		icfCompetencies: undefined,
		acCompetencies: undefined,
		emccCompetencies: undefined,
		credentialLevel: undefined,
	});

	React.useEffect(() => {
		if (
			(mode === 'view' || mode === 'edit') &&
			!isEmpty(defaultValue)
			//&& !isEmpty(defaultValue?.competencies)
		) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				competencies: defaultValue?.competencies
					?.filter((x: any) => x?.selected)
					?.map((x: any) => x?.name),
				sessionType: defaultValue?.sessionType?._id,
				credentialLevel: defaultValue?.credentialLevel?._id,
				supervisionType: defaultValue?.supervisionType?._id,
				acCompetencies: defaultValue?.acCompetencies?.map((x: any) => x?._id),
				emccCompetencies: defaultValue?.emccCompetencies?.map((x: any) => x?._id),
				icfCompetencies: defaultValue?.icfCompetencies?.map((x: any) => x?._id),
				// reflectionOrLearnings: defaultValue?.reflectionOrLearnings?.map(
				// 	(x: any) => x?._id
				// ),
				duration: defaultValue?.durationInMinutes,
				date: moment(defaultValue?.date).toDate(),
				coachee: defaultValue?.coachee?._id || defaultValue?.coachee,
			});
		}
	}, [defaultValue]);

	const {
		state: { reportDropdownOptions },
		actions: { fetchDropdownOptions },
	} = useReports();

	useEffect(() => {
		fetchDropdownOptions({
			types: [
				'clientType',
				'coachingType',
				'reportSessionType',
				'areasWorkedOn',
				'credentialLevel',
				'supervisionType',
				'acCompetency',
				'emccCompetency',
				'icfCompetency',
			],
		});
	}, []);

	const addItem = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
		e.preventDefault();
		setName('');
	};

	const {
		reportSessionType: reportSessionTypeOptions,
		supervisionType: supervisionTypeOptions,
		credentialLevel: credentialLevelOptions,
		acCompetency: acCompetencyOptions,
		emccCompetency: emccCompetencyOptions,
		icfCompetency: icfCompetencyOptions,
	} = reportDropdownOptions;

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues: any, actions) => {
				const sessionDate = moment(
					formValues?.sessionDate,
					['MMM DD YYYY', moment.ISO_8601],
					true
				)
					.startOf('day')
					.local()
					.format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');

				formValues = {
					...formValues,
					fromsessionDate: sessionDate,
					tosessionDate: sessionDate,
					sessionDate: sessionDate,
					// fromsessionDate: moment(formValues?.sessionDate, 'MMM DD YYYY')
					// 	.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
					// 	.local() // Ensures local time conversion
					// 	.format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'), // Use HH for 24-hour format
					// tosessionDate: moment(formValues?.sessionDate, 'MMM DD YYYY')
					// 	.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
					// 	.local()
					// 	.format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
					// 	sessionDate: moment(formValues?.sessionDate, 'MMM DD YYYY')
					// 	.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
					// 	.local()
					// 	.format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
					//sessionEndDate: formValues.sessionEndDate,
					isGroup: formValues.isGroup === '1',
					durationOfSession: Number(formValues.durationOfSession),
					noOfGroups: parseInt(formValues.noOfGroups),
				};

				onSubmit({ payload: formValues });
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={NewUserValidationSchema}
			render={({
				values,
				validateForm,
				setFieldValue,
				errors,
				setValues,
				setSubmitting,
				isSubmitting,
				submitForm,
			}) => (
				<Form>
					<Box>
						{/* Actual Form */}
						<Box
							mt="4rem"
							py="3.2rem"
							px="3.2rem"
							bg="white"
							boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
							borderRadius="5px"
							mb="8rem"
							width={{ xs: '100%', md: '70%' }}
						>
							<Grid gridColumnGap="24px" gridRowGap={'1rem'}>
								<FormSelect
									name="sessionType"
									label="Type of session"
									placeholder="Select a session type"
									// options={[
									// 	{ label: 'Supervision', value: 'supervision' },
									// 	{ label: 'Mentor', value: 'mentor' },
									// ]}
									options={reportSessionTypeOptions
										?.filter((y: any) => y?.isSupervisionType)
										?.map((x: any) => ({
											label: x?.sessionType,
											value: x?._id,
										}))}
								/>
								<Box>
									<Flex mb={'1rem'} wordBreak="break-word">
										<Text
											mr="6px"
											fontSize="16px"
											color="primary.50"
											wordBreak="break-word"
											fontFamily={'semibold'}
										>
											Name of supervisor / mentor
										</Text>
										{/* <Tooltip
											placement="right"
											title={
												<Box p="2rem">
													<Box mb="1rem">
														<Icon
															name="info"
															width="1.6rem"
															cursor="pointer"
															fill="#FFF"
														/>
													</Box>
													Nulla Lorem mollit cupidatat irure. Laborum
													magna nulla duis ullamco cillum dolor. Voluptate
													exercitation incididunt aliquip deserunt
													reprehenderit elit laborum.
												</Box>
											}
										>
											<Icon name="info" width="1.6rem" cursor="pointer" />
										</Tooltip> */}
									</Flex>
									<FormInput
										labelHide={true}
										name="superVisorName"
										placeholder="Name of supervisor / mentor"
									/>
								</Box>
								<FormSelect
									name="credentialLevel"
									label="Credential level"
									placeholder="Credential level"
									options={credentialLevelOptions?.map((x: any) => ({
										label: x?.credentialLevel,
										value: x?._id,
									}))}
									showOptional
									dropdownRender={(menu) => (
										<>
											{menu}
											<Box p="8px 10px">
												<Input
													type="textarea"
													ref={inputRef}
													value={name}
													onChange={onNameChange}
												/>
												<Flex justifyContent="end">
													<Button my="1rem" onClick={addItem}>
														Save
													</Button>
												</Flex>
											</Box>
										</>
									)}
								/>
								<FormInput
									label="Email address"
									name="email"
									placeholder="Enter email"
								/>
								<Box height="1px" bg="grey.200" mt="0.8rem" mb="1.2rem" />
								<FormDatePicker
									name="sessionDate"
									label="Session Date"
									defaultValue={
										defaultValue?.sessionDate
											? moment(defaultValue.sessionDate)
											: undefined
									}
									isRangePicker={false}
									allowClear={false}
									marginBottom="1rem"
								/>
								{/* <FormDatePicker
									name="sessionEndDate"
									label="Session End Date"
									defaultValue={
										defaultValue?.sessionEndDate
											? moment(defaultValue.sessionEndDate)
											: undefined
									}
									isRangePicker={false}
									allowClear={false}
									marginBottom="1rem"
								/> */}
								<FormInput
									label="Duration (minutes)"
									name="durationOfSession"
									placeholder="Duration"
									type="number"
								/>{' '}
								<FormSelect
									name="supervisionType"
									label="Supervision type"
									placeholder="Select a supervision type"
									options={supervisionTypeOptions?.map((x: any) => ({
										label: x?.supervisionType,
										value: x?._id,
									}))}
								/>
								<Box height="1px" bg="grey.200" mt="0.8rem" mb="1.2rem" />
								<FormSelect
									name="acCompetencies"
									mode="multiple"
									label="AC competencies being developed (choose at least one)"
									placeholder="Select option"
									options={acCompetencyOptions?.map((x: any) => ({
										label: x?.acCompetency,
										value: x?._id,
									}))}
									showOptional
								/>
								<FormSelect
									name="emccCompetencies"
									mode="multiple"
									label="EMCC competencies being developed (choose at least one)"
									placeholder="Select option"
									options={emccCompetencyOptions?.map((x: any) => ({
										label: x?.emccCompetency,
										value: x?._id,
									}))}
									showOptional
								/>
								<FormSelect
									name="icfCompetencies"
									mode="multiple"
									label="ICF competencies being developed (choose at least one)"
									placeholder="Select option"
									options={icfCompetencyOptions?.map((x: any) => ({
										label: x?.icfCompetency,
										value: x?._id,
									}))}
									showOptional
								/>
								<FormInput
									label="Reflections or Learnings"
									placeholder="Type something"
									name="reflectionOrLearnings"
									type="textarea"
									defaultValue=""
									onChange={({ target: { value } }) => {
										setFieldValue('reflectionOrLearnings', value);
									}}
									showOptional
								/>
								<FormInput
									label="Application in Practice"
									placeholder="Type something"
									name="applicationInPractice"
									type="textarea"
									defaultValue=""
									onChange={({ target: { value } }) => {
										setFieldValue('applicationInPractice', value);
									}}
									showOptional
								/>
							</Grid>
						</Box>

						{/* Submit */}
						<PageFooter isForm={true}>
							<Button
								//type="submit"
								disabled={isSubmitting}
								onClick={() => {
									validateForm().then((res: any) => {
										setSubmitting(true);
										if (!isEmpty(res)) {
											message.error('Enter required fields');
											setTimeout(() => {
												submitForm();
												setSubmitting(false);
											}, 500);
										} else {
											submitForm();
										}
									});
								}}
							>
								{defaultValue?._id ? 'Save and continue' : 'Save report entry'}{' '}
							</Button>
							<Link to="/coach/reports/supervision">
								<Button variant="secondary">Cancel</Button>
							</Link>
						</PageFooter>
					</Box>
					<Debug />
				</Form>
			)}
		></Formik>
	);
};

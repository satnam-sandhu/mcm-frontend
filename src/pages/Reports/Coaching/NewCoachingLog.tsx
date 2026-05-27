import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';
import moment from 'moment';
import { Input, Modal } from 'antd';
import { toast as message } from 'react-toastify';
import { isEmpty } from 'lodash';

import { Box, Button, Checkbox, Flex, Grid, Text } from 'atoms';
import { FormInput, FormDatePicker, PageFooter, FormSelect, FormPhoneNumber } from 'molecules';

import ReadOnlyField from 'atoms/ReadOnlyField';
import { ALPHANUMERIC_SPACE } from 'settings/constants';
import { Debug } from 'molecules/Debug';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { capitalizeFirstLetter } from 'helpers/common';

import useUsers from 'pages/Users/context/users';
import useReports from 'pages/Reports/context/reports';
import useConnections from 'pages/Connections/context/connections';

const NewUserValidationSchema = yup.object().shape({
	// firstName: yup.string().required('First name required.'),
	// lastName: yup.string().required('Last name required.'),
	firstName: yup.string().when('manualInputs', (manualInputs, schema) => {
		if (manualInputs) {
			return schema
				.required('First name is required')
				.min(2, 'First Name should accept a minimum 2 to 20 characters length')
				.max(20, 'First Name should accept a minimum 2 to 20 characters length')
				.matches(/^[a-zA-Z ]*$/, 'Letters only allowed');
		}
		return schema;
	}),
	lastName: yup.string().when('manualInputs', (manualInputs, schema) => {
		if (manualInputs) {
			return schema
				.required('Last name is required')
				.min(2, 'Last Name should accept a minimum 2 to 20 characters length')
				.max(20, 'Last Name should accept a minimum 2 to 20 characters length')
				.matches(/^[a-zA-Z\s\-]*$/, 'Only letters, space, and hyphen are allowed');
		}
		return schema;
	}),
	clientInitials: yup
		.string()
		.required('Client Initials required.')
		.min(2, 'Client Initials should accept a minimum 2 characters length')
		.max(5, 'Client Initials should accept a maximum 5 characters length'),
	clientType: yup.string().required('Client Type required.'),
	sessionType: yup.string().required('Session Type required.'),
	coachingType: yup.string().required('Coaching Type required.'),
	isGroup: yup.string().required('Please select individual or group'),
	email: yup.string().email('Enter valid email').required('Email required'),
	durationOfSession: yup
		.number()
		.moreThan(0, 'Should be greater than zero')
		.required('Duration required.')
		.min(1, 'Duration of session should accept minimum 1 digit')
		.max(999, 'Duration of session should accept maximum 3 digits'),
	noOfGroups: yup.string().when('isGroup', {
		is: '1',
		then: yup
			.string()
			//.moreThan(0, 'Should be greater than zero')
			//.min(1, 'No of groups should accept a minimum 1 to 10 characters length')
			//.max(10, 'No of groups should accept a minimum 1 to 10 characters length'),
			.test(
				'len',
				'No of groups should accept a minimum 1 to 10',
				(val) => parseInt(val) >= 1 && parseInt(val) <= 10
			),
	}),
	// noOfGroups: yup
	// 	.number()
	// 	.moreThan(0, 'Should be greater than zero')
	// 	.min(1, 'No of groups should accept a minimum 1 to 10 characters length')
	// 	.max(10, 'No of groups should accept a minimum 1 to 10 characters length'),
	sessionDate: yup.date().required('Date field is required'),
	//sessionEndDate: yup.date().required('End Date field is required'),
	// sessionEndDate: yup
	// 	.date()
	// 	.required('End date is required')
	// 	.when('sessionDate', (sessionDate, schema) => {
	// 		if (sessionDate) {
	// 			return schema.min(sessionDate, 'End date must be after start date');
	// 		}
	// 		return schema;
	// 	}),
	role: yup
		.string()
		.min(1, 'Role should accept a minimum 1 to 50 characters length')
		.max(50, 'Role should accept a minimum 1 to 50 characters length')
		.matches(ALPHANUMERIC_SPACE, {
			message: 'Alphanumeric characters only allowed',
		}),
	anonymousOrganization: yup
		.string()
		.min(1, 'Organization name should accept a minimum 1 to 25 characters length')
		.max(25, 'Organization name should accept a minimum 1 to 25 characters length'),
});

// "report": {
//   "clientName": "...",
//   "clientType": "...",
//   "anonymousOrganization": "...",
//   "clientInitials": "...",
//   "role": "...",
//   "phoneNo": "...",
//   "email": "...",
//   "sessionType": "...",
//   "duration": 1.5,
//   "group": false,
//   "noOfGroups": 5,
//   "areasWorked": "...",
//   "fromDate": "2021-03-26T15:00:00.000Z",
//   "toDate": "2021-03-28T15:00:00.000Z",
//   "coachingType": "..."
// }

export type NewCLogProps = {
	onSubmit: (values: any) => void | Promise<void>;
	onClose: () => void;
	isEdit?: boolean;
	defaultValue?: any;
	clientId?: any;
	duration?: any;
	mode?: any;
	resendSignupNotification?: any;
	userId: string;
};

export const NewCoachingLog = ({
	onSubmit,
	onClose,
	isEdit = false,
	mode,
	defaultValue = null,
	clientId = null,
	duration = null,
	resendSignupNotification,
	userId,
	...props
}: NewCLogProps) => {
	const query = useLocationQuery();
	const [initialValue, setInitialValue] = useState({
		firstName: undefined,
		lastName: undefined,
		clientName: undefined,
		clientType: undefined,
		anonymousOrganization: '',
		clientInitials: '',
		role: '',
		phone: '',
		email: '',
		durationOfSession: duration ? Math.abs(duration) : '60',
		isGroup: '0',
		noOfGroups: '1',
		areasWorked: undefined,
		//sessionDate: moment().format('YYYY-MM-DDThh:mm:ss'),
		sessionDate: moment(moment().local().format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')),
		//sessionEndDate: moment().format('YYYY-MM-DDThh:mm:ss'),
		coachingType: defaultValue?.coachingType || undefined,
		sessionType: defaultValue?.sessionType || undefined,
		areasWorkedOn: [],
		sendSignupNotification: false,
		manualInputs: false,
	});
	const [preSelectedClient, setPreSelectedClient] = useState('');
	const [manualInputs, setManualInputs] = useState(false);
	const [selectedCoachee, setSelectedCoachee] = useState<any>('');

	const [showCreditModal, setCreditModal] = useState(false);
	const [newTagsList, setNewTagsList] = useState([]);

	const [name, setName] = useState('');
	//const [initialDate, setInitialDate] = useState(undefined);
	const inputRef = useRef<any>(null);

	const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setName(event.target.value);
	};

	const {
		actions: { fetchUsers },
	} = useUsers();

	const {
		state: { list },
		actions: { fetchAllConnections },
	} = useConnections();

	const {
		state: { reportDropdownOptions },
		actions: { fetchDropdownOptions },
	} = useReports();

	React.useEffect(() => {
		if (defaultValue?._id) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				isGroup: defaultValue.isGroup ? '1' : '0',
				firstName: defaultValue?.coachee?.firstName || '',
				lastName: defaultValue?.coachee?.lastName || ' ',
				durationOfSession: defaultValue.durationOfSession,
				clientInitials: defaultValue?.clientInitials,
				email: defaultValue?.email,
				anonymousOrganization: defaultValue?.anonymousOrganization,
				clientName: defaultValue?.alias,
				role: defaultValue?.role || defaultValue?.coachee?.clientRole,
				coachee: defaultValue?.coachee?._id,
				phone: query?.sessionPage
					? `${defaultValue?.coachee?.countryCode}${defaultValue?.coachee?.phone}`
					: `${defaultValue?.coachee?.countryCode || defaultValue?.countryCode}${
							defaultValue?.coachee?.phone || defaultValue?.phone
					  }`,
				//phone: defaultValue?.phone,
				sessionType: defaultValue?.sessionType?._id,
				clientType: defaultValue?.clientType?._id,
				coachingType: defaultValue?.coachingType?._id,
				areasWorkedOn: defaultValue?.areasWorkedOn?.map((x: any) => x?._id),
				sendSignupNotification: defaultValue?.sendSignupNotification,
				sessionDate: defaultValue?.sessionDate ? defaultValue?.sessionDate : undefined,
				// sessionEndDate: defaultValue?.sessionEndDate
				// 	? defaultValue?.sessionEndDate
				// 	: undefined,
			});
		} else {
			setInitialValue({
				...initialValue,
				...defaultValue,
			});
		}
	}, [defaultValue]);

	React.useEffect(() => {
		fetchUsers({
			limit: 1000,
			status: '0,1,2,3,4',
			pageName: 'reports',
			userType: 'coachee',
		});
	}, []);

	React.useEffect(() => {
		fetchAllConnections({ all: true, coach: userId });
	}, []);

	useEffect(() => {
		fetchDropdownOptions({
			types: ['clientType', 'coachingType', 'reportSessionType', 'tag'],
		});
	}, []);

	useEffect(() => {
		if (defaultValue?.areasWorkedOn?.length) {
			let newList: any = reportDropdownOptions?.tag?.concat(
				defaultValue?.areasWorkedOn?.filter((x: any) => x?.isOther)
			);
			setNewTagsList(newList);
		} else {
			let newList: any = reportDropdownOptions?.tag;
			setNewTagsList(newList);
		}
	}, [reportDropdownOptions?.tag, defaultValue?.areasWorkedOn]);

	function addItem(areasWorkedOn: any, setFieldValue: any) {
		setNewTagsList((newlist) => [...newlist, { name: name, _id: name }]);

		setTimeout(() => {
			if (name) {
				setFieldValue('areasWorkedOn', [...areasWorkedOn].concat([name]));
				setName('');
			}
		});
	}

	const {
		clientType: clientTypeOptions,
		coachingType: coachingTypeOptions,
		reportSessionType: reportSessionTypeOptions,
	} = reportDropdownOptions;

	let disabledEmail: any = mode === 'view' || query?.sessionPage;

	let alreadySent = list?.connections?.find(
		(y: any) => y?.coachee?._id === defaultValue?.coachee?._id
	);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues: any, actions) => {
				// let checkEmailExist = list?.connections?.filter(
				// 	(x: any) => x?.coachee?.email === formValues?.email
				// );
				if (manualInputs && !formValues?.firstName && !formValues?.lastName) {
					message.error('First name & Last name required');
				} else if (!manualInputs && !formValues?.coachee) {
					message.error('Please select coachee');
				} else {
					if (!formValues?.clientName) {
						formValues = {
							...formValues,
							clientName: `${formValues?.firstName || ''} ${
								formValues?.lastName || ''
							}`,
						};
					}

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
						phone: formValues?.phone?.replace(formValues?.countryCode, ''),
						fromsessionDate: sessionDate,
						tosessionDate: sessionDate,
						sessionDate: sessionDate,
						// fromsessionDate: moment(formValues?.sessionDate, 'MMM DD YYYY')
						// 	.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
						// 	.format('YYYY-MM-DDThh:mm:ss'),
						// tosessionDate: moment(formValues?.sessionDate, 'MMM DD YYYY')
						// 	.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
						// 	.format('YYYY-MM-DDThh:mm:ss'),
						// sessionDate: moment(formValues?.sessionDate)
						// 	.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
						// 	.format('YYYY-MM-DDThh:mm:ss'),
						isGroup: formValues?.isGroup === '1',
						durationOfSession: Number(formValues?.durationOfSession),
						noOfGroups:
							formValues?.isGroup === '0' ? 1 : parseInt(formValues?.noOfGroups),
					};

					if (formValues?.coachee?._id || formValues?.coachee) {
						formValues = {
							...formValues,
							coachee: formValues?.coachee?._id || formValues?.coachee,
						};
					}

					// if (!formValues?.isGroup) {
					// 	delete formValues.noOfGroups;
					// }

					onSubmit({ payload: formValues });
				}

				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={NewUserValidationSchema}
			render={({
				values,
				setFieldValue,
				errors,
				setValues,
				isSubmitting,
				setSubmitting,
				resetForm,
				validateForm,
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
								{preSelectedClient ? (
									<ReadOnlyField label="Coachee" value={preSelectedClient} />
								) : (
									// <FormAutoComplete
									// 	name="coachee"
									// 	label="Coachee"
									// 	defaultValue={defaultValue?.clientInitials ?? ''}
									// 	options={buildUsersList(list?.users)}
									// 	onOptionsChange={(option) => {
									// 		const { data }: any = option;
									// 		if (data) {
									// 			setValues({
									// 				...values,
									// 				clientInitials: data.alias,
									// 				email: data.email,
									// 				anonymousOrganization: data.anonymousOrganization,
									// 				clientName: data?.alias,
									// 				role: data.organizationRole,
									// 				phoneNo: data.phoneNo,
									// 			});
									// 		}
									// 	}}
									// 	placeholder="Coachee"
									// />
									<Box mb="2rem">
										{manualInputs ? (
											<>
												{/* <FormInput
													label="Coachee"
													name="clientName"
													placeholder="Enter coachee name"
													disabled={mode === 'view'}
												/> */}
												<FormInput
													label="First Name"
													name="firstName"
													placeholder="First Name"
													onChange={(e: any) => {
														setFieldValue(
															'firstName',
															capitalizeFirstLetter(e?.target?.value)
														);
													}}
													autoComplete="off"
												/>
												<FormInput
													label="Last Name"
													name="lastName"
													placeholder="Last Name"
													autoComplete="off"
													onChange={(e: any) => {
														setFieldValue(
															'lastName',
															capitalizeFirstLetter(e?.target?.value)
														);
														if (values?.firstName && e?.target?.value) {
															setFieldValue(
																'clientInitials',
																capitalizeFirstLetter(
																	`${values?.firstName?.charAt(
																		0
																	)}${
																		e?.target?.value?.length >=
																		1
																			? e?.target?.value?.substring(
																					0,
																					1
																			  )
																			: ''
																	}`
																)
															);
														}
													}}
												/>
											</>
										) : (
											<FormSelect
												name="coachee"
												label="Coachee"
												placeholder="Select a connection"
												options={list?.connections
													?.filter((y: any) => y?.coachee)
													?.map((x: any) => ({
														label: `${x?.coachee?.firstName} ${x?.coachee?.lastName}`,
														value: x?.coachee?._id,
													}))}
												allowClear
												showSearch
												onChangeCustom={(val: any) => {
													let findObj = list?.connections?.find(
														(data: any) => data?.coachee?._id === val
													);

													setSelectedCoachee(findObj?.coachee);

													if (findObj) {
														setFieldValue(
															'coachingType',
															findObj?.coachingType?._id ||
																findObj?.coachingType ||
																''
														);
														setFieldValue(
															'sessionType',
															findObj?.sessionType?._id ||
																findObj?.sessionType ||
																''
														);
													}

													let isOrganization = findObj?.organization;
													let checkClientType;

													checkClientType = clientTypeOptions?.filter(
														(x: any) =>
															isOrganization
																? x?.clientType === 'Organization'
																: x?.clientType !== 'Organization'
													);

													setFieldValue(
														'clientType',
														checkClientType?.[0]?._id
													);

													let coacheeObj = findObj?.coachee;

													if (coacheeObj) {
														let alias =
															findObj?.alias ||
															coacheeObj?.alias ||
															`${
																coacheeObj?.firstName?.charAt(0) ||
																''
															}${
																coacheeObj?.lastName?.substring(
																	0,
																	1
																) || ''
															}`;

														setFieldValue('clientInitials', alias);

														setFieldValue(
															'firstName',
															coacheeObj?.firstName || ''
														);

														setFieldValue(
															'lastName',
															coacheeObj?.lastName || ''
														);

														setFieldValue(
															'email',
															coacheeObj?.email || ''
														);
														if (
															coacheeObj?.countryCode &&
															coacheeObj?.phone
														)
															setFieldValue(
																'phone',
																`${coacheeObj?.countryCode}${coacheeObj?.phone}` ||
																	''
															);
														setFieldValue(
															'role',
															coacheeObj?.clientRole || ''
														);
														setFieldValue(
															'anonymousOrganization',
															coacheeObj?.anonymousOrganization || ''
														);
													}
												}}
											/>
										)}
										{!defaultValue?._id && (
											<Text>
												If the coachee {manualInputs ? 'exists' : 'isn’t'}{' '}
												on the platform{' '}
												<Text
													as="span"
													color="secondary.50"
													fontFamily={'semibold'}
													cursor="pointer"
													onClick={() => {
														resetForm();
														setManualInputs(
															(manualInputs) => !manualInputs
														);
														setFieldValue(
															'manualInputs',
															!manualInputs
														);
													}}
												>
													{manualInputs
														? 'select coachee'
														: 'Add Coachee'}
												</Text>
											</Text>
										)}
									</Box>
								)}
								<Flex justifyContent={mode === 'view' ? 'end' : 'start'}>
									{mode === 'view' && defaultValue?.coachee?.status !== 1 ? (
										<Button
											type="button"
											mb="1rem"
											onClick={() => {
												if (!alreadySent?.meta?.remainderSent)
													setCreditModal(true);
												else
													resendSignupNotification({
														...values,
														connection: alreadySent || null,
													});
											}}
										>
											{alreadySent?.meta?.remainderSent ? 'Resend' : 'Send'}{' '}
											Invite
										</Button>
									) : manualInputs ? (
										<>
											{' '}
											<Checkbox
												onChange={(val) => {
													setFieldValue(
														'sendSignupNotification',
														!values?.sendSignupNotification
													);
												}}
												checked={values?.sendSignupNotification}
											/>
											Send Invite
										</>
									) : null}
								</Flex>
								{/* {manualInputs && (
									<>
										<FormInput
											label="First Name"
											name="firstName"
											placeholder="First Name"
										/>
										<FormInput
											label="Last Name"
											name="lastName"
											placeholder="Last Name"
											onChange={(e: any) => {
												setFieldValue('lastName', e?.target?.value);
												if (values?.firstName && e?.target?.value) {
													setFieldValue(
														'alias',
														`${values?.firstName?.charAt(
															0
														)}${values?.lastName?.substring(0, 2)}`
													);
												}
											}}
										/>
									</>
								)} */}
								<FormInput
									label="Alias / Initials"
									name="clientInitials"
									placeholder="Initials"
									disabled={mode === 'view'}
								/>
								<FormInput
									label="Email address"
									name="email"
									placeholder="Enter email"
									disabled={disabledEmail}
								/>
								{/* <FormPhoneNumber label="Phone number" name="phone" /> */}
								<FormPhoneNumber
									label="Phone number"
									name="phone"
									setCountryCode={(value: any) => {
										setFieldValue('countryCode', value);
									}}
									onChangeCustom={(e: any) => {
										setFieldValue('phone', e);
									}}
									//disabled={isViewMode}
									disabled={mode === 'view'}
									showOptional
								/>
								<FormSelect
									name="clientType"
									label="Client type"
									placeholder="Select a client type"
									options={clientTypeOptions?.map((x: any) => ({
										label: x?.clientType,
										value: x?._id,
									}))}
									disabled={mode === 'view'}
								/>
								{clientTypeOptions?.filter(
									(x: any) =>
										x?.clientType === 'Organization' &&
										x?._id === values?.clientType
								)?.length > 0 && (
									<FormInput
										label="Organisation name"
										name="anonymousOrganization"
										placeholder="Enter organisation name"
										disabled={mode === 'view'}
										showOptional
									/>
								)}
								<FormInput
									label="Role"
									name="role"
									placeholder="Enter Role"
									disabled={mode === 'view'}
									showOptional
								/>
								<Box height="1px" bg="grey.200" mt="0.8rem" mb="1.2rem" />
								<FormDatePicker
									name="sessionDate"
									label="Session Date"
									defaultValue={
										defaultValue.sessionDate
											? moment(defaultValue.sessionDate)
											: undefined
									}
									isRangePicker={false}
									allowClear={false}
									marginBottom="1rem"
									disabled={mode === 'view'}
								/>

								{/* <FormDatePicker
									name="sessionEndDate"
									label="Session End Date"
									defaultValue={
										defaultValue.sessionEndDate
											? moment(defaultValue.sessionEndDate)
											: undefined
									}
									isRangePicker={false}
									allowClear={false}
									marginBottom="1rem"
									disabled={mode === 'view'}
								/> */}

								<FormInput
									label="Duration (minutes)"
									name="durationOfSession"
									placeholder="Duration"
									type="number"
									min={1}
									disabled={mode === 'view'}
								/>

								<Box height="1px" bg="grey.200" mt="0.8rem" mb="1.2rem" />

								<FormSelect
									name="coachingType"
									label="Coaching type"
									placeholder="Select a coaching type"
									options={coachingTypeOptions?.map((x: any) => ({
										label: x?.coachingType,
										value: x?._id,
										toolTipText: x?.description,
									}))}
									disabled={mode === 'view'}
								/>
								<FormSelect
									name="sessionType"
									label="Session type"
									placeholder="Select a session type"
									options={reportSessionTypeOptions
										?.filter((y: any) => !y?.isSupervisionType)
										?.map((x: any) => ({
											label: x?.sessionType,
											value: x?._id,
										}))}
									disabled={mode === 'view'}
								/>
								<FormSelect
									name="isGroup"
									label="Individual or Group"
									placeholder="Individual or Group"
									options={[
										{
											label: 'Individual',
											value: '0',
										},
										{
											label: 'Group',
											value: '1',
										},
									]}
									disabled={mode === 'view'}
								/>
								{values?.isGroup === '1' && (
									<FormInput
										label="Number in Group"
										name="noOfGroups"
										placeholder="Number in Group"
										type="text"
										min={1}
										max={10}
										disabled={mode === 'view'}
									/>
								)}
								<Box height="1px" bg="grey.200" mt="0.8rem" mb="1.2rem" />
								<Box>
									<FormSelect
										name="areasWorkedOn"
										mode="multiple"
										label="Areas worked on"
										placeholder="Select an option"
										options={newTagsList?.map((x: any) => ({
											label: x?.name,
											value: x?._id,
										}))}
										showOptional={true}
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
														<Button
															type="button"
															my="1rem"
															onClick={() => {
																addItem(
																	values?.areasWorkedOn,
																	setFieldValue
																);
															}}
															disabled={name?.length === 0}
														>
															Save
														</Button>
													</Flex>
												</Box>
											</>
										)}
										disabled={mode === 'view'}
									/>
								</Box>
							</Grid>
						</Box>

						{/* Credits confirmation*/}
						{showCreditModal && (
							<Modal
								onCancel={() => setCreditModal(false)}
								centered
								open={showCreditModal}
								footer={false}
							>
								<Text as="h2" fontWeight="semibold">
									Credits required
								</Text>
								<Text mb="4px">
									Great! You’re all set to onboard a new coachee. We'll
									automatically deduct 1 of your available credits, which also
									covers your first session.
								</Text>

								<Flex alignItems="center" mt="16px">
									<Button
										className="sm"
										mr="5px"
										onClick={() => {
											if (mode === 'view') {
												resendSignupNotification({
													...values,
													connection: alreadySent || null,
												});
											} else submitForm();
										}}
									>
										Continue
									</Button>
									<Button
										onClick={() => setCreditModal(false)}
										variant="secondary"
										className="sm"
										ml="1rem"
									>
										Cancel
									</Button>
								</Flex>
							</Modal>
						)}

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
											//Edit mode
											if (defaultValue?._id) {
												submitForm();
											} else {
												if (
													(manualInputs &&
														values?.sendSignupNotification) ||
													(selectedCoachee?.status === 0 &&
														values?.sendSignupNotification &&
														selectedCoachee?.meta?.remainderSent ===
															false)
												) {
													setCreditModal(true);
													setTimeout(() => {
														setSubmitting(false);
													}, 500);
												} else {
													submitForm();
												}
											}
											//submitForm();
										}
									});
								}}
							>
								{defaultValue?._id ? 'Save and continue' : 'Save report entry'}{' '}
							</Button>
							<Link
								// to={
								// 	user?._id === values?.assignees
								// 		? '/coach/tasks'
								// 		: '/coach/tasks/assigned-tasks'
								// }
								to="/coach/reports"
							>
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

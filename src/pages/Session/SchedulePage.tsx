import { LoadingOutlined } from '@ant-design/icons';
import { Spin, Modal, message, Input } from 'antd';
import { AntdUploadArea, Box, Button, Checkbox, Flex, Grid, Text } from 'atoms';

import { Form, Formik } from 'formik';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { FormDatePicker, FormInput, FormSelect, PageFooter, PageHeader } from 'molecules';
import { FormTimePicker } from 'molecules/FormTimePicker';
import _ from 'lodash';
import moment from 'moment';
import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import useAuth from 'pages/Auth/context/Authentication';
import useConnections from 'pages/Connections/context/connections';
import useSessions from 'pages/Session/context/sessions';
import { COACHEE_REGISTRATION_TYPE } from 'typings/enums/users';

const validationSchema = (locationOptions?: any) => {
	let selectUrlLocations = ['zoom', 'google-meet', 'teams'];

	let filterLocations = locationOptions
		.filter((x: any) => selectUrlLocations.includes(x?.slug))
		.map((x: any) => x?._id);

	return yup.object().shape({
		coachee: yup.string().required('Coachee is required'),
		meetingSessionType: yup.string().required('Session Type is required'),
		title: yup
			.string()
			.required('Session Title is required')
			.max(100, 'Session Title should be less than 100 characters'),
		scheduledDate: yup.string().required('Session Date is required'),
		startDateTime: yup.string().required('Session Start time is required'),
		// Client wants past dates also want to schedule, so commented the validation
		// startDateTime: yup
		// 	.string()
		// 	.required('Session Start time is required')
		// 	.test(
		// 		'startDateTime_validation',
		// 		'Start time must be before end time',
		// 		function (value) {
		// 			const diff = moment(this.parent.endDateTime).diff(moment(value), 'minutes');
		// 			return diff > 0;
		// 		}
		// 	)
		// 	.test('past Time validation', 'Start time can not be past time ', function (value) {
		// 		const startDateTime = moment(this.parent.scheduledDate)
		// 			.clone()
		// 			.set({
		// 				hour: moment(value).hour(),
		// 				minute: moment(value).minute(),
		// 			});
		// 		console.log('Is past Time', startDateTime.isBefore(moment()));
		// 		return !startDateTime.isBefore(moment());
		// 	}),
		endDateTime: yup
			.string()
			.required('Session End time is required')
			.test('endDateTime_validation', 'End time must be after start time', function (value) {
				const diff = moment(value).diff(moment(this.parent.startDateTime), 'minutes');
				return diff > 0;
			})
			.test(
				'endTime limitation',
				'Session Duration can be max up to 2 hours',
				function (value) {
					const twoHoursFromStartTime = moment(this.parent.startDateTime).add(
						121,
						'minutes'
					);

					return moment(value).isBefore(twoHoursFromStartTime);
				}
			),
		meetingSessionLocation: yup.string().required('Session Location is required'),
		meetingUrl: yup
			.string()
			.test('meetingUrlRequired', 'Meeting url required', function (value) {
				const meetingSessionLocation = this.parent.meetingSessionLocation;
				if (filterLocations?.includes(meetingSessionLocation)) {
					// If meetingSessionLocation matches, check if value is a valid URL
					if (!value) {
						return false; // Require a value
					}
					const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/;
					return urlRegex.test(value); // Check if it's a valid URL
				}
				return true; // Allow any value when meetingSessionLocation doesn't match
			}),
		meta: yup.object().shape({
			saveForFuture: yup.boolean(),
			isDefault: yup.boolean(),
		}),
		sharedNotes: yup.object().shape({
			currentContent: yup
				.string()
				.test(
					'len',
					'Shared Notes must be less than 10,000 characters',
					(val) => !val || val.length < 10000
				),
		}),
		privateNotes: yup
			.string()
			.test(
				'len',
				'Private Notes must be less than 10,000 characters',
				(val) => !val || val.length < 10000
			),
	});
};

export interface UsersProps {}

export const SchedulePage: FC<UsersProps> = (_props: UsersProps) => {
	const {
		state: { currentPortal: userType, user, subscriptionCredits },
		actions: { getSubscriptionCredits, getProfile },
	} = useAuth();

	const {
		state: { list: sessionList, currentSession, sessionUserData },
		actions: {
			getSessions,
			getSessionUserData,
			getSessionById,
			createSession,
			updateSession,
			resetSession,
		},
	} = useSessions();

	const {
		state: { list: connectionsList },
		actions: { fetchAllConnections },
	} = useConnections();

	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;

	const [loading, setLoading] = useState<boolean>(false);
	const [sessionTypeOptions, setSessionTypeOptions] = useState<any[]>([]);
	const [locationOptions, setLocationOptions] = useState<any[]>([]);
	//const [showLocationOptions, setShowLocationOptions] = useState<any[]>([]);
	const [selectedCoachee, setSelectedCoachee] = useState<any>();
	const [editData, setEditData] = useState<any>();

	const [status, setStatus] = useState<string>('');
	const [buttonLoader, setButtonLoader] = useState<boolean>(false);
	const [formPayload, setFormPayload] = useState<any>(null);
	const [countCoachee, setCountCoachee] = useState<any>(null);
	const [countMeeting, setCountMeeting] = useState<any>(null);

	const [fileList, setFileList] = useState<any[]>([]);
	const [initialValue, setInitialValue]: any = useState(null);
	const [showCreditModal, setCreditModal] = useState(false);
	const [creditLimitError, setCreditLimitError] = useState<any>(false);

	useEffect(() => {
		getSubscriptionCredits(user?._id);
		fetchAllConnections({ all: true, [userType]: user?._id, statuses: [1, 2, 7, 12] });
	}, []);

	const id: any = searchParams?.id;
	const coacheeId: any = searchParams?.coachee;

	// useEffect(() => {
	// 	console.log('subscriptionCredits: ', subscriptionCredits);
	// }, [subscriptionCredits]);

	useEffect(() => {
		getSessionUserData(user?._id, (data) => {
			setEditData(data);
		});
		if (id) {
			// setId(id);
			setStatus('edit');
			getSessionById(id);
		} else {
			setStatus('new');
		}
		return () => {
			resetSession();
		};
	}, [id, coacheeId]);

	useEffect(() => {
		setTimeout(() => {
			setSelectedCoachee(coacheeId);
		});
	}, [coacheeId]);

	useEffect(() => {
		if (countCoachee && countMeeting) {
			const payload = {
				all: true,
				coaches: user?._id,
				coachees: countCoachee,
				meetingSessionTypes: countMeeting,
				statuses: [1, 2, 3, 5, 6, 7],
			};
			getSessions(payload);
		}
	}, [countCoachee, countMeeting]);

	useEffect(() => {
		if (sessionList?.meta?.page && countMeeting && !id) {
			const sessionTypeName = sessionTypeOptions?.find(
				(type: any) => type?._id === countMeeting
			);
			setInitialValue((lastIV: any) => {
				return {
					...lastIV,
					coachee: countCoachee,
					meetingSessionType: countMeeting,
					title: `${sessionTypeName?.name} ${sessionList?.sessions?.length + 1}`,
				};
			});
		}
	}, [sessionList]);

	useEffect(() => {
		if (status === 'new' && sessionTypeOptions.length > 0) {
			getInitialValue();
		}
	}, [status, sessionTypeOptions]);

	useEffect(() => {
		if (Object.keys(currentSession).length > 0) {
			const newValue: any = { ...currentSession };
			newValue.coachee = newValue?.coachee?._id;
			newValue.scheduledDate = moment(newValue.startDateTime);
			newValue.startDateTime = moment(newValue?.startDateTime);
			newValue.endDateTime = moment(newValue?.endDateTime);
			newValue.meetingSessionType = currentSession?.meetingSessionType?._id;
			newValue.meetingSessionLocation = currentSession?.meetingSessionLocation?._id;
			//newValue.sessionPackage = currentSession?.sessionPackage?._id;
			setInitialValue(newValue);
			setLoading(false);
		}
	}, [currentSession]);

	useEffect(() => {
		if (sessionUserData) {
			const sessionTypes = sessionUserData?.meetingSessionTypes.map((obj: any) => {
				obj.label = obj.name;
				obj.value = obj._id;
				return obj;
			});
			const locations = sessionUserData?.meetingSessionLocations.map((obj: any) => {
				obj.label = obj.name;
				obj.value = obj._id;
				return obj;
			});
			setSessionTypeOptions(sessionTypes);
			setLocationOptions(locations);
		}
	}, [sessionUserData]);

	useEffect(() => {
		if (formPayload) {
			createOrUpdateSession();
		}
	}, [formPayload]);

	// useEffect(() => {
	// 	if (coacheeId || selectedCoachee || currentSession?.coachee) {
	// 		const isOrgPresent = selectedCoachee?.meta?.codeVerifiedForOrganization;
	// 		let locFilter;
	// 		if (isOrgPresent) {
	// 			locFilter = locationOptions?.filter((loc) => loc.showToCoachee);
	// 		} else {
	// 			locFilter = locationOptions;
	// 		}
	// 		setShowLocationOptions(locFilter);
	// 	}
	// }, [selectedCoachee, currentSession?.coachee, coacheeId, locationOptions]);

	const getInitialValue = async () => {
		const title: any = searchParams?.sessionTitle;
		const coachee: any = searchParams?.coachee;
		const sessionType: any = searchParams?.sessionType;
		const scheduledDate: any = searchParams?.scheduledDate;

		// Get the current time
		const currentTime = moment();

		// Calculate the nearest 5-minute interval
		const nearestInterval = 5 * Math.round(currentTime.minutes() / 5);
		// Set the default value to the nearest interval

		let defaultStartDate = currentTime
			.clone()
			.minutes(nearestInterval)
			.seconds(0)
			.add(5, 'minutes');

		let defaultValue: any = {
			coachee: undefined,
			meetingSessionType: '',
			title: '',
			scheduledDate: moment(),
			startDateTime: defaultStartDate,
			endDateTime: moment(moment(defaultStartDate).add(1, 'hour')),
			meetingSessionLocation: '',
			meetingUrl: 'https://',
			meta: {
				saveForFuture: false,
				isDefault: false,
				isExternal: false,
				f2fdescription: '',
				participantEmails: [],
			},
			sharedNotes: {
				draftForCoachee: '',
				draftForCoach: '',
				content: '',
			},
			privateNotes: '',
			attachments: [],
		};
		if (title) {
			defaultValue.title = title;
		}
		if (coachee) {
			defaultValue.coachee = coachee;
		}
		if (scheduledDate) {
			defaultValue.scheduledDate = moment(scheduledDate);
		}
		if (sessionType) {
			const session = sessionTypeOptions.find((obj) => obj.label === sessionType);
			if (session) {
				defaultValue.meetingSessionType = session._id;
			}
		} else {
			const session = sessionTypeOptions.find((obj) => obj.label === 'Coaching Session');
			if (session) {
				defaultValue.meetingSessionType = session._id;
			}
		}

		if (
			user?.preference?.coach?.meeting?.meetingSessionLocation &&
			user?.preference?.coach?.meeting?.isDefault
		) {
			defaultValue.meetingSessionLocation =
				user?.preference?.coach?.meeting?.meetingSessionLocation;
			defaultValue.meta.isDefault = true;
		} else {
			const location = locationOptions.find((obj) => obj.slug === 'my-coaching-place');
			if (location) {
				//defaultValue.meetingSessionLocation = location?._id;
			} else {
				defaultValue.meetingSessionLocation = locationOptions[0]._id;
			}
		}

		if (
			user?.preference?.coach?.meeting?.link &&
			user?.preference?.coach?.meeting?.saveForFuture
		) {
			defaultValue.meetingUrl = user?.preference?.coach?.meeting?.link;
			defaultValue.meta.saveForFuture = true;
		}
		setInitialValue(defaultValue);
	};

	const createOrUpdateSession = async () => {
		try {
			const startDateTime = formPayload.scheduledDate.clone().set({
				hour: formPayload.startDateTime.hour(),
				minute: formPayload.startDateTime.minute(),
			});
			const endDateTime = formPayload.scheduledDate.clone().set({
				hour: formPayload.endDateTime.hour(),
				minute: formPayload.endDateTime.minute(),
			});

			if (endDateTime.isBefore(startDateTime)) {
				endDateTime.add(1, 'day');
			}
			const locationSlug = locationOptions.find(
				(obj) => obj._id === formPayload?.meetingSessionLocation
			)?.slug;
			formPayload.meta.isExternal = locationSlug !== 'my-coaching-place';
			formPayload.meetingUrl = formPayload.meta.isExternal ? formPayload.meetingUrl : '';
			formPayload.coach = user?._id;
			formPayload.startDateTime = startDateTime.utc();
			formPayload.endDateTime = endDateTime.utc();

			// if (!formPayload.meta.isExternal) {
			// 	formPayload.meta.isDefault = false;
			// 	formPayload.meta.saveForFuture = false;
			// }

			if (status === 'edit') {
				formPayload.sessionPackage =
					formPayload?.sessionPackage?._id || formPayload?.sessionPackage || null;

				// Reschedule status change if date changes
				if (
					editData &&
					(editData.startDateTime !== formPayload.startDateTime ||
						editData.endDateTime !== formPayload.endDateTime)
				) {
					formPayload.status = 7;
				}
				await updateSession(currentSession?._id, formPayload);
				// if (
				// 	formPayload.meta.isExternal ||
				// 	formPayload.meta.isDefault ||
				// 	formPayload.meta.isDefault
				// ) {
				await getProfile();
				//}
			} else {
				await createSession(formPayload);
				//if (formPayload.meta.isExternal || formPayload.meta.isDefault) {
				await getProfile();
				//}
			}
			navigate('/coach/sessions');
		} catch (e) {
			console.log('errors: ', e);
			toast.error(e);
		}
	};

	const { onSubmitHandler } = useFormSubmitWithLoading(async (payload: any) => {
		setFormPayload(payload);
		setButtonLoader(true);
	});

	return (
		<>
			<PageHeader title={id ? 'Edit scheduled session' : 'Schedule new session'} pl="10px" />
			{!loading && initialValue ? (
				<Box
					width={{
						lg: '60%',
						md: '100%',
						sm: `100%`,
						xs: `100%`,
					}}
					bg="#FFFFFF"
					mb="100px"
					py="10px"
				>
					<Formik
						initialValues={initialValue}
						onSubmit={onSubmitHandler}
						enableReinitialize
						validationSchema={validationSchema(locationOptions)}
					>
						{({
							values,
							setFieldValue,
							validateForm,
							submitForm,
							setSubmitting,
							errors,
						}) => {
							if (values?.coachee && values?.meetingSessionType) {
								setCountCoachee(values?.coachee);
								setCountMeeting(values?.meetingSessionType);
							}
							const locationSlug: any = locationOptions.find(
								(obj) => obj._id === values.meetingSessionLocation
							)?.slug;
							// const selectedConn = connectionsList?.connections?.find(
							// 	(conn: any) => conn?.coachee?._id === values?.coachee
							// );

							// const coacheeOrgPresent =
							// 	selectedConn?.coachee?.meta?.codeVerifiedForOrganization;
							// if (coacheeOrgPresent) {
							// 	const location = locationOptions.find(
							// 		(obj) => obj.label === 'My Coaching Place'
							// 	);
							// 	if (location) {
							// 		values.meetingSessionLocation = location._id;
							// 	} else {
							// 		values.meetingSessionLocation = locationOptions[0]._id;
							// 	}
							// }
							// console.log("coacheeOrgPresent: ", coacheeOrgPresent);

							return (
								<Form>
									<Grid
										gridTemplateColumns="100%"
										gridTemplateRows="auto auto"
										gridRowGap="10px"
										gridColumnGap="10px"
										p="0 32px 32px"
									>
										<FormSelect
											label="Coachee"
											name="coachee"
											showSearch
											disabled={status === 'edit'}
											placeholder="Select a person"
											onChangeCustom={(value: any) => {
												// setFieldValue('coachee', value)
												const selectedConection =
													connectionsList?.connections?.find(
														(obj: any) => obj?.coachee?._id === value
													);
												setSelectedCoachee(selectedConection?.coachee);
												// console.log("selectedConection: ", selectedConection);
												setFieldValue('meta.participantEmails', [
													selectedConection?.coachee?.email,
												]);
											}}
											options={_.uniqBy(
												connectionsList?.connections,
												'coachee._id'
											)
												?.filter((obj: any) => obj?.coachee?.firstName)
												?.map((obj: any) => {
													return {
														label: `${obj?.coachee?.firstName} ${obj?.coachee?.lastName}`,
														value: obj?.coachee?._id,
													};
												})}
											mb="2.4rem"
										/>
										<FormSelect
											label="Session type"
											name="meetingSessionType"
											showSearch
											options={sessionTypeOptions}
											mb="2.4rem"
										/>
										<FormInput
											name="title"
											label="Session title"
											placeholder="Enter the session title"
										/>
										<Box height="1px" bg="grey.200" my="2.4rem" />
										<FormDatePicker
											name="scheduledDate"
											label="Date"
											defaultValue={initialValue?.scheduledDate}
											allowClear={false}
											placeholder="Select a date"
											//disabledDate={disablePastDtCurrent}
											className="borderless"
										/>
										<Flex flexDirection={{ xs: 'column', md: 'row' }} mb="2rem">
											<Box
												width={{ xs: '100%', md: '50%' }}
												pr={{ xs: '0px', md: '24px' }}
											>
												<Text
													fontFamily="semibold"
													fontSize="16px"
													lineHeight="145.9%"
												>
													Start time
												</Text>
												<FormTimePicker
													name="startDateTime"
													placeholder="Enter start time"
													className="borderless"
													minuteStep={5}
													marginBottom="0"
													onSelect={(value: any) => {
														// const endTemp =.format();
														setFieldValue(
															'startDateTime',
															moment(value)
														);
														setFieldValue(
															'endDateTime',
															moment(value.add(1, 'hour'))
															// moment(endTemp).isAfter(moment().endOf('day'))
															// ? moment().endOf('day')
															// : moment(endTemp)
														);
													}}
												/>
											</Box>
											<Box width={{ xs: '100%', md: '50%' }}>
												<Text
													fontFamily="semibold"
													fontSize="16px"
													lineHeight="145.9%"
												>
													End time
												</Text>
												<FormTimePicker
													minuteStep={5}
													name="endDateTime"
													placeholder="Enter end time"
													className="borderless"
													marginBottom="0"
													onSelect={(value: any) => {
														let StartHour = moment(
															values?.startDateTime
														).format('HH');
														let EndHour = moment(value).format('HH');

														if (
															parseInt(StartHour) === 23 &&
															parseInt(EndHour) === 23
														) {
															let date = moment(
																values?.startDateTime
															).format('YYYY-MM-DD');
															let time =
																moment(value).format('HH:mm:ss');
															let timeAndDate = moment(
																date + ' ' + time
															);
															setFieldValue(
																'endDateTime',
																timeAndDate
															);
														} else if (
															parseInt(StartHour) === 23 &&
															parseInt(EndHour) < 23
														) {
															let date = moment(
																values?.startDateTime
															).format('YYYY-MM-DD');
															let time =
																moment(value).format('HH:mm:ss');
															let timeAndDate = moment(
																date + ' ' + time
															).add(1, 'day');

															setFieldValue(
																'endDateTime',
																timeAndDate
															);
														} else {
															setFieldValue(
																'endDateTime',
																moment(value)
															);
														}
													}}
												/>
											</Box>
										</Flex>
										<FormSelect
											disabled={
												//status === 'edit' ||
												locationOptions?.length === 0
											}
											name="meetingSessionLocation"
											label="Location"
											options={locationOptions?.filter(
												(x: any) => x?.name !== 'TGC Virtual meeting'
											)}
											mb="2.4rem"
											value={
												locationOptions?.length
													? values?.meetingSessionLocation
													: undefined
											}
											onChangeCustom={(value: string) => {
												setTimeout(() => {
													setFieldValue('meetingSessionLocation', value);
													const locationSlug = locationOptions.find(
														(obj) => obj._id === value
													).slug;
													if (locationSlug === 'face-to-face') {
														setFieldValue('meta.f2fdescription', '');
													}
													if (
														!(
															locationSlug === 'my-coaching-place' ||
															locationSlug === 'face-to-face'
														)
													) {
														setFieldValue('meetingUrl', '');
													}

													if (
														user?.preference?.coach?.meeting
															?.meetingSessionLocation === value &&
														user?.preference?.coach?.meeting?.link &&
														user?.preference?.coach?.meeting
															?.saveForFuture &&
														!(
															locationSlug === 'my-coaching-place' ||
															locationSlug === 'face-to-face'
														)
													) {
														setFieldValue(
															'meetingUrl',
															user?.preference?.coach?.meeting?.link
														);
													}
												});
											}}
										/>
										{!(
											locationSlug === 'my-coaching-place' ||
											locationSlug === 'face-to-face'
										) && (
											<>
												<FormInput
													name="meetingUrl"
													//disabled={status === 'edit'}
													label="External meeting link"
													placeholder="Enter meeting link"
												/>
												<Flex alignItems="center" mb="1rem">
													<Checkbox
														checked={values?.meta?.saveForFuture}
														onChange={(value: any) => {
															setFieldValue(
																'meta.saveForFuture',
																value
															);
														}}
														activeColor="secondary.50"
														size={20}
													/>
													<Text ml="10px" fontSize="16px" mr="1.6rem">
														Save this link for the future
													</Text>
												</Flex>
												<Flex alignItems="center">
													<Checkbox
														checked={values?.meta?.isDefault}
														onChange={(value: any) => {
															setFieldValue('meta.isDefault', value);
														}}
														activeColor="secondary.50"
														size={20}
													/>
													<Text ml="10px" fontSize="16px" mr="1.6rem">
														Make this as default
													</Text>
												</Flex>
											</>
										)}
										{locationSlug === 'face-to-face' && (
											<FormInput
												name="meta.f2fdescription"
												label="Location Description"
												placeholder="Enter the session title"
											/>
										)}
										<Box height="1px" bg="grey.200" my="2.4rem" />

										{/* <FormInput
											name="sharedNotes.content"
											type="textarea"
											label="Shared Notes"
											onChange={({ target: { value } }: any) => {
												setFieldValue('sharedNotes', {
													draftForCoachee: value,
													draftForCoach: value,
													content: value,
												});
											}}
											showOptional={true}
										/> */}
										<Flex justifyContent={'space-between'}>
											<Text
												as="label"
												fontSize="h5"
												color="primary.50"
												fontFamily="semibold"
											>
												Shared Notes
											</Text>
											<Text>Optional</Text>
										</Flex>
										<Input.TextArea
											value={values?.sharedNotes?.content ?? ''}
											onChange={(e) => {
												const value = e.target.value;
												setFieldValue('sharedNotes', {
													draftForCoachee: value,
													draftForCoach: value,
													content: value,
												});
											}}
											placeholder="Shared Notes..."
											rows={4}
											style={{ minHeight: 100 }}
										/>
										<Text mb="24px">
											These notes will be visible to the client
										</Text>
										{/* <FormInput
											name="privateNotes"
											type="textarea"
											label="Private Notes"
											onChange={({ target: { value } }: any) => {
												setFieldValue('privateNotes', value);
											}}
											showOptional={true}
										/> */}

										<Flex justifyContent={'space-between'}>
											<Text
												as="label"
												fontSize="h5"
												color="primary.50"
												fontFamily="semibold"
											>
												Private Notes
											</Text>
											<Text>Optional</Text>
										</Flex>
										<Input.TextArea
											value={values?.privateNotes ?? ''}
											onChange={(e) => setFieldValue('privateNotes', e.target.value)}
											placeholder="Private Notes..."
											rows={4}
											style={{ minHeight: 100 }}
										/>

										<Text mb="24px">
											These notes will not be visible to the client
										</Text>
										<>
											<Flex justifyContent="space-between" mb="8px">
												<Text
													fontFamily="semibold"
													fontSize="16px"
													lineHeight="145.9%"
												>
													Attachments
												</Text>
												<Text color="primary.150">Optional</Text>
											</Flex>
											{values?.attachments?.map((file: any, idx: number) => (
												<Flex
													justifyContent="space-between"
													alignItems="center"
													my="8px"
													border="1px solid #555555"
													borderRadius="5px"
													p="5px"
												>
													<Link
														key={idx}
														to={`${process.env.REACT_APP_S3_BASE_URL}/${file.key}`}
														target="_blank"
													>
														<Text
															fontFamily="semibold"
															fontSize="16px"
															lineHeight="145.9%"
															wordBreak="break-all"
														>
															{file?.key?.replace('attachments/', '')}
														</Text>
													</Link>

													<Box>
														<Button
															variant="transparent"
															type="button"
															onClick={() => {
																if (!file?.isShared)
																	setFieldValue(
																		`attachments.${idx}.isShared`,
																		!file?.isShared
																	);
															}}
														>
															{file?.isShared ? 'Shared' : 'Share'}
														</Button>

														{file?.uploadedBy && (
															<Button
																variant="transparent"
																type="button"
																onClick={() => {
																	if (
																		values.attachments
																			.length === 1
																	) {
																		setFileList([]);
																		setFieldValue(
																			'attachments',
																			[]
																		);
																	} else {
																		const newList =
																			values.attachments?.filter(
																				(
																					x: any,
																					key: number
																				) => key !== idx
																			);
																		setFileList(newList);
																		setFieldValue(
																			'attachments',
																			newList
																		);
																	}
																}}
															>
																Remove
															</Button>
														)}
													</Box>
												</Flex>
											))}
											<AntdUploadArea
												relativePath="attachments/"
												key="attachments"
												label="attachments-upload"
												title="+ Add attachment"
												accept="*"
												//disabled={iseHuddleAdminCreated}
												callback={(response) => {
													// console.log('response', response);
													// const tempObj = {
													// 	basePath: process.env.REACT_APP_S3_BASE_URL,
													// 	directoryName: 'users',
													// 	fileName: response?.key?.replace(
													// 		'users/',
													// 		''
													// 	),
													// 	sizeInBytes: response?.size,
													// };
													message.loading('Uploading');
													const tempObj = {
														key: response?.key,
														type: 1,
														isShared: searchParams?.id ? true : false,
														uploadedBy: user?._id,
														fileName: response?.name,
													};
													setFileList((fileList: any) => [
														...fileList,
														tempObj,
													]);
													setFieldValue('attachments', [
														...values?.attachments,
														tempObj,
													]);
												}}
											/>
										</>
									</Grid>
									<Modal
										onCancel={() => setCreditLimitError(false)}
										centered
										open={creditLimitError}
										footer={false}
									>
										<Text as="h2" fontWeight="semibold">
											You’ve reached the end of your credits
										</Text>
										{/* <Text mb="8px">Oh No!</Text> */}
										<Text mb="4px">
											{/* You'll need some more session credits in your account to
											invite a new coachee. Click below to see session credits
											options */}
											You’ll need some more session credits in your account to
											book a new session. Click below to see session credit
											options.
										</Text>

										<Flex alignItems="center" mt="16px">
											<Link to={'/coach/subscriptions'}>
												<Button className="sm" mr="5px">
													Add Session Credits
												</Button>
											</Link>
											<Button
												type="button"
												onClick={() => setCreditLimitError(false)}
												variant="secondary"
												className="sm"
												ml="1rem"
											>
												Cancel
											</Button>
										</Flex>
									</Modal>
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
												{/* Great! You’re all set to onboard a new coachee.
												We'll automatically deduct 1 of your available
												credits, which also covers your first session. */}
												Great! We'll automatically deduct 1 of your
												available credits for this session.
											</Text>

											<Flex alignItems="center" mt="16px">
												<Button
													className="sm"
													mr="5px"
													onClick={() => {
														submitForm();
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
									<PageFooter isForm={true} ml="-48px">
										<Button
											type="button"
											disabled={buttonLoader || values?.coachee === undefined}
											onClick={() => {
												const selectedConnection =
													connectionsList?.connections?.find(
														(obj: any) =>
															obj?.coachee?._id === values?.coachee
													);

												// TGC connection
												if (selectedConnection?.organizationVerticalCode) {
													submitForm();
													setTimeout(() => {
														setSubmitting(false);
													}, 500);
												} else {
													if (
														subscriptionCredits?.creditReport
															?.availableCredits === 0 &&
														sessionList?.sessions?.length !== 0
													) {
														validateForm().then((res: any) => {
															if (_.isEmpty(res)) {
																setCreditLimitError(true);
																setButtonLoader(false);
															} else {
																submitForm();
																setButtonLoader(false);
															}
														});
													} else {
														validateForm().then((res: any) => {
															if (_.isEmpty(res)) {
																if (id) {
																	submitForm();
																} else {
																	// if (
																	// 	(selectedCoachee?.preference
																	// 		?.coachee
																	// 		?.registrationType ===
																	// 		COACHEE_REGISTRATION_TYPE.CONNECTION_INVITE &&
																	// 		sessionList?.sessions
																	// 			?.length !== 0) ||
																	// 	selectedCoachee?.preference
																	// 		?.coachee
																	// 		?.registrationType ===
																	// 		COACHEE_REGISTRATION_TYPE.REPORT_INVITE
																	// )
																	if (
																		(selectedConnection?.coachee
																			?.preference?.coachee
																			?.registrationType ===
																			COACHEE_REGISTRATION_TYPE.REPORT_INVITE &&
																			!selectedConnection
																				?.meta
																				?.remainderSent) ||
																		sessionList?.sessions
																			?.length !== 0
																	)
																		setCreditModal(true);
																	else submitForm();
																}
																setTimeout(() => {
																	setButtonLoader(false);
																}, 500);
															} else {
																submitForm();
															}
														});
													}
												}
											}}
										>
											{`${
												status === 'edit' ? 'Update' : 'Save'
											} and Continue`}
										</Button>
										<Link to="/coach/sessions">
											<Button variant="secondary">Cancel</Button>
										</Link>
									</PageFooter>
								</Form>
							);
						}}
					</Formik>

					{/* <AskConfirmation
						title={'Break Connection'}
						message={
							<Text>
								Are you sure you wish to break this connection? This action is
								irreversible.
							</Text>
						}
						visible={breakConnection}
						onClose={() => {
							setBreakConnection(false);
							setConnectionDetails('');
						}}
						onOk={() => {
							setBreakConnection(false);
							setConnectionDetails('');
						}}
						onOkText={'Break Connection'}
						showDeleteIcon={false}
					/> */}
				</Box>
			) : (
				<Box
					height="calc(100vh - 233px)"
					borderRadius="5px"
					border="2px dashed #9CA3AF"
					display="flex"
					alignItems="center"
					justifyContent="center"
				>
					<Box textAlign="center">
						<Box>
							<Spin indicator={antIcon} />
						</Box>
						<Text as="span" fontSize="20px" fontFamily="medium" marginTop="24px">
							Loading...
						</Text>
					</Box>
				</Box>
			)}
		</>
	);
};

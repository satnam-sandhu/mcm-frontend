import { FC, useEffect, useState } from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import * as yup from 'yup';
import { message } from 'antd';
import moment from 'moment';
import { Modal as AntdModal } from 'antd';

import { Box, Button, Flex, Grid, Image, Text, AntdUploadArea, Modal } from 'atoms';
import { FormInput, FormSelect, FormPhoneNumber, FormDatePicker } from 'molecules';
import CodeVerifyForm from 'templates/CodeVerifyForm';
import ChangeEmailForm from 'templates/ChangeEmailForm';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { disableFutureDtCurrent } from 'helpers/date-helpers';
import { ASSET_ENDPOINT } from 'settings/constants';
import { ALPHANUMERIC_SPACE } from 'settings/constants';
import { DEFAULT_FREE_CREDIT } from 'typings/enums/users';
import useAuth from 'pages/Auth/context/Authentication';
import SubscriptionGroup from 'assets/images/SubscriptionGroup.png';
import useSchools from 'pages/Schools/context/schools';
import useCohorts from 'pages/Cohorts/context/cohorts';
import { capitalizeFirstLetter, phoneNumberFormat } from 'helpers/common';

export const AboutValidationSchema = (userType: string) => {
	return userType === 'coach'
		? yup.object().shape({
				firstName: yup
					.string()
					.required('First Name is required')
					.max(20)
					.matches(/^[a-zA-Z ]*$/, 'Letters only allowed'),
				lastName: yup
					.string()
					.required('Last Name is required')
					.max(20)
					.matches(/^[a-zA-Z\s\-]*$/, 'Only letters, space, and hyphen are allowed'),
				email: yup.string().required('Email Required').email('Enter valid email'),
				hoursCoached: yup
					.number()
					.typeError('Hours should be a number')
					.nullable()
					.test(
						'is-valid-format',
						'Hours should have at most one decimal digit',
						(value: any) => {
							return !value || /^[0-9]+(\.[0-9])?$/.test(value);
						}
					),
		  })
		: yup.object().shape({
				firstName: yup
					.string()
					.required('First Name is required')
					.max(20)
					.matches(/^[a-zA-Z ]*$/, 'Letters only allowed'),
				lastName: yup
					.string()
					.required('Last Name is required')
					.max(20)
					.matches(/^[a-zA-Z\s\-]*$/, 'Only letters, space, and hyphen are allowed'),
				email: yup.string().required('Email Required').email('Enter valid email'),
				clientRole: yup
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
};

type formValuesType = {
	firstName: string;
	lastName: string;
	email: string;
	location: string;
	phone: string;
	anonymousOrganization: string;
	organizationUrl: string;
	organizationRole: string;
	pronoun: string;
	types: any;
	images: any;
	hoursCoached: any;
	dob: any;
	preference?: any;
	schoolCodeVerified?: boolean;
	school?: string;
};

export type ProfileFormProps = {
	userType: string;
	initialValues?: any;
	onSubmit?: (
		values?: formValuesType,
		formikHelpers?: FormikHelpers<formValuesType>
	) => void | Promise<void>;
	isViewMode?: boolean;
	setSchoolVerifyModal?: any;
};

export const About: FC<ProfileFormProps> = ({
	initialValues: iV,
	userType,
	isViewMode,
	onSubmit,
}) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [showSchoolVerifyModal, setSchoolVerifyModal] = useState<boolean>(false);
	const [showSubscriptionModal, setShowSubscriptonModal] = useState<boolean>(false);
	const [showEmailChangeModal, setEmailChangeModal] = useState<boolean>(false);

	const {
		state: { list: schools },
		actions: { fetchAllSchools },
	} = useSchools();

	const {
		state: { list: cohorts },
		actions: { fetchAllCohorts },
	} = useCohorts();

	const {
		state: { user, currentPortal },
		actions: {
			updateProfile,
			schoolCodeVerify,
			checkEmailAlreadyExists,
			changeEmail,
			getProfileDataUpdateStorage,
		},
	} = useAuth();

	const [initialValue, setValues] = useState({
		firstName: '',
		lastName: '',
		email: '',
		location: '',
		organizationRole: '',
		anonymousOrganization: '',
		organizationUrl: '',
		countryCode: '1',
		phone: '',
		types: [2],
		dob: undefined,
		images: {},
		...iV,
		meta: {
			...iV?.meta,
			pronoun: 'Prefer not to say',
		},
	});
	useEffect(() => {
		setValues({
			...iV,
			countryCode:
				iV?.countryCode?.indexOf('+') === -1 ? `+${iV?.countryCode}` : iV?.countryCode,
			phone: phoneNumberFormat(iV?.countryCode, iV?.phone),
			meta: {
				...iV?.meta,
				pronoun: iV?.meta?.pronoun || 'Prefer not to say',
			},
			school: iV?.school?._id || iV?.school,
			cohort: iV?.cohort?._id || iV?.cohort,
		});
	}, [iV]);

	useEffect(() => {
		fetchAllSchools({ all: true, statuses: [1] });
	}, []);

	useEffect(() => {
		if (iV?.school) {
			let params = { all: true };
			params['schools'] = iV?.school?._id || iV?.school;
			fetchAllCohorts(params);
		}
	}, [iV]);

	function onKeyDown(keyEvent: any) {
		if ((keyEvent.charCode || keyEvent.keyCode) === 13) {
			keyEvent.preventDefault();
		}
	}

	let schoolList: any =
		schools?.schools?.map((x: any, key: any) => ({
			label: x?.name,
			value: x?._id,
		})) || [];

	if (
		schoolList?.length > 0 &&
		schoolList?.filter((x: any) => x?.value === (iV?.school?._id || iV?.school))?.length ===
			0 &&
		iV?.school?._id
	) {
		schoolList.push({ label: iV?.school?.name, value: iV?.school?._id || iV?.school });
	}

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={onSubmitHandler}
			enableReinitialize
			validationSchema={AboutValidationSchema(userType)}
		>
			{({ values, setFieldValue }) => {
				return (
					<Form onKeyDown={onKeyDown}>
						<Grid gridAutoFlow="column" p="2rem" minHeight="200px">
							<Box>
								<FormInput
									label="First Name*"
									name="firstName"
									placeholder="Enter your First Name"
									defaultValue={values?.firstName}
									disabled={isViewMode}
									onChange={(e: any) => {
										setFieldValue(
											'firstName',
											capitalizeFirstLetter(e?.target?.value)
										);
									}}
								/>
								<FormInput
									label="Last name*"
									name="lastName"
									placeholder="Enter your Last Name"
									defaultValue={values?.lastName}
									disabled={isViewMode}
									onChange={(e: any) => {
										setFieldValue(
											'lastName',
											capitalizeFirstLetter(e?.target?.value)
										);
									}}
								/>

								<FormInput
									label="Email Address"
									name="email"
									disabled
									placeholder="Enter your Email"
									defaultValue={values?.email}
								/>
								{!isViewMode && userType !== 'admin' && (
									<Text
										onClick={() => {
											setEmailChangeModal(true);
										}}
										fontFamily={'semibold'}
										color="secondary.50"
										mb="1rem"
										cursor="pointer"
									>
										Change Email
									</Text>
								)}
								<FormPhoneNumber
									label="Phone number"
									name="phone"
									setCountryCode={(value: any) => {
										setFieldValue('countryCode', value);
									}}
									onChangeCustom={(e: any) => {
										setFieldValue('phone', e);
									}}
									disabled={isViewMode}
									//showOptional={!isViewMode}
								/>

								{((values?.images?.fileName && isViewMode) || !isViewMode) && (
									<>
										<Flex justifyContent="space-between">
											<Text
												fontFamily="semibold"
												fontSize="16px"
												lineHeight="145.9%"
											>
												Profile photo
											</Text>
											<Text color="primary.150">Optional</Text>
										</Flex>
										<Box mt="10px" mb="2.4rem">
											{values?.images?.[0] ? (
												<Box>
													<Box
														width="200px"
														height="200px"
														borderRadius={'200px'}
														overflow="hidden"
													>
														<Image
															src={`${ASSET_ENDPOINT}${values?.images?.[0]}`}
															objectfit="cover"
															width="200px"
															height="200px"
														/>
													</Box>
													{!isViewMode && values?.images?.[0] && (
														<Button
															onClick={() => {
																setFieldValue('images', []);
															}}
															pt="1rem"
															pb="0.8rem"
															lineHeight={'10px'}
															fontSize="10px"
															mt="1rem"
														>
															Delete Profile Photo
														</Button>
													)}
												</Box>
											) : (
												<AntdUploadArea
													key="profile"
													label="profile-upload"
													title="+ Add attachment"
													name="profile"
													callback={(response) => {
														message.loading('Uploading');
														setFieldValue('images', [
															response?.key || response?.Key,
														]);
													}}
												/>
											)}
										</Box>
									</>
								)}

								{!isViewMode ? (
									<FormDatePicker
										label="Date of birth"
										name="dob"
										placeholder="Select date"
										className="borderless"
										allowClear={true}
										disabledDate={disableFutureDtCurrent}
										disabled={isViewMode}
										defaultValue={values?.dob ? moment(values?.dob) : undefined}
										showOptional={!isViewMode}
									/>
								) : (
									<FormInput
										label="Date of birth"
										value={
											values?.dob
												? moment(values?.dob).format('MMM DD YYYY')
												: undefined
										}
										name="dob"
										placeholder="Select date"
										disabled={isViewMode}
										showOptional={!isViewMode}
									/>
								)}

								{((isViewMode && userType === 'coach') ||
									(!isViewMode &&
										(userType === 'coachee' ||
											initialValue?.roles?.find(
												(x: any) => x?.name === 'Coachee'
											)))) && (
									<>
										<FormInput
											label="Organisation name"
											name="anonymousOrganization"
											placeholder="Enter organisation name"
											disabled={isViewMode}
											showOptional={!isViewMode}
										/>

										<FormInput
											label="Role"
											name="clientRole"
											placeholder="Enter Role"
											disabled={isViewMode}
											showOptional={!isViewMode}
										/>

										<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
									</>
								)}

								<FormSelect
									name="meta.pronoun"
									label="Pronoun"
									options={[
										{ label: 'He', value: 'He' },
										{ label: 'She', value: 'She' },
										{
											label: 'They',
											value: 'They',
										},
										{
											label: 'Prefer not to say',
											value: 'Prefer not to say',
										},
									]}
									disabled={isViewMode}
									showOptional={!isViewMode}
									wrapOptionalText={false}
								/>

								<FormInput
									label="Name Pronounciation"
									name="meta.pronunciation"
									disabled={isViewMode}
									showOptional={!isViewMode}
								/>

								{((!isViewMode && userType === 'coach') ||
									(isViewMode &&
										initialValue?.roles?.find(
											(x: any) => x?.name === 'Coach'
										))) && (
									<>
										{' '}
										<FormInput
											label="Hours coached so far"
											name="hoursCoached"
											defaultValue={values?.preference?.coach?.hoursCoached}
											disabled={isViewMode}
											showOptional={!isViewMode}
										/>
										<>
											<Flex
												style={{ gap: '2.4rem' }}
												display={{
													xs: 'block!important',
													sm: 'flex!important',
												}}
											>
												<FormSelect
													name="school"
													placeholder="Select Training Provider"
													label="Training Provider"
													showSearch={true}
													allowClear={!iV?.meta?.schoolCodeVerified}
													options={schoolList}
													onChangeCustom={(x: any) => {
														setFieldValue('cohort', undefined);
														fetchAllCohorts({
															all: true,
															schools: [x],
														});
													}}
													disabled={
														isViewMode || iV?.meta?.schoolCodeVerified
													}
													showOptional={!isViewMode}
													wrapOptionalText={false}
												/>
												{!iV?.meta?.schoolCodeVerified &&
													values?.school && (
														<Button
															type="button"
															onClick={() =>
																setSchoolVerifyModal(true)
															}
															width={{
																xs: '100%',
																sm: '370px',
															}}
															mt={{
																xs: '0.5rem',
																sm: '3rem',
															}}
															mb={{ xs: '1rem', sm: 'unset' }}
															variant="secondary"
															height={'45px!important'}
														>
															Enter Training Provider Code
														</Button>
													)}
											</Flex>
											<FormSelect
												name="cohort"
												placeholder="Select Cohort"
												label="Cohort"
												showSearch={true}
												options={
													cohorts?.cohorts?.map((x: any, key: any) => ({
														label: x?.name,
														value: x?._id,
													})) || []
												}
												disabled={isViewMode}
												//showOptional={!isViewMode}
												wrapOptionalText={false}
											/>
										</>
									</>
								)}
							</Box>
						</Grid>

						{!isViewMode && (
							<Box p="2rem">
								<Button
									variant="primary"
									fontFamily="semibold"
									fontSize="16px"
									py="8px"
								>
									Save profile and continue
								</Button>
							</Box>
						)}

						<Modal
							onClose={() => {
								setSchoolVerifyModal(false);
							}}
							isOpen={showSchoolVerifyModal}
						>
							<Box p={{ xs: '15px', sm: '30px' }}>
								<CodeVerifyForm
									onSubmit={(formvalues) => {
										if (formvalues?.code)
											schoolCodeVerify(
												{
													...formvalues,
													userType: currentPortal,
													userId: user?._id,
													school: values?.school,
													matchingEligiblity: true,
												},
												() => {
													updateProfile(
														{
															school: values?.school,
														},
														() => {
															setSchoolVerifyModal(false);
															getProfileDataUpdateStorage();
															setShowSubscriptonModal(true);
														}
													);
												}
											);
									}}
									userType={currentPortal}
									isAboutPage={true}
									onCancel={() => {
										setSchoolVerifyModal(false);
									}}
								/>
							</Box>
						</Modal>

						<AntdModal
							open={showSubscriptionModal}
							onCancel={() => {
								setShowSubscriptonModal(false);
							}}
							footer={false}
							width={650}
						>
							<Box p={'12px'}>
								<Flex justifyContent={'center'}>
									<Image
										src={SubscriptionGroup}
										alt="Subscription group"
										width="308px"
									/>
								</Flex>
								<Text fontFamily="Archivo-Bold" fontSize="h4" my="1rem">
									Free Credits - Our gift to you
								</Text>

								{user?.meta?.schoolCodeVerified &&
								user?.school?.matchingEligiblity ? (
									<>
										{/* Code verified and school code eligible for matching*/}
										<Text fontSize={'p1'} mb="1.5rem">
											As a special welcome gift, we're giving you{' '}
											<Text
												as="span"
												fontFamily={'bold'}
												color="secondary.50"
											>
												{user?.school?.meta?.numberOfFreeCredits || 0}*
											</Text>{' '}
											session credits to get you started with My Coaching
											Place. This means you'll be able to use My Coaching
											Place with your own clients and really get to experience
											the benefits first-hand.
										</Text>
										<Text fontSize={'p1'} mb="1.5rem">
											Your privilege code also opens access for you to be
											matched with coachees sourced by My Coaching Place. You
											can complete your profile for matching as part of next
											steps and then you will be available to receive
											connection requests from coachees matched with your
											profile. For each coaching session you have with a
											matched coachee, you will receive 1 session credit. This
											means that these sessions will be logged as ‘paid’ for
											ICF accreditation purposes.
										</Text>
									</>
								) : user?.meta?.schoolCodeVerified &&
								  !user?.school?.matchingEligiblity ? (
									<>
										{/* Code verified but school code not eligible for matching*/}
										<Text fontSize={'p1'} mb="1.5rem">
											As a special welcome gift, we're giving you{' '}
											<Text
												as="span"
												fontFamily={'bold'}
												color="secondary.50"
											>
												{user?.school?.meta?.numberOfFreeCredits || 0}
											</Text>{' '}
											session credits to get you started with My Coaching
											Place. This means you'll be able to use My Coaching
											Place with your own clients and really get to experience
											the benefits first-hand.
										</Text>
									</>
								) : (
									<>
										{' '}
										{/* Code not verified */}
										<Text fontSize={'p1'} mb="1.5rem">
											As a special welcome gift, we're giving you{' '}
											<Text
												as="span"
												fontFamily={'bold'}
												color="secondary.50"
											>
												{DEFAULT_FREE_CREDIT || 0}*
											</Text>{' '}
											session credits to get you started with My Coaching
											Place. This means you'll be able to use My Coaching
											Place with your own clients and really get to experience
											the benefits first-hand.
										</Text>
									</>
								)}

								<Text fontSize={'p1'}>Here's how the session credits work:</Text>
								<Grid
									mt="1.5rem"
									border="1px solid #D1D5DB"
									p="2rem"
									gridTemplateColumns={{ xs: '100%', sm: ' 1fr 1fr' }}
									fontSize="1.6rem"
								>
									<Box>
										<Text fontFamily={'semibold'}>Feature</Text>
										<Text my="1.6rem">Onboarding a client +1 session *</Text>
										<Text>Scheduling a session *</Text>
									</Box>
									<Box>
										<Text fontFamily={'semibold'}>Session Credits Needed</Text>
										<Text my="1.6rem">1 session credit</Text>
										<Text>1 session credit</Text>
									</Box>
								</Grid>

								<Text my="1.5rem" fontSize="1.6rem">
									* Includes: Integrated video call, session booking, session
									summary and feedback, capturing reflections, on platform
									messaging, file sharing, sharing templates (inc coaching
									agreement), automated session log.
									<br />
									<br />* Free session credits are valid for 6 months
								</Text>
								<Button
									onClick={() => {
										setShowSubscriptonModal(false);
									}}
								>
									Continue
								</Button>
							</Box>
						</AntdModal>

						<Modal
							onClose={() => {
								setEmailChangeModal(false);
							}}
							isOpen={showEmailChangeModal}
						>
							<Box p={{ xs: '15px', sm: '30px' }}>
								<ChangeEmailForm
									oldEmail={initialValue?.email}
									onSubmit={(formvalues) => {
										if (formvalues?.email)
											checkEmailAlreadyExists(
												{
													...formvalues,
												},
												'about',
												() => {
													changeEmail(formvalues, () => {
														updateProfile(
															{
																_id: user?._id,
																email: formvalues?.email,
															},
															() => {
																setEmailChangeModal(false);
															},
															'Email changed successfully'
														);
													});
												}
											);
									}}
									userType={currentPortal}
									isAboutPage={true}
									onCancel={() => {
										setEmailChangeModal(false);
									}}
								/>
							</Box>
						</Modal>
					</Form>
				);
			}}
		</Formik>
	);
};

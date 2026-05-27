import { FC, useEffect, useState, useRef } from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import * as yup from 'yup';
import { Checkbox, Input, Modal } from 'antd';
import { toast as message } from 'react-toastify';
import _ from 'lodash';

import { Box, Button, Flex, Grid, Text, QuillEditor } from 'atoms';
import { FormSelect, GooglePlaceSearch } from 'molecules';
import { UserType } from 'typings/enums/users';

import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

import {
	CurrentCredentials,
	CoachingCredentials,
	CoachingBodies,
	AssessmentTools,
	OtherAssessmentTools,
} from 'settings/constants';

import { useTags } from 'pages/Tags/context/tags';
import { CareerExperienceOptions } from 'settings/constants';

const generalValidationRules = {
	sectorExperience: yup
		.array()
		.required('Sector experience is required')
		.min(1, 'Minimum one is required')
		.max(3, 'Maximum 3 is required'),
	seniorExperience: yup
		.array()
		.required('Senior level is required')
		.min(1, 'Minimum one is required')
		.max(3, 'Maximum 3 is required'),
	experienceInYears: yup.string().required('Year of experience is required'),
	expectedAreas: yup
		.array()
		.required('Comfortable is required')
		.min(1, 'Minimum one is required')
		.max(12, 'Maximum 12 is required'),
};

type formValuesType = {
	sectorExperience: any;
	seniorExperience: any;
	expectedAreas: any;
	professionalLicense: boolean;
	coachingBodies: any;
	assessmentTools: any;
	otherAssessments: any;
};

export type ProfileFormProps = {
	userType?: string | UserType;
	initialValues?: any;
	onSubmit?: (
		values?: formValuesType,
		formikHelpers?: FormikHelpers<formValuesType>
	) => void | Promise<void>;
	defualtValue: any;
};

export function convertAddressComponents(addrComp: any) {
	let newAddr: any = {};
	addrComp.forEach((el: any) => {
		if (el.types.includes('locality')) {
			newAddr.cityName = el.long_name;
		} else if (el.types.includes('administrative_area_level_1')) {
			newAddr.stateName = el.long_name;
		} else if (el.types.includes('country')) {
			newAddr.countryName = el.long_name;
		}
	});
	return newAddr;
}

export const Experience: FC<ProfileFormProps> = ({
	initialValues: iV,
	userType,
	onSubmit,
	defualtValue,
}) => {
	const currentTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

	const inputRef = useRef<any>(null);
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [showInsuranceModal, setShowInsuranceModal] = useState<boolean>(false);
	const [pendingSubmitData, setPendingSubmitData] = useState<any>(null);
	const [initialValue, setValues] = useState({
		sectorExperience: undefined,
		seniorExperience: undefined,
		expectedAreas: undefined,
		platform: ['0'],
		professionalLicense: false,
		coachingBodies: [],
		assessmentTools: [],
		otherAssessments: [],
		location: {
			city: '',
			state: '',
			country: '',
		},
		timezone: undefined,
	});

	let moment = require('moment-timezone');
	let timeZones = moment.tz.names();
	let offsetTmz: any = [];

	for (var i in timeZones) {
		// Split the time value into hours and minutes
		const [hours, minutes] = moment.tz(timeZones[i]).format('Z').split(':');
		// Format the time in the desired format
		const convertedTime = `${hours}.${minutes}`;

		offsetTmz.push({
			label: `(UTC${moment.tz(timeZones[i]).format('Z')}) ${timeZones[i]}`,
			value: timeZones[i],
			offset: parseFloat(convertedTime),
		});
	}

	const {
		state: { tagTypes, list },
		actions: { fetchTagTypes, fetchTags },
	} = useTags();

	useEffect(() => {
		fetchTagTypes({ page: 1 });
	}, []);

	useEffect(() => {
		fetchTags({ all: true });
	}, []);

	useEffect(() => {
		if (iV) {
			setValues({
				...defualtValue,
				...iV,
				sectorExperience: defualtValue?.sectorExperience?.map((x: any) => x?._id),
				seniorExperience: defualtValue?.seniorExperience?.map((x: any) => x?._id),
				expectedAreas: defualtValue?.expectedAreas?.map((x: any) => x?._id),
				platform: iV?.platform?.length > 0 ? iV?.platform : ['0'],
				professionalLicense: iV?.professionalLicense || false,
				location: iV?.location || {},
				coachingBodies: iV?.coachingBodies || [],
				assessmentTools: iV?.assessmentTools || [],
				otherAssessments: iV?.otherAssessments || [],
				timezone:
					iV?.timezone?.value ||
					offsetTmz?.find((x: any) => x?.value === currentTimeZone)?.value ||
					'',
				experienceInYears: iV?.experienceInYears ? `${iV?.experienceInYears}` : '',
			});
		}
	}, [iV, tagTypes]);

	const MOST_SENIOR_LEVEL_EXPERIENCE_TYPE = 2;
	const SECTOR_EXPERIENCE_TYPE = 3;
	const TOPICS_COMPORTABLE = 4;

	const { tags } = list;

	const SectorExperienceOptions = tags?.filter(
		(x: any) => x?.tagType?.type === SECTOR_EXPERIENCE_TYPE
	);

	const SeniorLevelOptions = tags?.filter(
		(x: any) => x?.tagType?.type === MOST_SENIOR_LEVEL_EXPERIENCE_TYPE
	);

	const TopicsComportableOptions = tags?.filter(
		(x: any) => x?.tagType?.type === TOPICS_COMPORTABLE
	);

	const handleKeyDown = (e: any) => {
		e.stopPropagation();
	};

	return (
		<>
		<Formik
			initialValues={initialValue}
		onSubmit={(formValues: any, actions) => {
			if (formValues?.bio?.length <= 8) {
				message.error('Bio is required');
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			} else if (!formValues?.timezone) {
				message.error('Timezone is required');
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			} else {
				let newData = {
					...formValues,
					timezone: offsetTmz?.find((x: any) => x?.value === formValues?.timezone),
					experienceInYears: parseInt(formValues?.experienceInYears),
					professionalLicense: formValues?.professionalLicense,
					coachingBodiesText:
						formValues?.coachingBodies?.filter((x: any) => x === '3')?.length > 0
							? formValues?.coachingBodiesText
							: '',
					assessmentToolsText:
						formValues?.assessmentTools?.filter((x: any) => x === '11').length > 0
							? formValues?.assessmentToolsText
							: '',
					otherAssessmentToolsText:
						formValues?.otherAssessments?.filter((x: any) => x === '19').length > 0
							? formValues?.otherAssessmentToolsText
							: '',
					tagTypes,
				};

				if (userType === 'coachee') {
					delete newData?.professionalLicense;
					delete newData?.currentCredentials;
					delete newData?.coachingCredentials;
					delete newData?.coachingBodies;
					delete newData?.coachingBodiesText;
					delete newData?.assessmentTools;
					delete newData?.assessmentToolsText;
					delete newData?.otherAssessments;
					delete newData?.location;
				} else {
					newData = {
						...newData,
						isResponseOnTime: true,
					};
				}

				// Check if coach doesn't have insurance - show modal
				if (userType === 'coach' && !formValues?.professionalLicense) {
					setPendingSubmitData(newData);
					setShowInsuranceModal(true);
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				} else {
					// Normal flow - submit directly
					onSubmitHandler({
						...newData,
					});
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}
			}
		}}
			enableReinitialize
			validationSchema={yup.object().shape({
				...generalValidationRules,
			})}
		>
			{({
				values,
				setFieldValue,
				setFieldError,
				isSubmitting,
				validateForm,
				submitForm,
				setSubmitting,
			}) => (
				<Form>
					<Grid gridAutoFlow="column" p="2rem" minHeight="200px">
						<Box>
							<FormSelect
								mode="multiple"
								name="sectorExperience"
								label="Sector experience ( select up to 3 tags )"
								//sortRequired={false}
								options={
									SectorExperienceOptions?.length > 0
										? SectorExperienceOptions?.map(
												(x: any) =>
													(x = {
														label: x?.name,
														value: x?._id,
														toolTipText: x?.description,
														// disabled:
														// 	values?.sectorExperience?.length >= 3,
													})
										  )
										: []
								}
								onChangeCustom={(e) => {
									console.log('e', e);
								}}
								maxSelectedLength={3}
								showSearch={true}
								showOptional={true}
								showOptionalText="Required for matching"
								mb="2.4rem"
							></FormSelect>
							<FormSelect
								mode="multiple"
								name="seniorExperience"
								label="Most Senior level Experience ( select up to 3 tags )"
								sortRequired={false}
								maxSelectedLength={3}
								options={SeniorLevelOptions?.map(
									(x: any) =>
										(x = {
											label: x?.name,
											value: x?._id,
											//disabled: values?.seniorExperience?.length >= 3,
										})
								)}
								showOptional={true}
								showSearch={true}
								showOptionalText="Required for matching"
								mb="2.4rem"
							/>

							<FormSelect
								name="experienceInYears"
								label="Years of career experience (after full time education)"
								sortRequired={false}
								options={CareerExperienceOptions}
								showOptional={true}
								showSearch={true}
								showOptionalText="Required for matching"
								mb="2.4rem"
							/>

							<FormSelect
								mode="multiple"
								name="expectedAreas"
								//sortRequired={false}
								maxSelectedLength={12}
								label={
									userType === 'coach' ? (
										<Text>
											Topics I feel comfortable working on with Coachees{' '}
											<br />( select up to 12 tags )
										</Text>
									) : (
										<Text>
											What areas would you like to focus on as part of your
											coaching? <br />( select up to 12 tags )
										</Text>
									)
								}
								options={TopicsComportableOptions?.map(
									(x: any, key: number) =>
										(x = {
											label: x?.name,
											value: x?._id,
											toolTipText: x?.description,
										})
								)}
								showOptional={true}
								showSearch={true}
								showOptionalText="Required for matching"
								tooltipPosition={'right'}
								mb="2.4rem"
							/>
							<Box height="1px" bg="grey.200" my="2.4rem" />
							<Flex justifyContent="space-between" mb="1rem">
								<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
									Bio
								</Text>
								<Text color="primary.150">Required for matching</Text>
							</Flex>
							{/* <TextEditor
								initialContent={defualtValue?.bio}
								heightInPx="150px"
								onContentChange={(value) => {
									setFieldValue('bio', value);
								}}
							/> */}
							<QuillEditor
								initialContent={defualtValue?.bio}
								placeholder="Write something..."
								isExternalAttachment={false}
								onContentChange={(value, text) => {
									setFieldValue('bio', value);
								}}
								heightInPx={'150px'}
							/>
							<Text mt="8px">
								This could include a brief description of your experience plus a
								statement explaining why coaching is important to you.
							</Text>
							{userType === 'coach' && (
								<>
							<Box height="1px" bg="grey.200" my="2.4rem" />
							<Flex justifyContent="space-between" mb="8px">
								<Text
									fontFamily="semibold"
									fontSize="16px"
									lineHeight="145.9%"
								>
									Do you have professional indemnity insurance?
								</Text>
								<Text color="primary.150">Required for matching</Text>
							</Flex>
							<Flex>
										<Checkbox
											value={values?.professionalLicense}
											checked={values?.professionalLicense}
											onChange={() => {
												setFieldValue(
													'professionalLicense',
													!values?.professionalLicense
												);
											}}
										/>{' '}
										<Text ml="1.2rem">Yes, I have insurance</Text>
									</Flex>
									<Text mt="8px">
										If you don’t have insurance yet, get insurance from one of
										our local partners.{' '}
										<a
											href="https://uk.westminster.global/?Introducer=8298"
											target="_blank"
										>
											<Text
												as="span"
												color="secondary.50"
												fontFamily="semibold"
											>
												Get insurance
											</Text>
										</a>
									</Text>
									<Box height="1px" bg="grey.200" my="2.4rem" />
									<FormSelect
										mode="multiple"
										name="currentCredentials"
										label="What coaching credentials do you currently hold?"
										options={CurrentCredentials}
										mb="2.4rem"
										showOptional={true}
										showSearch={true}
									/>
									<FormSelect
										mode="multiple"
										name="workingOnCredentials"
										label="Which coaching credentials are you working towards?"
										options={CoachingCredentials}
										mb="2.4rem"
										showOptional={true}
										showSearch={true}
									/>
									<FormSelect
										mode="multiple"
										name="coachingBodies"
										label="Which coaching bodies are you a current member of?"
										options={CoachingBodies}
										mb="2.4rem"
										showOptional={true}
										showSearch={true}
										dropdownRender={(menu) => (
											<>
												{menu}
												{values?.coachingBodies?.filter(
													(x: any) => x === '3'
												)?.length > 0 && (
													<>
														<Box
															height="1px"
															bg="grey.200"
															my="0.5rem"
														/>
														<Box p="8px 10px">
															<Input
																type="text"
																name="coachingBodiesText"
																ref={inputRef}
																defaultValue={
																	values?.coachingBodiesText
																}
																onKeyDown={handleKeyDown}
																onChange={(e) => {
																	setFieldValue(
																		'coachingBodiesText',
																		e?.target?.value
																	);
																}}
															/>
														</Box>
													</>
												)}
											</>
										)}
									/>
									{/* @ts-ignore */}
									{/* {values?.coachingBodiesText?.includes(CheckBodiesOther) && (
										<FormInput name="coachingBodiesText" />
									)} */}
									<FormSelect
										mode="multiple"
										name="assessmentTools"
										label="What assessment tools are you able to use confidently?"
										options={AssessmentTools}
										mb="2.4rem"
										showOptional={true}
										showSearch={true}
										dropdownRender={(menu) => (
											<>
												{menu}
												{values?.assessmentTools?.filter(
													(x: any) => x === '11'
												)?.length > 0 && (
													<>
														<Box
															height="1px"
															bg="grey.200"
															my="0.5rem"
														/>
														<Box p="8px 10px">
															<Input
																type="text"
																name="assessmentToolsText"
																ref={inputRef}
																defaultValue={
																	values?.assessmentToolsText
																}
																onKeyDown={handleKeyDown}
																onChange={(e) => {
																	setFieldValue(
																		'assessmentToolsText',
																		e?.target?.value
																	);
																}}
															/>
														</Box>
													</>
												)}
											</>
										)}
									/>
									{/* @ts-ignore */}
									{/* {values?.assessmentTools?.includes('11') && (
										<FormInput name="assessmentToolsText" />
									)} */}
									<FormSelect
										mode="multiple"
										name="otherAssessments"
										label="What are the other assessment tools you’re able to use?"
										options={OtherAssessmentTools}
										mb="2.4rem"
										showOptional={true}
										showSearch={true}
										dropdownRender={(menu) => (
											<>
												{menu}
												{values?.otherAssessments?.filter(
													(x: any) => x === '19'
												)?.length > 0 && (
													<>
														<Box
															height="1px"
															bg="grey.200"
															my="0.5rem"
														/>
														<Box p="8px 10px">
															<Input
																type="text"
																name="otherAssessmentToolsText"
																ref={inputRef}
																defaultValue={
																	values?.otherAssessmentToolsText
																}
																onKeyDown={handleKeyDown}
																onChange={(e) => {
																	setFieldValue(
																		'otherAssessmentToolsText',
																		e?.target?.value
																	);
																}}
															/>
														</Box>
													</>
												)}
											</>
										)}
									/>
									{/* @ts-ignore */}
									{/* {values?.otherAssessments?.includes('19') && (
										<FormInput name="otherAssessmentToolsText" />
									)} */}
									<Box height="1px" bg="grey.200" mb="2.4rem" />
									<Text
										fontFamily="semibold"
										fontSize="16px"
										lineHeight="145.9%"
										mb="8px"
									>
										Where will you be coaching?
									</Text>

									<Checkbox.Group
										name="platform"
										defaultValue={values?.platform}
										value={values?.platform}
										onChange={(checkedValues: any[]) => {
											if (checkedValues?.includes('0')) {
												setFieldValue('platform', checkedValues);
											}
										}}
									>
										{[
											{
												label: 'Remotely, via video call',
												value: '0',
											},
											{ label: 'In-person', value: '1' },
										]?.map((x: any, key: number) => (
											<Checkbox
												key={`${x.value}-${key}`}
												value={x.value}
												// checked={
												// 	values?.platform?.filter((x: any) => x?.value)
												// 		?.length
												// }
												disabled={x.value === '0'}
											>
												{x.label}
											</Checkbox>
										))}
									</Checkbox.Group>

									<Text mt="8px" mb="2rem">
										Select all that apply.
									</Text>
									<Flex justifyContent="space-between" mt="3rem" mb="1rem">
										<Text
											fontFamily="semibold"
											fontSize="16px"
											lineHeight="145.9%"
										>
											Location (Not shared with Coachees)
										</Text>
										{/* <Text color="primary.150">Optional</Text> */}
									</Flex>
									{values?.location?.city !== '' &&
									values?.location?.city !== undefined ? (
										<Flex
											border="1px solid #d9d9d9"
											padding="7px 11px"
											borderRadius="5px"
											alignItems={'center'}
											justifyContent={'space-between'}
											height="41px"
										>
											<Box>
												<Text fontSize="16px" lineHeight="145.9%">
													{`${
														values?.location?.city
															? `${values?.location?.city}`
															: ''
													}${
														values?.location?.state
															? `, ${values?.location?.state}`
															: ''
													}${
														values?.location?.country
															? `, ${values?.location?.country}`
															: ''
													}`}
												</Text>
											</Box>
											<span
												style={{
													position: 'absolute',
													right: '10px',
													padding: '10px',
													cursor: 'pointer',
												}}
												onClick={() => {
													setFieldValue('location', {
														city: '',
														state: '',
														country: '',
													});
												}}
											>
												X
											</span>
										</Flex>
									) : (
										<GooglePlaceSearch
											value={values?.location || undefined}
											returnCallBack={(value: any) => {
												if (typeof value === 'object') {
													setFieldValue('location', value);
												} else {
													setFieldValue('location', { city: value });
												}
											}}
										/>
									)}
								</>
							)}

							<Box mt="2rem">
								<FormSelect
									name="timezone"
									label="Timezone"
									options={offsetTmz}
									mb="2.4rem"
									showSearch={true}
									allowClear={true}
								/>
							</Box>
						</Box>
					</Grid>
					<Box p="2rem">
						<Button
							type="button"
							variant="primary"
							fontFamily="semibold"
							fontSize="16px"
							py="8px"
							disabled={isSubmitting}
							onClick={() => {
								validateForm().then((res: any) => {
									setSubmitting(true);
									if (!_.isEmpty(res)) {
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
							Save profile and continue
						</Button>
					</Box>
				</Form>
			)}
		</Formik>

		<Modal
			open={showInsuranceModal}
			onCancel={() => {
				setShowInsuranceModal(false);
				setPendingSubmitData(null);
			}}
			footer={null}
			width={550}
		>
			<Box p={'12px'}>
				<Text fontSize={'18px'} fontFamily="semibold" mb="1.5rem">
					Insurance is required for matching
				</Text>
				<Text fontSize={'16px'} mb="2rem">
				You will not be eligible for matching if you don’t have insurance.  You can still save your profile now and update your insurance details later.
				</Text>
				<Flex justifyContent="flex-end">
					<Button
						variant="secondary"
						onClick={() => {
							setShowInsuranceModal(false);
							setPendingSubmitData(null);
						}}
						mr="1rem"
					>
						Add Insurance
					</Button>
					<Button
						variant="primary"
						onClick={() => {
							setShowInsuranceModal(false);
							if (pendingSubmitData) {
								onSubmitHandler(pendingSubmitData);
								setPendingSubmitData(null);
							}
						}}
					>
						Save
					</Button>
				</Flex>
			</Box>
		</Modal>
		</>
	);
};

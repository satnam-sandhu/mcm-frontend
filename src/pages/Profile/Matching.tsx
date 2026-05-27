import { FC, useEffect, useState } from 'react';
import * as yup from 'yup';
import { Checkbox, Tooltip } from 'antd';
import { Form, Formik, FormikHelpers } from 'formik';

import { Box, Button, Flex, Grid, Text, Icon } from 'atoms';
import { FormSelect } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { UserType } from 'typings/enums/users';

import { SupervisionOptions, MentoringOptions, MentoringCoachingOptions } from 'settings/constants';

const generalValidationRules = {
	// firstName: yup
	// 	.string()
	// 	.required(UserString.firstName.required)
	// 	.matches(FIRSTNAME_REGEX, UserString.firstName.invalid),
	// lastName: yup
	// 	.string()
	// 	.required(UserString.lastName.required)
	// 	.matches(LASTNAME_REGEX, UserString.lastName.invalid),
	// phoneNo: yup.string().trim().matches(phoneNo_REGEX, UserString.phoneNo.invalid),
};

const roleSpecific = {
	coach: {
		capacity: yup.string().required('Capacity is required'),
		supervision: yup.string().required('Supervision is required'),
		//mentoring: yup.string().required('Mentoring is required'),
		//mentorshipInterested: yup.string().required('Mentor coaching is required').nullable(),
	},
	// client: {},
};

type formValuesType = {
	capacity: any;
	supervision: any;
	mentoring: any;
	matchingInterested: any;
	mentorshipInterested: any;
};

export type ProfileFormProps = {
	userType?: string | UserType;
	initialValues?: any;
	onSubmit?: (
		values?: formValuesType,
		formikHelpers?: FormikHelpers<formValuesType>
	) => void | Promise<void>;
	languages: any;
	defualtValue: any;
	mb?: string;
	showOptional?: boolean;
};

const HorizontalLabel = ({ label, tooltipText, showOptional, mb = 0 }: any) => {
	return (
		<Flex mb={'1rem'} wordBreak="break-word" alignItems={'center'}>
			<Text mr="6px" fontSize="16px" color="primary.50" wordBreak="break-word">
				{label}
			</Text>
			{tooltipText && (
				<Tooltip title={tooltipText}>
					<Icon name="info" width="1.6rem" />
				</Tooltip>
			)}
			{showOptional && <Text ml="auto">Optional</Text>}
		</Flex>
	);
};

export const Matching: FC<ProfileFormProps> = ({
	initialValues: iV,
	languages,
	userType,
	defualtValue,
	onSubmit,
}) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	let MaxCountOptions: any = [];

	for (let k = 1; k <= 4; k++) {
		MaxCountOptions.push({
			value: `${k}`,
			label: `${k}`,
		});
	}

	const [initialValue, setValues] = useState({
		capacity: '1',
		supervision: undefined,
		mentoring: undefined,
		matchingInterested: undefined,
		mentorshipInterested: undefined,
		//languages: eng ? [eng?._id] : [],
	});

	useEffect(() => {
		if (defualtValue) {
			setValues({
				...defualtValue,
				mentorshipInterested:
					defualtValue?.mentorshipInterested === null
						? null
						: defualtValue?.mentorshipInterested
						? '1'
						: '0',
				matchingInterested:
					userType === 'coachee' ? true : defualtValue?.matchingInterested ? true : false,
				capacity: defualtValue?.capacity !== 0 ? defualtValue?.capacity?.toString() : '1',
				supervision: defualtValue?.supervision?.toString() || '2',
				mentoring: defualtValue?.mentoring?.toString(),
				languages:
					defualtValue?.languages?.map((x: any) => x?._id) || [languages?.[0]?._id] || [],
			});
		}
	}, [defualtValue]);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues: any, actions) => {
				let newData = {
					...formValues,
					mentorshipInterested: formValues?.mentorshipInterested === '1',
				};

				if (userType === 'coachee') {
					delete newData?.capacity;
					delete newData?.supervision;
					delete newData?.mentoring;
					newData = {
						...newData,
						matchingInterested: true,
					};
				}

				if (userType === 'coach') {
					newData = {
						...newData,
						capacity: parseInt(newData?.capacity),
						//supervision: parseInt(newData?.supervision),
						mentoring: parseInt(newData?.mentoring),
						hoursCoached: parseInt(newData?.hoursCoached),
					};
				}

				onSubmitHandler({
					...newData,
				});
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape({
				languages: yup
					.array()
					.required('Languages is required')
					.min(1, 'Minimum one is required'),
				...generalValidationRules,
				...roleSpecific[userType === 'coachee' ? 'coachee' : 'coach'],
			})}
		>
			{({ values, setFieldValue, isSubmitting }) => (
				<Form>
					<Grid gridAutoFlow="column" p="2rem" minHeight="200px">
						<Box>
							<Text color="primary.50" fontFamily="semibold" fontSize="16px" mb="8px">
								Matching preferences
							</Text>
							<Text fontSize="16px" color="primary.150">
								We can help you match with other users on My Coaching Place
								depending on your requirements.
							</Text>
							<Box pr={{ xs: '0', sm: '4rem' }} mt="1rem">
								{/* <Box mt="2rem">
								<HorizontalLabel label={'Coaching'} />
								<FormSelect
									labelHide={true}
									name="connectionRequest"
									label="Coaching"
									placeholder="Select an option"
									options={CoachingOptions}
									showSearch={true}
								/>
							</Box> */}
								{userType === 'coach' && (
									<>
										<Box mb="2.5rem">
											<HorizontalLabel
												label={'Max capacity'}
												tooltipText={`How many coachees you are available to work with at any one time`}
											/>

											<FormSelect
												labelHide={true}
												name="capacity"
												label="Capacity"
												placeholder="Select an option"
												options={MaxCountOptions}
												defaultValue={'1'}
											/>
										</Box>

										<Flex mb="1.3rem">
											<Checkbox
												value={values?.matchingInterested}
												checked={values?.matchingInterested}
												onChange={() => {
													setFieldValue(
														'matchingInterested',
														!values?.matchingInterested
													);
												}}
											/>{' '}
											<Text ml="1.2rem">
												Yes, I am available for matching
											</Text>
										</Flex>

										<Box height="1px" bg="grey.200" mb="2rem" />

										<Box
											justifyContent="space-between"
											alignItems="center"
											mb="2.4rem"
										>
											<HorizontalLabel
												label={'Supervision'}
												tooltipText={`Select an option if you are interested in working with a coach supervisor. You can also request supervision at any time via the dashboard
`}
											/>
											<FormSelect
												labelHide={true}
												name="supervision"
												label="Supervision"
												placeholder="Select an option"
												options={SupervisionOptions}
												showSearch={true}
												value={values?.supervision}
											/>
											<Text color="grey.50">
												You can request supervision from the Dashboard if
												you would like to start sooner.
											</Text>
										</Box>

										<Box height="1px" bg="grey.200" mb="2rem" />

										<Box
											justifyContent="space-between"
											alignItems="center"
											mb="2.4rem"
										>
											<HorizontalLabel
												label={'Mentoring'}
												tooltipText={`Select an option if you are interested in being mentored or in acting as a mentor for others`}
												showOptional={true}
											/>
											<FormSelect
												labelHide={true}
												name="mentoring"
												label="Mentoring"
												placeholder="Select an option"
												options={MentoringOptions}
												showSearch={true}
											/>
											<Text color="grey.50">
												Mentoring is not available yet. You can let us know
												your preference for the future.
											</Text>
										</Box>

										<Box height="1px" bg="grey.200" mb="2rem" />

										<Box
											justifyContent="space-between"
											alignItems="center"
											mb="2.4rem"
										>
											<HorizontalLabel
												label={'Mentor coaching'}
												tooltipText={`Select an option if you are interested in working with a mentor coach`}
												showOptional={true}
											/>
											<FormSelect
												labelHide={true}
												name="mentorshipInterested"
												label="Mentor coaching"
												placeholder="Select an option"
												options={MentoringCoachingOptions}
												showSearch={true}
											/>
											<Text color="grey.50">
												Mentor coaching is not available yet. You can let us
												know your preference for the future.
											</Text>
										</Box>

										<Box height="1px" bg="grey.200" mb="2rem" />
									</>
								)}

								<FormSelect
									label="Practice languages"
									name="languages"
									mode="multiple"
									sortRequired={false}
									placeholder="Select languages"
									options={
										languages?.map((x: any, key: any) => ({
											label: x?.label,
											value: x?._id,
										})) || []
									}
								/>

								<Text>
									We’ll only match you with users who share the same languages.
								</Text>
							</Box>
						</Box>
					</Grid>
					<Box p="2rem">
						<Button
							variant="primary"
							fontFamily="semibold"
							fontSize="16px"
							py="8px"
							disabled={isSubmitting}
						>
							Save profile and continue
						</Button>
					</Box>
					{/* <PageFooter>
						<Button
							variant="primary"
							fontFamily="semibold"
							fontSize="16px"
							py="8px"
							disabled={isSubmitting}
						>
							Save profile and continue
						</Button>
					</PageFooter> */}
				</Form>
			)}
		</Formik>
	);
};

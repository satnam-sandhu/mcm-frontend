import { Form, Formik } from 'formik';
import { FC, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as yup from 'yup';

import { Modal } from 'antd';
import { Button, Flex, Grid, Text } from 'atoms';
import { FormInput, FormSelect, PageFooter } from 'molecules';
//import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import _ from 'lodash';
import { ALPHANUMERIC_SPACE } from 'settings/constants';
import { capitalizeFirstLetter } from 'helpers/common';
import Strings from 'strings';
const { User: UserStrings } = Strings;

import useConnections from 'pages/Connections/context/connections';
import useReports from 'pages/Reports/context/reports';

import useAuth from 'pages/Auth/context/Authentication';

const validationSchema = yup.object().shape({
	firstName: yup
		.string()
		.required('First Name is required')
		.min(2, 'First Name should accept a minimum 2 to 20 characters length')
		.max(20, 'First Name should accept a minimum 2 to 20 characters length')
		.matches(/^[a-zA-Z ]*$/, 'Letters only allowed'),
	lastName: yup
		.string()
		.required('Last Name is required')
		.min(2, 'Last Name should accept a minimum 2 to 20 characters length')
		.max(20, 'Last Name should accept a minimum 2 to 20 characters length')
		.matches(/^[a-zA-Z\s\-]*$/, 'Only letters, space, and hyphen are allowed'),
	alias: yup
		.string()
		.required('Alias Name is required')
		.min(2, 'Alias should accept a minimum 2 characters length')
		.max(5, 'Alias should accept a maximum 5 characters length')
		.matches(/^[a-zA-Z]+$/, 'Letters only allowed'),
	email: yup
		.string()
		.trim()
		.email(UserStrings.email.invalid)
		.required(UserStrings.email.required),
	role: yup
		.string()
		.min(1, 'Role should accept a minimum 1 to 50 characters length')
		.max(50, 'Role should accept a minimum 1 to 50 characters length')
		.matches(ALPHANUMERIC_SPACE, {
			message: 'Alphanumeric characters only allowed',
		}),
	anonymousOrganization: yup
		.string()
		.min(1, 'Organisation name should accept a minimum 1 to 25 characters length')
		.max(25, 'Organisation name should accept a minimum 1 to 25 characters length'),
	sessionType: yup.string().trim().required('Session Type required.'),
	coachingType: yup.string().trim().required('Coaching Type required.'),
});

interface SchoolFormProps {
	defaultValue: any;
	onSubmit?: (values: any, error?: any) => void | Promise<void>;
}

export const CoacheeInviteForm: FC<SchoolFormProps> = ({
	onSubmit,
	defaultValue = null,
}: SchoolFormProps) => {
	const navigate = useNavigate();
	const {
		state: { user, subscriptionCredits },
		actions: { getSubscriptionCredits },
	} = useAuth();
	const {
		state: { reportDropdownOptions },
		actions: { fetchDropdownOptions },
	} = useReports();

	const {
		//state: { currentTask },
		actions: { sendInvite },
	} = useConnections();

	const [initialValue, setInitialValue]: any = useState({
		firstName: undefined,
		lastName: undefined,
		alias: undefined,
		email: undefined,
		anonymousOrganization: undefined,
		//clientInitials: undefined,
		role: undefined,
		sessionType: undefined,
		coachingType: undefined,
	});

	const [showCreditModal, setCreditModal] = useState(false);

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	useEffect(() => {
		fetchDropdownOptions({
			types: ['coachingType', 'reportSessionType'],
		});
	}, []);

	useEffect(() => {
		getSubscriptionCredits(user?._id);
	}, []);

	//const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	const [creditLimitError, setCreditLimitError] = useState<any>(false);
	const { coachingType, reportSessionType } = reportDropdownOptions;

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				sendInvite(
					{ ...values, coach: user?._id, createdBy: user?._id },
					(data: any, error: any) => {
						setCreditModal(false);
						if (data) navigate('/coach/connections?statuses=all&page=1');
						else if (error?.includes('No enough credits to')) {
							setCreditLimitError(true);
						}
					}
				);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={validationSchema}
		>
			{({ values, setFieldValue, validateForm, submitForm, setSubmitting, isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="0 32px 32px"
					>
						<FormInput
							label="First name"
							name="firstName"
							placeholder="First Name"
							autoComplete="off"
							onChange={(e: any) => {
								setFieldValue('firstName', capitalizeFirstLetter(e?.target?.value));
							}}
						/>

						<FormInput
							label="Last name"
							name="lastName"
							placeholder="Last Name"
							autoComplete="off"
							onChange={(e: any) => {
								setFieldValue('lastName', capitalizeFirstLetter(e?.target?.value));
								if (values?.firstName && e?.target?.value) {
									setFieldValue(
										'alias',
										capitalizeFirstLetter(
											`${values?.firstName?.charAt(0)}${
												e?.target?.value?.length >= 1
													? e?.target?.value?.substring(0, 1)
													: ''
											}`
										)
									);
								}
							}}
						/>

						<FormInput label="Alias" name="alias" placeholder="Alias" />

						<FormInput
							label="Email address"
							placeholder={UserStrings.email.placeholder}
							name="email"
						/>

						<FormInput
							label="Organisation name"
							name="anonymousOrganization"
							placeholder="Enter organisation name"
							showOptional
						/>

						<FormInput
							label="Role"
							name="clientRole"
							placeholder="Enter Role"
							showOptional
						/>

						<FormSelect
							name="coachingType"
							label="Coaching type"
							placeholder="Select a coaching type"
							options={coachingType?.map((x: any) => ({
								label: x?.coachingType,
								value: x?._id,
								toolTipText: x?.description,
							}))}
						/>

						<FormSelect
							name="sessionType"
							label="Session type"
							placeholder="Select a session type"
							options={reportSessionType
								?.filter((y) => !y.isSupervisionType)
								.map((x: any) => ({
									label: x?.sessionType,
									value: x?._id,
								}))}
						/>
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
							{/* You'll need some more session credits in your account to invite a new
							coachee. Click below to see session credits options */}
							You’ll need some more session credits in your account to invite a new
							coachee. Click below to see session credit options.
						</Text>

						<Flex alignItems="center" mt="16px">
							<Link to={'/coach/subscriptions'}>
								<Button className="sm" mr="5px">
									Add Session Credits
								</Button>
							</Link>
							<Button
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
								Great! You’re all set to onboard a new coachee. We'll automatically
								deduct 1 of your available credits, which also covers your first
								session.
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

					<PageFooter isForm={true} ml="-58px">
						{' '}
						<Button
							type="button"
							disabled={isSubmitting}
							onClick={() => {
								if (subscriptionCredits?.creditReport?.availableCredits === 0) {
									setCreditLimitError(true);
									setSubmitting(false);
								} else {
									validateForm().then((res: any) => {
										if (_.isEmpty(res)) {
											setCreditModal(true);
											setTimeout(() => {
												setSubmitting(false);
											}, 500);
										} else {
											submitForm();
										}
									});
								}
							}}
						>
							Send invite
						</Button>
						<Link to="/coach/connections">
							<Button variant="secondary">Cancel</Button>
						</Link>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

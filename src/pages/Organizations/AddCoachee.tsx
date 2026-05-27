import { FC, useEffect, useState } from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import * as yup from 'yup';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Flex, Modal, Text } from 'atoms';
import { FormInput, FormSelect } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { capitalizeFirstLetter } from 'helpers/common';
import Strings from 'strings';
const { User: UserStrings } = Strings;

const roleSpecific = {
	coachee: {
		email: yup
			.string()
			.trim()
			.email(UserStrings.email.invalid)
			.required(UserStrings.email.required),
		firstName: yup
			.string()
			.required('First name is required')
			.min(2, 'First Name should accept a minimum 2 to 20 characters length')
			.max(20, 'First Name should accept a minimum 2 to 20 characters length')
			.matches(/^[a-zA-Z ]*$/, 'Letters only allowed'),
		lastName: yup
			.string()
			.required('Last name is required')
			.min(2, 'Last Name should accept a minimum 2 to 20 characters length')
			.max(20, 'Last Name should accept a minimum 2 to 20 characters length')
			.matches(/^[a-zA-Z\s\-]*$/, 'Only letters, space, and hyphen are allowed'),
	},
	coach: {
		coachId: yup.string().required('Coach is required'),
	},
};

type AddCoacheeType = {
	email?: string;
	firstName?: string;
	lastName?: string;
	coachId?: string;
	coacheeId?: string;
	addUserType?: string;
	params?: any;
	isConnectionCreated?: boolean;
};

export type AddCoacheeProps = {
	show: boolean;
	onSubmit?: (
		values?: AddCoacheeType,
		formikHelpers?: FormikHelpers<AddCoacheeType>
	) => void | Promise<void>;
	onClose?: () => void;
	usersList: any;
	addUserType: string;
	params: any;
	defaultValue?: any;
};

export const AddCoachee: FC<AddCoacheeProps> = ({
	onSubmit,
	show,
	onClose,
	usersList,
	addUserType,
	params,
	defaultValue,
}) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue, setInitialValue] = useState({
		coachId: undefined,
		coacheeId: undefined,
		email: undefined,
		firstName: undefined,
		lastName: undefined,
	});

	useEffect(() => {
		setInitialValue({ ...initialValue, ...defaultValue });
	}, [defaultValue]);

	return (
		<Modal isOpen={show} onClose={onClose}>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues, actions) => {
					onSubmitHandler({
						...formValues,
						addUserType: addUserType || 'coachee',
						isConnectionCreated: true,
						params,
					});
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}}
				enableReinitialize
				validationSchema={yup.object().shape({
					...roleSpecific[addUserType === 'coachee' ? 'coachee' : 'coach'],
				})}
			>
				{({ values, errors, setFieldValue, isSubmitting }) => (
					<Form>
						<Box p="10px" minWidth={{ xs: '100%', md: '500px' }}>
							{/* Actual Form */}
							<Box m="20px">
								<Text
									fontSize="h4"
									fontFamily={'Archivo-Bold'}
									marginBottom="3rem"
									textTransform="capitalize"
								>
									{defaultValue?.coachId ? 'Update' : 'Add'} {addUserType}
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

								{addUserType === 'coachee' ? (
									// <FormSelect
									// 	name="coacheeId"
									// 	placeholder="Select User"
									// 	labelHide={true}
									// 	options={usersList?.map((x: any) => ({
									// 		label: `${x?.firstName || 'N/A'} ${
									// 			x?.lastName || 'N/A'
									// 		}`,
									// 		value: x?._id,
									// 	}))}
									// 	allowClear
									// 	onClear={() => {
									// 		setFieldValue('email', '');
									// 		setFieldValue('firstName', '');
									// 		setFieldValue('lastName', '');
									// 	}}
									// 	showSearch={true}
									// 	onChangeCustom={(val) => {
									// 		let userObj = usersList?.find(
									// 			(x: any) => x?._id === val
									// 		);

									// 		if (userObj) {
									// 			setFieldValue('email', userObj?.email || '');
									// 			setFieldValue(
									// 				'firstName',
									// 				userObj?.firstName || ''
									// 			);
									// 			setFieldValue('lastName', userObj?.lastName || '');
									// 		}
									// 	}}
									// />
									<></>
								) : (
									<>
										<Box mb="15rem">
											<FormSelect
												name="coachId"
												placeholder="Select User"
												labelHide={true}
												listHeight={128}
												placement="bottomRight"
												options={usersList?.map((x: any) => ({
													label: `${x?.firstName || 'N/A'} ${
														x?.lastName || 'N/A'
													}`,
													value: x?._id,
												}))}
												allowClear
												onClear={() => {
													setFieldValue('coachId', undefined);
												}}
												showSearch={true}
												onChangeCustom={(val) => {
													let userObj = usersList?.find(
														(x: any) => x?._id === val
													);

													if (userObj) {
														setFieldValue('coach', userObj || '');
													}
												}}
											/>
										</Box>
									</>
								)}

								{addUserType === 'coachee' && (
									<>
										<FormInput
											label="Email Address"
											name="email"
											placeholder="Email Address"
											disabled={values?.coachId}
										/>

										<FormInput
											label="First Name"
											name="firstName"
											placeholder="First Name"
											disabled={values?.coachId}
											onChange={(e: any) => {
												setFieldValue(
													'firstName',
													capitalizeFirstLetter(e?.target?.value)
												);
											}}
										/>

										<FormInput
											label="Last Name"
											name="lastName"
											placeholder="Last Name"
											disabled={values?.coachId}
											onChange={(e: any) => {
												setFieldValue(
													'lastName',
													capitalizeFirstLetter(e?.target?.value)
												);
											}}
										/>
									</>
								)}

								<Flex mt="2rem" mb="3rem">
									<Button
										type="submit"
										textDecoration="capitalize"
										disabled={isSubmitting}
									>
										{defaultValue?.coachId ? 'Update' : 'Add'} {addUserType}
									</Button>
									<Button ml="1rem" variant="secondary" onClick={onClose}>
										Cancel
									</Button>
								</Flex>
							</Box>
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik, FieldArray } from 'formik';

import { Box, Button, Flex, Grid, Icon, Text, Checkbox } from 'atoms';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

import { FormInput, FormSelect, PageHeader, PageFooter, FormPhoneNumber } from 'molecules';

import { EnumToArrayNames, ORGANIZATION_TYPES } from 'typings/enums/users';

import Strings from 'strings';
const { User: UserStrings } = Strings;

const validationSchema = {
	name: yup
		.string()
		.required('Enter a Client Name.')
		.max(50, 'Client name should accept up to 50 characters'),
	type: yup.string().required('Enter a Client Type.'),
	contacts: yup
		.array()
		.of(
			yup.object().shape({
				firstName: yup
					.string()
					.required('First Name is required')
					.max(30, 'First Name should accept up to 30 characters')
					.matches(/^[a-zA-Z ]*$/, 'Letters only allowed'),
				lastName: yup
					.string()
					.required('Last Name is required')
					.max(30, 'Last name should accept up to 30 characters')
					.matches(/^[a-zA-Z\s\-]*$/, 'Only letters, space, and hyphen are allowed'),
				email: yup.string().required('Email Required').email('Enter valid email'),
				//phoneNo: yup.string().required('Phone Number Required'),
				// password: yup
				// 	.string()
				// 	.required('Password Required')
				// 	.min(1, 'Minimum one character'),
				role: yup.string().required('Role Required'),
			})
		)
		.required('Must have contact')
		.min(1, 'Minimum of 1 contact'),
};

interface SessionFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	onClose?: () => void;
}

export const OrganizationForm: React.FC<SessionFormProps> = ({
	onSubmit,
	onClose = () => {},
	defaultValue = null,
}: SessionFormProps) => {
	let options = EnumToArrayNames(ORGANIZATION_TYPES);

	const [initialValue, setInitialValue]: any = React.useState({
		name: '',
		type: undefined,
		contacts: [
			{
				firstName: '',
				lastName: '',
				email: '',
				countryCode: '',
				phone: '',
				isPrimary: true,
				role: 'admin',
			},
		],
	});

	React.useEffect(() => {
		if (defaultValue?._id) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				type: defaultValue?.type?.toString(),
				contacts:
					defaultValue?.contacts?.length > 0
						? defaultValue?.contacts?.map((x: any) => ({
								...x,
								phone: `${x?.countryCode}${x?.phone}`,
						  }))
						: [
								{
									firstName: '',
									lastName: '',
									email: '',
									countryCode: '',
									phone: '',
									isPrimary: true,
									role: '',
								},
						  ],
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			// onSubmit={(formValues)=> {
			// 	onSubmitHandler(formValues);
			// }
			onSubmit={(formValues: any, actions) => {
				if (formValues?.contacts?.length === 1) {
					formValues.contacts[0].isPrimary = true;

					formValues.contacts = formValues.contacts?.map((x: any) => ({
						...x,
						phone: x?.countryCode ? x?.phone?.replace(x?.countryCode, '') : '',
					}));
				}
				onSubmitHandler({ ...formValues, type: Number(formValues.type) });
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ values, setFieldValue, isSubmitting }) => (
				<Form>
					<Box background="white.0" mb="3rem" width={{ xs: '100%', md: '65%' }}>
						<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
							<FormSelect
								name="type"
								label="Client Type"
								placeholder="Select option"
								options={options}
							/>
							<FormInput label="Client Name" name="name" placeholder="Client Name" />
						</Grid>
					</Box>
					<PageHeader title={'Contact'} pl="10px"></PageHeader>

					<Box background="white.0" mb="6rem" width={'65%'}>
						<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
							<FieldArray
								name="contacts"
								render={(arrayHelpers: any) => (
									<Box>
										{values?.contacts?.map((x: any, index: number) => {
											return (
												<Box key={`contacts${index}`}>
													<Text fontSize="12px" lineHeight="165%">
														{x?.name}
													</Text>

													{index > 0 && (
														<Box
															height="1px"
															my="2rem"
															bg="grey.100"
														></Box>
													)}

													<FormInput
														label="First Name"
														name={`contacts.${index}.firstName`}
													/>

													<FormInput
														label="Last Name"
														name={`contacts.${index}.lastName`}
													/>

													<FormInput
														label="Email Address"
														placeholder={UserStrings.email.placeholder}
														name={`contacts.${index}.email`}
														mb="1rem"
													/>

													<FormPhoneNumber
														label="Phone number"
														name={`contacts.${index}.phone`}
														setCountryCode={(value: any) => {
															setFieldValue(
																`contacts.${index}.countryCode`,
																value
															);
														}}
														onChangeCustom={(e: any) => {
															setFieldValue(
																`contacts.${index}.phone`,
																e
															);
														}}
														showOptional
													/>

													<FormInput
														label="Role"
														name={`contacts.${index}.role`}
													/>

													{values?.contacts?.length >= 1 && (
														<Box>
															<Checkbox
																checked={
																	values?.contacts?.[index]
																		?.isPrimary
																}
																activeColor="secondary.50"
																onChange={(checked: boolean) => {
																	setFieldValue(
																		'contacts',
																		values?.contacts?.map(
																			(
																				x: any,
																				key: number
																			) => {
																				if (x?.isPrimary) {
																					return {
																						...x,
																						isPrimary:
																							false,
																					};
																				} else {
																					return {
																						...x,
																						isPrimary:
																							key ===
																							index,
																					};
																				}
																			}
																		)
																	);
																}}
															>
																<Text fontFamily="regular">
																	Primary
																</Text>
															</Checkbox>
														</Box>
													)}

													{/* <FormSelect
															label="Role"
															name={`contacts.${index}.role`}
															options={[
																{ label: 'Admin', value: 'admin' },
																{
																	label: 'Manager',
																	value: 'manager',
																},
															]}
														/> */}

													{/* {submitCount > 0 &&
														errors?.ratings?.[key]?.rating && (
															<Error
																position="relative"
																text={
																	errors?.ratings?.[key]?.rating
																}
															/>
														)} */}

													<Flex mt="1rem">
														{values.contacts.length === index + 1 && (
															<Button
																mt="1rem"
																type="button"
																variant="secondary"
																px="30px"
																width="fit-content"
																onClick={() =>
																	arrayHelpers.insert(index + 1, {
																		firstName: '',
																		lastName: '',
																		email: '',
																		countryCode: '1',
																		phone: '',
																		isPrimary: false,
																		role: '',
																	})
																} // insert an empty string at a position
															>
																<Flex>
																	<Icon
																		name="plus"
																		width="1.3rem"
																		mr="1.3rem"
																		fill="#0F172A"
																	/>{' '}
																	Add Additional Contact
																</Flex>{' '}
															</Button>
														)}

														{values.contacts.length !== 1 && (
															<Button
																mt="1rem"
																type="button"
																variant="secondary"
																px="30px"
																width="fit-content"
																ml="1rem"
																onClick={() => {
																	arrayHelpers.remove(index);
																}}
															>
																<Flex>
																	<Icon
																		name="deleteIcon"
																		width="1.3rem"
																		mr="1.3rem"
																		fill="#0F172A"
																	/>{' '}
																	Remove Contact
																</Flex>{' '}
															</Button>
														)}
													</Flex>
												</Box>
											);
										})}
									</Box>
								)}
							></FieldArray>
						</Grid>
					</Box>

					<PageFooter isForm={true}>
						<Button type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add Organisations'}
						</Button>
						<Link to="/admin/organizations">
							<Button variant="secondary" px="30px">
								Cancel
							</Button>
						</Link>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

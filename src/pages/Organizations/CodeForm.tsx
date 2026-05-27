import { message } from 'antd';
import { Form, Formik } from 'formik';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import * as yup from 'yup';

import { AntdUploadArea, Box, Button, Flex, Grid, Icon, Image, Text } from 'atoms';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { handleRegularUpload } from 'hooks/useUploader';
import { isEmpty } from 'lodash';
import { FormInput, FormSelect, PageFooter, PageHeader } from 'molecules';
import { asyncForEach, randomString } from 'utils/helpers';
import { CodeSection } from './CodeSection';
//import { sessionPackages } from 'settings/constants';

import useUsers from 'pages/Users/context/users';
import useOrganizations from './context/organizations';

const { v4: uuidv4 } = require('uuid');

const validationSchema = {
	name: yup
		.string()
		.required('Group name is required')
		.min(3, 'Should accept minimum 3 to maximum 25 characters ')
		.max(25, 'Should accept minimum 3 to maximum 25 characters '),
	sessionPackage: yup.string().required('Package Type is required'),
	packageCost: yup.object().shape({
		currency: yup.string().required('Currency is required'),
		price: yup
			.string()
			.required('Session package cost is required')
			.matches(
				/^(?!\$.*\$$)\$?\s*(?:\d{1,4}|\d{0,4}\.\d{1,2})\s*\$?$/,
				'Should accept minimum 0.1 maximum 9999.99 characters'
			),
	}),
	meta: yup.object().shape({
		numberOfCodes: yup
			.string()
			.required('Number of Codes is Required')
			.min(1, 'Should accept minimum 1 to maximum 10000 characters ')
			.max(10000, 'Should accept minimum 1 to maximum 10000 characters ')
			.matches(/^[1-9]\d*$/, 'Should allowed positive numbers'),
	}),
	coachesPool: yup.string().notRequired(),
	//sessionPackageCurrency: yup.number().required('Enter a valid number.'),
};

interface SessionFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	onClose?: () => void;
	//codes?: any;
}

export const CodeForm: React.FC<SessionFormProps> = ({
	onSubmit,
	onClose = () => {},
	defaultValue = null,
}: //codes,
SessionFormProps) => {
	let params = useParams();
	let location = useLocation();

	const codeSection: any = useRef(null);
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		meta: {
			numberOfCodes: undefined,
		},
		//coachesPool: '',
		sessionPackage: undefined,
		packageCost: {
			currency: undefined,
			price: undefined,
		},
		// sessionPackageCurrency: 'USD',
		// sessionPackageCost: '',
		//status: 'active',
	});
	const [imageIndex, setImageIndex] = useState(0);
	const [updatedTime, setUpdatedTime] = useState(new Date().getTime());

	const [editCoachDetails, setEditCoachDetails] = useState<any>(null);

	const [queryParams, setQueryParams] = useState<any>({});

	useEffect(() => {
		if (params) setQueryParams(params);
	}, [params]);

	const {
		state: { list: usersList, poolList },
		actions: { fetchUsers, getPools },
	} = useUsers();

	const {
		state: { contacts, sessionPackages, codes },
		actions: {
			codeSendEmail,
			previewAttachement,
			createGroup,
			updateGroupCode,
			createGroupCodes,
			getGroup,
			getOrganizationGroupCodes,
			getSessionPackages,
			getCodeDetails,
		},
	} = useOrganizations();

	useEffect(() => {
		fetchUsers({ all: true });
		getPools({ all: true });
	}, []);

	// useEffect(() => {
	// 	if (codes) {
	// 		setCodeListData(codes?.codes || []);
	// 	}
	// }, [codes]);

	// useEffect(() => {
	// 	if (params) {
	// 		setCodeListData([]);
	// 	}
	// }, [params]);

	useEffect(() => {
		if (location?.hash)
			setTimeout(() => {
				codeSection?.current?.scrollIntoView();
				window.history.replaceState('', document.title, window.location.pathname);
			}, 2000);
	}, []);

	useEffect(() => {
		getSessionPackages();
	}, []);

	const [codeListData]: any = useState([]);

	const [attachments, setAttachments]: any = useState([]);

	React.useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				sessionPackage: defaultValue?.sessionPackage?._id || defaultValue?.sessionPackage,
			});
		}
	}, [defaultValue]);

	React.useEffect(() => {
		if (defaultValue) {
			setAttachments(defaultValue?.coachAttachments || []);
		}
	}, [defaultValue?.coachAttachments]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	const handleAttachmentsUpload = async (files: any) => {
		const newAttachments: any = [];
		await asyncForEach(files, async (file, index) => {
			message.loading(`Uploading ${index + 1} of ${files.length} files.`, 30);
			try {
				const response: any = await handleRegularUpload(file, {
					fileName: randomString(10),
					relativePath: `users/${'userId'}/resources/`,
					maxSize: 30,
				});
				newAttachments.push({
					...response,
				});
				message.destroy();
			} catch (e: any) {
				message.error(e);
			}
		});
		setAttachments([...attachments, ...newAttachments]);
	};

	let images = attachments?.filter((x: any) => x?.type === 1);

	//let documents = attachments?.filter((x: any) => x?.type === 2);
	//let youtubeUrls = attachments?.filter((x: any) => x?.type === 3);

	// const handleAttachmentsUpload = async (files: any) => {
	// 	const newAttachments: any = [];
	// 	await asyncForEach(files, async (file, index) => {
	// 		message.loading(`Uploading ${index + 1} of ${files.length} files.`, 2.5);
	// 		try {
	// 			const response: any = await handleRegularUpload(file, {
	// 				fileName: randomString(10),
	// 				//relativePath: `users/${userId}/resources/`,
	// 				maxSize: 10,
	// 			});
	// 			newAttachments.push({
	// 				...response,
	// 				profileImage: ASSET_ENDPOINT + response.key + `?ts=${Date.now()}`,
	// 			});
	// 			message.destroy();
	// 		} catch (e: any) {
	// 			message.error(e);
	// 		}
	// 	});
	// 	setAttachments([...attachments, ...newAttachments]);
	// };

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues, actions) => {
				let newData = {
					...formValues,
					coachAttachments: attachments,
					numberOfCodes: parseInt(formValues?.numberOfCodes),
				};

				if (!newData?.coachPool) {
					newData['coachPool'] = null;
				}

				if (queryParams?.groupId) {
					delete newData.meta;
				}

				onSubmitHandler(newData);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ values, setFieldValue, validateForm, setSubmitting, isSubmitting, submitForm }) => (
				<Form>
					<Box background="white.0" width={{ xs: '100%', md: '65%' }} mb="4.6rem">
						<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
							{' '}
							<FormInput
								label="Group name"
								name="name"
								placeholder="Group Name"
								autoComplete="off"
							/>
							<FormInput
								label="Number of codes"
								name="meta.numberOfCodes"
								type="number"
								placeholder="Number of codes"
								disabled={queryParams?.groupId}
							/>
							<FormSelect
								name="sessionPackage"
								label="Session package"
								placeholder="Session package"
								options={
									sessionPackages?.map((x: any, key: any) => ({
										label: x?.label,
										value: x?._id,
									})) || []
								}
								disabled={queryParams?.groupId}
							/>{' '}
							<FormSelect
								name="coachPool"
								label="Pool of Coaches"
								placeholder="Pool of Coaches"
								showOptional={true}
								options={poolList?.pools?.map((pool: any) => {
									return {
										label: pool.name,
										value: pool._id,
										key: pool._id,
									};
								})}
								allowClear={true}
								onClear={() => {
									setFieldValue('coachPool', '');
								}}
							/>{' '}
							<Flex style={{ gap: '1rem' }} alignItems={'flex-start'}>
								<FormSelect
									name="packageCost.currency"
									label="Currency"
									placeholder="Select Currency"
									defaultValue={'Pound'}
									options={[
										{
											label: 'Dollars',
											value: 'USD',
										},
										{
											label: 'Euros',
											value: 'Euro',
										},
										{
											label: 'Pound',
											value: 'Pound',
										},
									]}
								></FormSelect>
								<FormInput
									label="Cost of each session package"
									name="packageCost.price"
									placeholder="Cost of each session package"
								/>
							</Flex>
							<Flex justifyContent="space-between">
								<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
									Attachments for coach
								</Text>
								<Text color="primary.150">Optional</Text>
							</Flex>
							<Box mb="2rem">
								<AntdUploadArea
									relativePath="documents/"
									accept=".pdf"
									key="profile"
									isMultiple
									label="profile-upload"
									title="+ Add attachment"
									onFileSelect={(files) => {
										handleAttachmentsUpload(files);
									}}
									callback={(res) => {
										let newList = [{ ...res, type: 2 }, ...attachments];

										setAttachments(newList);
									}}
								/>
							</Box>
							<Box>
								{images?.length > 0 && (
									<Box
										width="100%"
										border="1px dashed #1582A4"
										borderRadius={5}
										minHeight="350px"
										maxHeight="350px"
										mt="2rem"
										p="13px"
									>
										<Flex>
											<Box width="70%">
												{images[imageIndex]?.type === 1 ? (
													<Image
														src={
															images[imageIndex] &&
															images[imageIndex].url
														}
														alt="upload image"
														height="300px"
														width="100%"
														objectfit="cover"
														m="auto"
														borderRadius="5px"
														overflow="hidden"
													/>
												) : (
													<Image
														src={
															images[imageIndex] &&
															images[imageIndex].url
														}
														alt="upload image"
														height="300px"
														width="100%"
														objectfit="cover"
														m="auto"
														borderRadius="5px"
														overflow="hidden"
													/>
												)}
											</Box>
											<Box width="30%" px="1.5rem">
												<Box
													position={'absolute'}
													top="-5px"
													right="-5px"
													cursor="pointer"
													onClick={() => {
														imageIndex > 0
															? setImageIndex(imageIndex - 1)
															: setImageIndex(0);
													}}
													display={imageIndex > 0 ? 'block' : 'none'}
												>
													<Icon
														name="headedArrow"
														type="up"
														width="1.2rem"
													/>
												</Box>
												<Box
													cursor="pointer"
													position={'absolute'}
													bottom="0"
													right="-5px"
													display={
														imageIndex < images.length - 1
															? 'block'
															: 'none'
													}
													onClick={() => {
														imageIndex < images.length - 1
															? setImageIndex(imageIndex + 1)
															: setImageIndex(images.length - 1);
													}}
												>
													{' '}
													<Icon
														name="headedArrow"
														type="down"
														width="1.2rem"
													/>
												</Box>
												{images?.map((x: any) => {
													return (
														<Box marginBottom={'8px'}>
															<Image
																src={x && x.url}
																alt="upload image"
																height="75px"
																width="100%"
																objectfit="cover"
																m="auto"
																borderRadius="5px"
																overflow="hidden"
															/>
														</Box>
													);
												})}
											</Box>
										</Flex>
										<Flex mt="0.7rem" justifyContent={'space-between'}>
											<Box width="80%">
												{images?.map((x: any) => x?.name)?.join(', ')}{' '}
											</Box>
											<Flex>
												<Text
													paddingX="5px"
													fontSize="14px"
													fontFamily="regular"
												>
													+ {images.length - 1}
												</Text>
												<Text
													color="secondary.50"
													fontFamily="semibold"
													cursor="pointer"
													onClick={() => {
														//let removeUrl = attachments?.filter((y:any)=> y?.url)
													}}
												>
													Delete
												</Text>
											</Flex>
										</Flex>
									</Box>
								)}

								{attachments?.length > 0 && (
									<Box width="100%" borderRadius={5} mt="2rem">
										{attachments?.map((x: any, index: number) => {
											return x?.type === 3 ? (
												<Flex
													key={index}
													justifyContent="space-between"
													alignItems={'center'}
													border="1px solid #9CA3AF"
													borderRadius="5px"
													p="9px 13px"
													mb="1rem"
												>
													<Box width="70%">
														<a
															href={x?.url}
															target="_blank"
															rel="noreferrer"
														>
															{x?.name || x?.url}
														</a>
													</Box>
													<Flex>
														<Box
															ml="1rem"
															color="secondary.50"
															fontFamily="semibold"
															cursor="pointer"
															onClick={() => {
																let removeUrl = attachments?.filter(
																	(y: any) => y?.url !== x?.url
																);

																setAttachments(removeUrl);
															}}
														>
															Remove
														</Box>
													</Flex>
												</Flex>
											) : (
												''
											);
										})}
									</Box>
								)}
							</Box>
							<Box>
								{' '}
								{attachments?.length > 0 && (
									<Box width="100%" borderRadius={5} mt="2rem">
										{attachments?.map((x: any, index: number) => {
											return x?.type === 2 ? (
												<Flex
													key={index}
													justifyContent="space-between"
													alignItems={'center'}
													border="1px solid #9CA3AF"
													borderRadius="5px"
													p="9px 13px"
													mb="1rem"
												>
													<Box width="70%">
														<a
															href={x?.url}
															target="_blank"
															rel="noreferrer"
															style={{ color: '#374151' }}
														>
															{x?.name || x?.url}
														</a>
													</Box>
													<Flex>
														<Box
															ml="1rem"
															color="secondary.50"
															fontFamily="semibold"
															cursor="pointer"
															onClick={() => {
																let removeUrl = attachments?.filter(
																	(y: any) => y?.url !== x?.url
																);

																setAttachments(removeUrl);
															}}
														>
															Remove
														</Box>
													</Flex>
												</Flex>
											) : (
												''
											);
										})}
									</Box>
								)}
							</Box>
							{values?.meta?.numberOfCodes && codes?.codes?.length === 0 && (
								<PageHeader title="Codes" pl="10px" mb="1rem">
									<Box display="flex">
										<Button
											variant="secondary"
											className="sm"
											mr="1.6rem"
											type="button"
											onClick={(e) => {
												e.preventDefault();
												validateForm().then((res) => {
													let newvalues = {
														...values,
													};

													if (isEmpty(res)) {
														//onSubmitHandler(newvalues);
														submitForm();
														setTimeout(() => {
															setSubmitting(false);
														}, 500);
													} else {
														submitForm();
													}
												});
											}}
										>
											Generate Codes
										</Button>
									</Box>
								</PageHeader>
							)}
						</Grid>
					</Box>

					{codes?.codes?.length > 0 && <CodeSection />}

					<PageFooter isForm={true}>
						{' '}
						<Button type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add Organisation Group'}
						</Button>
						{!params?.groupId && (
							<Button
								variant="secondary"
								//onClick={() => onClose()}
							>
								Previous
							</Button>
						)}
						<Link
							to={`/admin/organizations/view/${params?.id}?previousPage=/admin/organizations&previousText=Organisations`}
						>
							<Button
								variant="secondary"
								//onClick={() => onClose()}
							>
								Cancel
							</Button>
						</Link>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

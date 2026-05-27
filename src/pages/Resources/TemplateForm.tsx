import { message } from 'antd';
import { Form, Formik } from 'formik';
import _ from 'lodash';
import { FC, useEffect, useState } from 'react';
import * as yup from 'yup';

import { getYoutubeVideoId } from 'helpers/common';

import { AntdUploadArea, Box, Button, Flex, Grid, Icon, Image, Text, QuillEditor } from 'atoms';
import { CancelButton } from 'organisms/CancelButton';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { handleRegularUpload } from 'hooks/useUploader';
import { AskConfirmation, FormInput, FormSelect, PageFooter, TextEditor } from 'molecules';
import { ImageGallery } from 'organisms/ImageGallery';

import { ASSET_ENDPOINT } from 'settings/constants';
import { RESOURCE_STATUS, RESOURCE_TYPES } from 'typings/enums/users';
import { asyncForEach, randomString } from 'utils/helpers';

const validationSchema = {
	template: yup.object().shape({
		title: yup
			.string()
			.trim()
			.required('Title is required')
			.min(1, 'Minimum 1 is required')
			.max(250, 'Maximum 250 characters allowed'),
		// .matches(
		// 	/^[a-zA-Z0-9]+\s?[a-zA-Z0-9]+$/,
		// 	'Title should allowed alphanumeric characters with single space'
		// ),
		description: yup
			.string()
			.trim()
			.min(1, 'Minimum 1 is required')
			.max(1024, 'Maximum 1024 characters allowed'),
	}),
};

interface TemplateFormProps {
	schoolsList?: any;
	userType?: string;
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	user: any;
}

export const TemplateForm: FC<TemplateFormProps> = ({
	schoolsList,
	userType,
	onSubmit,
	defaultValue = null,
	user,
}: TemplateFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		template: {
			title: undefined,
			description: '',
		},
		description: '',
		date: '',
		schools: undefined,
	});

	const [askConfirmation, setAskConfirmation] = useState<boolean>(false);
	const [isPublish, setIsPublish] = useState<boolean>(false);
	const [attachments, setAttachments]: any = useState([]);
	const [imageIndex, setImageIndex] = useState(0);

	const handleAttachmentsUpload = async (files: any) => {
		const newAttachments: any = [];
		await asyncForEach(files, async (file, index) => {
			message.loading(`Uploading ${index + 1} of ${files.length} files.`, 30);
			try {
				const response: any = await handleRegularUpload(file, {
					fileName: randomString(10),
					relativePath: `users/${user?._id}/resources/`,
					maxSize: 30,
				});
				newAttachments.push({
					...response,
					profileImage: ASSET_ENDPOINT + response.key + `?ts=${Date.now()}`,
				});
				message.destroy();
			} catch (e: any) {
				message.error(e);
			}
		});
		setAttachments([...attachments, ...newAttachments]);
	};

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				schools: defaultValue?.schools?.map((x: any) => x?._id || x) || [],
			});
			setAttachments(defaultValue?.template?.attachments || []);
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	let images = attachments?.filter((x: any) => x?.type === 1);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				if (values?.schools?.length === 0) {
					delete values.schools;
				}

				onSubmitHandler({
					...values,
					type: RESOURCE_TYPES.TEMPLATE,
					status: isPublish ? RESOURCE_STATUS.PUBLISHED : RESOURCE_STATUS.DRAFT,
					//status: 'active',
					source: values?.source,
					template: {
						...values?.template,
						attachments,
					},
				});
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({
				values,
				setFieldValue,
				validateForm,
				setSubmitting,
				submitForm,
				errors,
				isSubmitting,
			}) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p={defaultValue?._id ? '32px' : '0 32px 32px'}
					>
						<FormInput label="Title" name="template.title" placeholder="Title" />

						{/* <FormInput
							type="textarea"
							label="Description"
							name="template.description"
							placeholder="Add a description"
							showOptional={true}
							onChange={({ target: { value } }: any) => {
								setFieldValue('template.description', value);
							}}
						/> */}
						<Flex justifyContent="space-between">
							<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
								Description
							</Text>
						</Flex>
						<QuillEditor
							id="qe2"
							initialContent={
								defaultValue?._id && defaultValue?.template?.description
									? defaultValue?.template?.description
									: ''
							}
							placeholder="Add a description..."
							isExternalAttachment={false}
							allowImageUpload={true}
							onContentChange={(value) => {
								setFieldValue('template.description', value);
							}}
						/>

						<Flex justifyContent="space-between" mb="1rem">
							<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
								Shared Content
							</Text>
							<Text color="primary.150">Optional</Text>
						</Flex>

						{/* <TextEditor
							initialContent={
								defaultValue?._id && defaultValue?.template?.content
									? defaultValue?.template?.content
									: ''
							}
							heightInPx="150px"
							onContentChange={(value) => {
								setFieldValue('template.content', value);
							}}
						/> */}
						<QuillEditor
							id="qe1"
							initialContent={
								defaultValue?._id && defaultValue?.template?.content
									? defaultValue?.template?.content
									: ''
							}
							placeholder="Write something..."
							isExternalAttachment={false}
							allowImageUpload={true}
							onContentChange={(value) => {
								setFieldValue('template.content', value);
							}}
						/>
						<Flex justifyContent="space-between" mt="2rem">
							<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
								Attachments (Image)
							</Text>
							<Text color="primary.150">Optional</Text>
						</Flex>
						<Box height="134px" mt="10px" mb="2.4rem">
							<AntdUploadArea
								key="document-image"
								isMultiple
								label="profile-upload"
								title="+ Add attachment"
								onFileSelect={(files) => {
									message.loading('Uploading');
									handleAttachmentsUpload(files);
								}}
								callback={(res) => {
									setAttachments([{ ...res }, ...attachments]);
								}}
								showUrlField={true}
								relativePath={`users/${user?._id}/resources/`}
							/>
						</Box>

						<>
							{images?.length > 0 && (
								<ImageGallery
									images={images}
									deleteImage={(data: any) => {
										setAttachments((prevAttachments: any) =>
											prevAttachments?.filter?.(
												(x: any) => x?.url !== data?.url
											)
										);
									}}
									enableDelete={true}
								/>
							)}
							{/* {images.length > 0 && (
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
														images[imageIndex] && images[imageIndex].url
													}
													alt="upload image"
													height="300px"
													width="100%"
													objectfit="contain"
													m="auto"
													borderRadius="5px"
													overflow="hidden"
												/>
											) : (
												<Image
													src={
														images[imageIndex] && images[imageIndex].url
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
												<Icon name="headedArrow" type="up" width="1.2rem" />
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
													images = images.filter(
														(image: any, idx: number) =>
															idx != imageIndex
													);
													if (images.length > 1) {
														setImageIndex(imageIndex - 1);
													} else {
														setImageIndex(0);
													}
													let withoutImages = attachments?.filter(
														(x: any) => x?.type !== 1
													);

													setAttachments([...withoutImages, ...images]);
													// let removeUrl = attachments?.filter((y:any)=> y?.url)
												}}
											>
												Delete
											</Text>
										</Flex>
									</Flex>
								</Box>
							)} */}
							{attachments.length > 0 && (
								<Box width="100%" borderRadius={5} mt="2rem">
									{attachments?.map((x: any, index: number) => {
										return x?.type === 3 ? (
											<Flex
												key={index}
												justifyContent="space-between"
												flexDirection={{ xs: 'column', md: 'row' }}
												alignItems={'center'}
												border="1px solid #9CA3AF"
												borderRadius="5px"
												p="9px 13px"
											>
												<Box width={{ xs: '100%', md: '65%' }}>
													<a
														href={x?.url}
														target="_blank"
														rel="noreferrer"
													>
														<img
															width="100%"
															src={getYoutubeVideoId(x?.url)}
															alt="Youtube"
														/>
													</a>
													<Box my="1.5rem">
														<a
															href={x?.url}
															target="_blank"
															rel="noreferrer"
														>
															{x?.name || x?.url}
														</a>
													</Box>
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
							<Flex justifyContent="space-between" mt="3rem">
								<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
									Attachments (Documents)
								</Text>
								<Text color="primary.150">Optional</Text>
							</Flex>
							<Box height="134px" mt="10px" mb="2.4rem">
								<AntdUploadArea
									key="document-pdf"
									accept=".pdf,.doc,.docx"
									isMultiple
									label="profile-upload"
									title="+ Add attachment"
									onFileSelect={(files) => {
										handleAttachmentsUpload(files);
									}}
									callback={(res) => {
										setAttachments([{ ...res, type: 2 }, ...attachments]);
									}}
									relativePath={`users/${user?._id}/resources/`}
								/>
							</Box>
							{attachments.length > 0 && (
								<Box width="100%" borderRadius={5} mt="2rem">
									{attachments?.map((x: any, index: number) => {
										return x?.type === 2 ? (
											<Flex
												key={index}
												alignItems={'center'}
												border="1px solid #9CA3AF"
												borderRadius="5px"
												p="9px 13px"
												mb="1rem"
											>
												<Box width="7%">
													<Icon name="attachments" width="2rem" />
												</Box>
												<Box width="80%" px="1.5%">
													<a
														href={x?.url}
														target="_blank"
														rel="noreferrer"
														style={{ color: '#374151' }}
													>
														{x?.name || x?.url}
													</a>
												</Box>
												<Flex marginRight={'0'}>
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
						</>

						{userType === 'coach' ? (
							<>
								<Flex justifyContent="space-between" mt="3rem" mb="1rem">
									<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
										Coach hints
									</Text>
									<Text color="primary.150">Optional</Text>
								</Flex>

								{/* <TextEditor
									initialContent={
										defaultValue?._id &&
										defaultValue &&
										defaultValue?.template?.hints
											? defaultValue?.template?.hints
											: ''
									}
									heightInPx="150px"
									onContentChange={(value) => {
										setFieldValue('template.hints', value);
									}}
								/> */}
								<QuillEditor
									id="qe3"
									initialContent={
										defaultValue?._id &&
										defaultValue &&
										defaultValue?.template?.hints
											? defaultValue?.template?.hints
											: ''
									}
									placeholder="Write something..."
									isExternalAttachment={false}
									allowImageUpload={true}
									onContentChange={(value) => {
										setFieldValue('template.hints', value);
									}}
								/>
								<Text>
									This will be visible to you when using this resource during an
									online session.
								</Text>
							</>
						) : (
							<>
								<Flex justifyContent="space-between" mt="3rem" mb="1rem">
									<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
										Private guide for coach
									</Text>
									<Text color="primary.150">Optional</Text>
								</Flex>

								{/* <TextEditor
									initialContent={
										defaultValue?._id &&
										defaultValue &&
										defaultValue?.template?.privateGuide
											? defaultValue?.template?.privateGuide
											: ''
									}
									heightInPx="150px"
									onContentChange={(value) => {
										setFieldValue('template.privateGuide', value);
									}}
								/> */}
								<QuillEditor
									id="qe3"
									initialContent={
										defaultValue?._id &&
										defaultValue &&
										defaultValue?.template?.privateGuide
											? defaultValue?.template?.privateGuide
											: ''
									}
									placeholder="Write something..."
									isExternalAttachment={false}
									allowImageUpload={true}
									onContentChange={(value) => {
										setFieldValue('template.privateGuide', value);
									}}
								/>
								<Text>Key points to remember</Text>
							</>
						)}

						<FormSelect
							mode={'multiple'}
							name="schools"
							label="Training Provider"
							mt="3rem"
							options={
								schoolsList?.map((x: any, key: any) => ({
									label: x?.name,
									value: x?._id,
								})) || []
							}
							showSearch={true}
							showOptional
						/>

						<FormInput
							type="textarea"
							label="Source"
							name="source"
							placeholder=""
							showOptional={true}
							onChange={({ target: { value } }: any) => {
								setFieldValue('source', value);
							}}
						/>

						<Text>Add a source that you’d like to credit for this resource</Text>
					</Grid>

					<PageFooter isForm={true}>
						{(!defaultValue?._id || defaultValue?.status === 'draft') && (
							<Button
								type="button"
								onClick={(e) => {
									e.preventDefault();
									validateForm().then((res) => {
										let newvalues = {
											...values,
											schools: values?.schools,
											type: RESOURCE_TYPES.TEMPLATE,
											status: RESOURCE_STATUS.DRAFT,
											template: {
												...values?.template,
												attachments,
											},
										};

										if (_.isEmpty(res)) {
											onSubmitHandler(newvalues);
											setTimeout(() => {
												setSubmitting(false);
											}, 500);
										} else {
										}
									});
								}}
								disabled={isSubmitting}
							>
								Save as draft
							</Button>
						)}
						<Button
							type="button"
							onClick={(e) => {
								e.preventDefault();
								validateForm().then((res) => {
									setIsPublish(true);
									if (_.isEmpty(res)) {
										if (defaultValue?.status === 'active') {
											submitForm();
										} else setAskConfirmation(true);
									} else {
										submitForm();
									}
								});
							}}
							disabled={isSubmitting}
						>
							Publish
						</Button>
						<CancelButton url={`/${userType}/resources`} />
						{/* <Link to={`/${userType}/resources`}>
							<Button variant="secondary">Cancel</Button>
						</Link> */}

						<AskConfirmation
							title="Confirmation"
							message={`Are you sure you want to publish?`}
							visible={askConfirmation}
							onClose={() => {
								setAskConfirmation(false);
							}}
							onConfirm={() => {
								setAskConfirmation(false);
								validateForm().then((res) => {
									let newvalues = {
										...values,
										schools: values?.schools,
										type: RESOURCE_TYPES.TEMPLATE,
										status: RESOURCE_STATUS.DRAFT,
										template: {
											...values?.template,
											attachments,
										},
									};

									if (_.isEmpty(res)) {
										onSubmitHandler(newvalues);
										setTimeout(() => {
											setSubmitting(false);
										}, 500);
									} else {
									}
								});
							}}
							onOk={() => {
								setAskConfirmation(false);
								submitForm();
							}}
							onConfirmText="No"
							onOkText="Yes"
							showDeleteIcon={false}
						/>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

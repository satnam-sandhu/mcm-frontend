import { FC, useState, useEffect } from 'react';
import { Form, Formik, FieldArray } from 'formik';

import { Box, Checkbox, Text, Flex, Grid, Icon, Image, Button, TextEllipsis } from 'atoms';
import { FormInput, TextEditor, PageFooter, AskConfirmation } from 'molecules';
import { TASK_TYPES, TASK_STATUS, RESOURCE_TYPES, ATTACHMENT_TYPES } from 'typings/enums/users';
import { returnEditorVisible, returnTaskStatus } from 'utils/helpers';
import parse from 'html-react-parser';

import { getYoutubeVideoId } from 'helpers/common';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

interface ResourceInformationProps {
	defaultValue: any;
	userType?: any;
	updateMainContent?: any;
	updateQuestions?: any;
	onSubmit?: (values: any) => void | Promise<void>;
	userId: string;
}

export const ResourceInformation: FC<ResourceInformationProps> = ({
	defaultValue = null,
	userType,
	onSubmit,
	updateMainContent,
	updateQuestions,
	userId,
}: ResourceInformationProps) => {
	const [initialValue, setInitialValue]: any = useState({});

	const truncate = (input: string, length: number) => {
		if (input?.length > length) {
			return input.substring(0, length) + '';
		}
		return input;
	};

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [imageIndex, setImageIndex] = useState(0);

	const [askShareConfirmation, setAskShareConfirmation] = useState(false);
	const [editor, setEditorContent]: any = useState(null);
	const [editorInitContent, setEditorInitContent]: any = useState(null);

	useEffect(() => {
		if (defaultValue) {
			// Template
			setEditorContent(defaultValue?.editor ? defaultValue?.editor : '');
			let initEditorData = '';
			if (userType === 'coach' && defaultValue.status === 2) {
				initEditorData =
					defaultValue?.template?.coachEditor || defaultValue?.template?.editor;
			} else if (userType === 'coachee' && defaultValue.status === 2) {
				initEditorData = defaultValue?.template?.coacheeEditor;
			} else {
				/**
				 * 1 = created
				 *  * 4 = shared
				 * 3 = mark as completed
				 * if status is 2 or 3 that is shared with coach like,
				 */
				initEditorData = defaultValue?.template?.editor;
			}
			setEditorInitContent(initEditorData || '');

			// Survey
			setEditorContent(defaultValue?.editor ? defaultValue?.editor : '');
			let initEditorQuestionsData = '';
			if (userType === 'coach' && defaultValue.status === 2) {
				initEditorQuestionsData =
					defaultValue?.template?.coach || defaultValue?.template?.editor;
			} else if (userType === 'coachee' && defaultValue.status === 2) {
				initEditorQuestionsData = defaultValue?.template?.coacheeEditor;
			} else {
				/**
				 * 1 = created
				 *  * 4 = shared
				 * 3 = mark as completed
				 * if status is 2 or 3 that is shared with coach like,
				 */
				initEditorData = defaultValue?.template?.editor;
			}
			setEditorInitContent(initEditorData || '');

			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	let images = defaultValue?.resource?.template?.attachments?.filter((x: any) => x?.type === 1);

	return (
		<Box mb="3rem" wordBreak="break-word">
			<Box
				background="white.0"
				borderRadius="0.5rem"
				boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				p="32px"
				fontSize={'h5'}
			>
				<Text fontSize={'h4'} fontFamily="Archivo-Bold" mb="1.5rem">
					Resource information
				</Text>

				{defaultValue?.resource?.template?.description && (
					<>
						<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
							About this resource
						</Text>

						{defaultValue?.resource?.template?.description && (
							<Box mb="2.4rem">
								<div
									className="vieweditorcontent"
									dangerouslySetInnerHTML={{
										__html: defaultValue?.resource?.template?.description,
									}}
								></div>
							</Box>
						)}

						{/* <Text mb="2.4rem" as="pre">
							{defaultValue?.resource?.template?.description}
						</Text> */}
					</>
				)}
			</Box>

			{defaultValue &&
				(defaultValue?.meta?.coacheeNotes || defaultValue?.template?.meta?.coacheeNotes) &&
				defaultValue?.type !== TASK_TYPES.CONTRACT && (
					<Box
						background="white.0"
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						wordBreak="break-word"
						my="4rem"
					>
						<Box
							background="white.0"
							borderRadius="0.5rem"
							boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
							p="32px"
							fontSize={'h5'}
						>
							<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
								Notes to coachee
							</Text>

							<TextEllipsis
								text={
									defaultValue?.meta?.coacheeNotes ||
									defaultValue?.template?.meta?.coacheeNotes
								}
								linesToShow={3}
								buttonText="Show"
							></TextEllipsis>
						</Box>
					</Box>
				)}

			{defaultValue?.resource?.type === RESOURCE_TYPES.TEMPLATE && (
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					wordBreak="break-word"
					my="4rem"
					p="32px"
				>
					{returnEditorVisible(userType, defaultValue, userId) ? (
						<TextEditor
							initialContent={
								editorInitContent ||
								defaultValue?.template?.content ||
								defaultValue?.resource?.template?.content ||
								''
							}
							heightInPx="150px"
							onContentChange={(value) => {
								updateMainContent(value);
							}}
						/>
					) : (
						<Box>{editorInitContent ? parse(editorInitContent) : ''}</Box>
					)}
				</Box>
			)}

			{defaultValue?.resource?.template?.attachments?.length > 0 && (
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					p="32px"
					fontSize={'h5'}
					mt="3.2rem"
				>
					<Text fontSize={'h4'} fontFamily="Archivo-Bold" mb="1.5rem">
						Attachments
					</Text>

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
									{images[imageIndex]?.type === ATTACHMENT_TYPES.IMAGE ? (
										<Image
											src={images[imageIndex] && images[imageIndex].url}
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
											src={images[imageIndex] && images[imageIndex].url}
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
										display={imageIndex < images.length - 1 ? 'block' : 'none'}
										onClick={() => {
											imageIndex < images.length - 1
												? setImageIndex(imageIndex + 1)
												: setImageIndex(images.length - 1);
										}}
									>
										{' '}
										<Icon name="headedArrow" type="down" width="1.2rem" />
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
									{truncate(
										images?.map((x: any) => x?.name || x?.url)?.join(', '),
										50
									)}
								</Box>
							</Flex>
						</Box>
					)}

					{defaultValue?.resource?.template?.attachments?.length > 0 && (
						<Box width="100%" borderRadius={5} mt="2rem">
							{defaultValue?.resource?.template?.attachments?.map(
								(x: any, index: number) => {
									return x?.type === ATTACHMENT_TYPES.DOCUMENT ? (
										<Flex
											key={index}
											justifyContent="space-between"
											alignItems={'center'}
											border="1px solid #9CA3AF"
											borderRadius="5px"
											p="9px 13px"
											mb="1.6rem"
											flexWrap={{ xs: 'wrap', sm: 'unset' }}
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
													{x?.url}
												</a>
											</Box>

											<Box
												minWidth={'90px'}
												color="secondary.50"
												fontFamily="semibold"
												cursor="pointer"
												mt={{ xs: '1rem', sm: 'unset' }}
												onClick={() => {
													const link = document.createElement('a');
													link.href = x?.url;
													link.target = '_blank';
													document.body.appendChild(link);
													link.click();
													document.body.removeChild(link);
												}}
											>
												Download
											</Box>
										</Flex>
									) : x.type === ATTACHMENT_TYPES.YOUTUBE_URL ? (
										<Box
											key={index}
											border="1px solid #9CA3AF"
											borderRadius="5px"
											p="9px 13px"
											mb="1.6rem"
										>
											<Flex
												key={index}
												justifyContent="center"
												alignItems={'center'}
											>
												<Box width={{ xs: '100%', md: '65%' }}>
													<a
														href={x?.url}
														target="_blank"
														rel="noreferrer"
													>
														<img
															src={getYoutubeVideoId(x?.url)}
															alt="Youtube"
															width="100%"
														/>
													</a>
												</Box>
											</Flex>
											<Box mt="1.6rem" fontWeight="600" fontSize="14px">
												<a href={x?.url} target="_blank" rel="noreferrer">
													{x?.url}
												</a>
											</Box>
										</Box>
									) : (
										''
									);
								}
							)}
						</Box>
					)}
				</Box>
			)}

			{/* Survey Task Start */}
			{defaultValue?.type === TASK_TYPES.SURVEY && (
				<Box background="white.0" mt="3.2rem">
					<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
						<Formik
							initialValues={{
								...initialValue,
								questions:
									defaultValue?.status === TASK_STATUS.COMPLETED ||
									defaultValue?.status === TASK_STATUS.SHARED
										? defaultValue?.template?.questions
										: userType === 'coach'
										? defaultValue?.template?.coachQuestions ||
										  defaultValue?.resource?.template?.questions
										: defaultValue?.template?.coacheeQuestions ||
										  defaultValue?.resource?.template?.questions,
								isCompleted: false,
							}}
							onSubmit={(values) => {}}
							enableReinitialize
						>
							{({ values, setFieldValue }) => (
								<Form>
									<FieldArray
										name={values?.questions}
										render={(arrayHelpers: any) => (
											<Box>
												{values?.questions?.map((x: any, index: number) => {
													return (
														<>
															<Box key={`sd${index}`}>
																<FormInput
																	label={x?.name}
																	defaultValue={x?.value || ''}
																	type="textarea"
																	name={`questions.${index}.value`}
																	onChange={({
																		target: { value },
																	}: any) => {
																		setFieldValue(
																			`questions.${index}.value`,
																			value
																		);
																		updateQuestions(
																			values?.questions
																		);
																	}}
																	disabled={
																		defaultValue?.status ===
																			TASK_STATUS.IN_PROGRESS &&
																		userType === 'coach'
																	}
																/>
															</Box>
														</>
													);
												})}
											</Box>
										)}
									></FieldArray>

									<PageFooter isForm={true} ml="-80px">
										<Button
											onClick={() => {
												onSubmitHandler({
													template: {
														...values?.resource?.template,
														questions: values?.questions,
													},
													questions: values?.questions,
													status: TASK_STATUS.COMPLETED,
												});
											}}
										>
											Save
										</Button>

										{!values?.isCompleted && (
											<Button
												onClick={() => {
													if (userType === 'coachee')
														setAskShareConfirmation(true);
													else {
														onSubmitHandler({
															...values,
															status: TASK_STATUS.SHARED,
														});
													}
												}}
											>
												Save & Share
											</Button>
										)}

										<Checkbox
											checked={values?.isCompleted}
											onChange={() =>
												setFieldValue('isCompleted', !values?.isCompleted)
											}
										>
											<Text fontSize="12px" fontFamily="regular">
												Mark as Completed
											</Text>
										</Checkbox>

										<AskConfirmation
											title={'Task'}
											message={
												<Text>
													Marking as complete will share the resource with
													your coach
												</Text>
											}
											visible={askShareConfirmation}
											onClose={() => {
												setAskShareConfirmation(false);
											}}
											onOk={() => {
												onSubmitHandler({
													...values,
													status: TASK_STATUS.SHARED,
												});
											}}
											onOkText={'Continue'}
											showDeleteIcon={false}
										/>
									</PageFooter>
								</Form>
							)}
						</Formik>
					</Grid>
				</Box>
			)}
			{/* Survey Task End */}
		</Box>
	);
};

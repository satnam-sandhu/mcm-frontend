import { FC, useState } from 'react';
import { Tabs, Input, message } from 'antd';
import { Form, Formik, FormikHelpers } from 'formik';
import { useNavigate } from 'react-router';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Checkbox, Flex, Modal, Text, Icon, AntdUploadArea } from 'atoms';
import { FormInput, TextEditor } from 'molecules';
import { base64 } from 'utils/helpers';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

type SendEmailFormType = {
	email?: string;
	firstName?: string;
	lastName?: string;
	userId?: string;
	codes?: any;
	params?: any;
	contacts?: any;
	coachees?: any;
};

export type SendEmailFormProps = {
	show: boolean;
	onSubmit?: (
		values?: SendEmailFormType,
		formikHelpers?: FormikHelpers<SendEmailFormType>
	) => void | Promise<void>;
	onClose?: () => void;
	usersList: any;
	contactsList: any;
	previewAttachement?: any;
	params?: any;
	composeMailSingleMode?: boolean;
};

export const SendEmail: FC<SendEmailFormProps> = ({
	onSubmit,
	show,
	onClose,
	contactsList,
	usersList,
	params,
	previewAttachement,
	composeMailSingleMode = false,
}) => {
	const navigate = useNavigate();
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue] = useState({
		userId: undefined,
		email: undefined,
		firstName: undefined,
		lastName: undefined,
		sendWelcomeKit: true,
		subject: 'Welcome to My Coaching Place',
	});

	const [currentTab, setCurrentTab] = useState('coachees');

	const [showMailSection, setMailSection] = useState(false);
	const [sendWelcomeKit, setsendWelcomeKit] = useState(true);

	const [selectedContacts, setSelectedContacts] = useState<any>(contactsList || []);
	const [selectedCoachees, setSelectedCoachees] = useState<any>(usersList || []);

	const [showAttachmentSection, setAttachmentSection] = useState<any>(false);
	const [customAttachments, setCustomAttachments] = useState<any>([]);

	const ContactList = () => {
		return (
			<Box maxHeight={'400px'} overflowY={'scroll'}>
				{contactsList?.map((x: any, key: number) => {
					return x?._id && x?.firstName ? (
						<Flex>
							<Checkbox
								onChange={() => {
									let checkExists = selectedContacts?.find(
										(y: any) => y?._id === x?._id
									);

									if (checkExists) {
										let newList: any = selectedContacts?.filter(
											(y: any) => y?._id !== x?._id
										);
										setSelectedContacts(newList);
									} else {
										let newList: any = [...selectedContacts, x];
										setSelectedContacts(newList);
									}
								}}
								checked={selectedContacts?.find((y: any) => y?._id === x?._id)}
							/>
							{x?.firstName || ''} {x?.lastName || ''}
							{/* {selectedContacts?.find((y: any) => y?._id === x?._id) && (
								<Box marginLeft={'auto'}>
									<Checkbox
										onChange={() => {
											let data = selectedContacts?.map((y: any) => {
												if (y?._id === x?._id) {
													return {
														...y,
														isCustomAttachment:
															!selectedContacts?.[key]
																?.isCustomAttachment,
													};
												}
											});

											setSelectedContacts(data);
										}}
										checked={selectedContacts?.[key]?.isCustomAttachment}
									/>
								</Box>
							)} */}
						</Flex>
					) : (
						''
					);
				})}
			</Box>
		);
	};
	const CocheesList = () => {
		return (
			<>
				<Box maxHeight={'400px'} overflowY={'scroll'}>
					{usersList?.map((x: any, key: number) => {
						return x?.firstName || x?.coachee?.firstName ? (
							<Flex>
								<Checkbox
									onChange={() => {
										let checkExists = selectedCoachees?.find(
											(y: any) =>
												y?.coachee?._id === x?.coachee?._id ||
												y?.coachee?.email === x?.coachee?.email
										);

										if (checkExists) {
											let newList: any = selectedCoachees?.filter(
												(y: any) => y?.coachee?._id !== x?.coachee?._id
											);
											setSelectedCoachees(newList);
										} else {
											let newList: any = [...selectedCoachees, x];
											setSelectedCoachees(newList);
										}
									}}
									checked={selectedCoachees?.find(
										(y: any) => y?.coachee?._id === x?.coachee?._id
									)}
								/>
								{x?.coachee?.firstName || x?.firstName || 'N/A'}{' '}
								{x?.coachee?.lastName || x?.lastName || ''}
								{/* {selectedCoachees?.find((y: any) => y?._id === x?._id) && (
									<Box marginLeft={'auto'}>
										<Checkbox
											onChange={() => {
												let data = selectedCoachees?.map((y: any) => {
													if (y?._id === x?._id) {
														return {
															...y,
															isCustomAttachment:
																!selectedCoachees?.[key]
																	?.isCustomAttachment,
														};
													}
												});

												setSelectedCoachees(data);
											}}
											checked={selectedCoachees?.[key]?.isCustomAttachment}
										/>
									</Box>
								)} */}
							</Flex>
						) : (
							''
						);
					})}
				</Box>
			</>
		);
	};

	let items = [
		{ label: 'Coachees', key: 'coachees', children: <CocheesList /> },
		{ label: 'Contacts', key: 'contacts', children: <ContactList /> },
	];

	// if (composeMailSingleMode) {
	// 	delete items[0];
	// }
	let defaultEditorVal = `Hi {{UserName}},

On behalf of the My Coaching Place team, a very warm welcome to your exciting coaching adventure!

A coaching package consisting of {{AxB}} minute sessions has been organised for you. This is an incredible opportunity for personal and professional growth and development.

To get started, open the attached welcome pack and find your unique code. Then, click the link, enter the code, and let the adventure begin

It usually takes 10-20 minutes to create your profile. You'll then be able to view a selection of coaches best matched to your specific background and coaching focus and send a connection request to your preferred coach.

{{ForMoreInfo}}

Get ready to unlock your potential and achieve your goals! We can't wait to see the amazing results you will accomplish through your coaching experience.

Happy Coaching!

The My Coaching Place Team`;

	// const coacheeRegisterUrl =
	// 	BASE_URL +
	// 	new URLSearchParams({
	// 		coacheeId: selectedCoachees?.[0]?._id,
	// 		organization: organizationId?.toString(),
	// 		organizationGroup: organizationVerticalCode?.organizationVertical.toString(),
	// 		organizationGroupCode: organizationVerticalCode?._id!.toString(),
	// 		email: coachee?.email,
	// 		firstName: coachee?.firstName,
	// 		lastName: coachee?.lastName,
	// 	});

	let coacheeRegisterUrl: any;

	if (selectedCoachees?.length) {
		let data = selectedCoachees?.[0];

		// coacheeRegisterUrl = `/admin/organizations/preview?data=${base64.encode(
		// 	JSON.stringify({
		// 		...data,
		// 		groupId: params?.groupId,
		// 	})
		// )}`;

		coacheeRegisterUrl = `/admin/organizations/preview?data=${JSON.stringify({
			...data,
			groupId: params?.groupId,
		})}`;
	}
	return (
		<Modal
			isOpen={show}
			onClose={onClose}
			minWidthPct={window?.screen?.width < 700 ? 90 : 50}
			maxWidthPct={window?.screen?.width < 700 ? 90 : 50}
		>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues, actions) => {
					// if (
					// 	(selectedContacts?.map((x: any) => x?.isCustomAttachment)?.length > 0 ||
					// 		selectedCoachees?.map((x: any) => x?.isCustomAttachment)?.length > 0) &&
					// 	customAttachments?.length === 0
					// ) {
					// 	toast.error('Upload custom attachement');
					// } else {

					let newVal: any = {
						...formValues,
						params,
						codes:
							selectedCoachees?.length > 0
								? selectedCoachees?.map((x: any) => ({
										...x,
										coachee: x?.coachee?._id,
								  }))
								: [],
						contacts: selectedContacts?.map((x: any) => x?.email),
						coachees:
							selectedCoachees?.length > 0
								? selectedCoachees?.map((x: any) => x?.coachee?._id)
								: [],
						sendWelcomeKit,
						customAttachment: customAttachments?.[0],
					};

					if (customAttachments?.length > 0) {
						newVal.template = customAttachments?.[0];
					}
					onSubmitHandler(newVal);
					//}
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}}
				enableReinitialize
			>
				{({ setFieldValue, isSubmitting }) => (
					<Form>
						<Box p="10px" minWidth={{ xs: '100%', md: '70%' }}>
							{/* Actual Form */}
							{!showMailSection ? (
								<Box m="20px">
									<Text
										fontSize="h4"
										fontFamily={'Archivo-Bold'}
										marginBottom="2rem"
									>
										Send Mail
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
									<Box minHeight={'200px'}>
										<Tabs
											activeKey={currentTab}
											defaultActiveKey="contacts"
											onTabClick={(tab) => {
												setCurrentTab(tab);
											}}
											items={items}
										/>
									</Box>

									<Flex mt="2rem" marginBottom="3rem">
										<Button
											type="button"
											onClick={() => {
												setMailSection(true);
												setFieldValue(
													'toList',
													selectedCoachees?.map(
														(x: any) => x?.coachee?._id
													)
												);
												setFieldValue(
													'ccList',
													selectedContacts?.map(
														(x: any) => x?.coachee?._id
													)
												);
											}}
											disabled={
												selectedCoachees?.filter(
													(x: any) => x?.coachee?._id
												)?.length === 0 && selectedContacts?.length === 0
											}
										>
											Send Email
										</Button>
										<Button ml="1rem" variant="secondary" onClick={onClose}>
											Cancel
										</Button>
									</Flex>
								</Box>
							) : (
								<Box m="20px">
									{selectedCoachees?.filter((x: any) => x?.coachee?._id)?.length >
										0 &&
										selectedCoachees?.length > 0 && (
											<>
												<Flex justifyContent="space-between">
													<Text
														fontFamily="semibold"
														fontSize="16px"
														lineHeight="145.9%"
													>
														To
													</Text>
												</Flex>
												<Flex my="1rem" style={{ gap: '8px' }}>
													{selectedCoachees?.map((x: any) => (
														<Box
															border="1px solid grey"
															padding="5px 10px"
															borderRadius="19px"
															fontSize={'12px'}
														>
															{x?.coachee?.firstName ||
																x?.firstName ||
																'N/A'}{' '}
															{x?.coachee?.lastName ||
																x?.lastName ||
																'N/A'}
														</Box>
													))}
												</Flex>
											</>
										)}

									{selectedContacts?.length > 0 && (
										<>
											<Flex justifyContent="space-between">
												<Text
													fontFamily="semibold"
													fontSize="16px"
													lineHeight="145.9%"
												>
													{selectedCoachees?.length === 0 ||
													selectedCoachees?.filter(
														(x: any) => x?.coachee?._id
													)?.length === 0
														? 'To'
														: 'CC'}
												</Text>
											</Flex>
											<Flex my="1rem" style={{ gap: '8px' }}>
												{selectedContacts?.map((x: any) => (
													<Box
														border="1px solid grey"
														padding="5px 10px"
														borderRadius="19px"
														fontSize={'12px'}
													>
														{x?.firstName} {x?.lastName}
													</Box>
												))}
											</Flex>
										</>
									)}

									<FormInput
										name="subject"
										label="Subject"
										defaultValue={'Welcome to My Coaching Place'}
									/>
									<Box width={'100%'}>
										<TextEditor
											initialContent={defaultEditorVal}
											//initialContent={`<div data-offset-key="5to33-0-0" class="public-DraftStyleDefault-block public-DraftStyleDefault-ltr">{firstName} {lastName}<span data-offset-key="5to33-0-0" style="font-weight: bold;"><span data-text="true">Lorem Ipsum</span></span><span data-offset-key="5to33-0-1"><span data-text="true"> </span></span><span data-offset-key="5to33-0-2" style="color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); font-size: 14px;"><span data-text="true">is simply dummy text of the printing and typesetting industry. </span></span><span data-offset-key="5to33-0-3" style="color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); font-size: 14px; font-weight: bold;"><span data-text="true">Lorem Ipsum </span></span><span data-offset-key="5to33-0-4" style="color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); font-size: 14px;"><span data-text="true">has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with </span></span><span data-offset-key="5to33-0-5" style="color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); font-size: 14px; text-decoration: underline;"><span data-text="true">desktop publishing software like Aldus</span></span><span data-offset-key="5to33-0-6" style="color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); font-size: 14px;"><span data-text="true"> PageMaker including versions of Lorem Ipsum.</span></span></div>`}
											heightInPx="150px"
											onContentChange={(value) => {
												setFieldValue('content', value);
											}}
										/>
									</Box>

									<Text
										cursor="pointer"
										onClick={() => {
											setAttachmentSection(!showAttachmentSection);
										}}
										my="1rem"
										fontFamily={'bold'}
									>
										{showAttachmentSection ? 'Hide' : 'Add'} Custom Attachment
									</Text>

									{showAttachmentSection && (
										<Box mt="1rem">
											<Text fontFamily={'bold'} mb="1rem">
												Custom Attachment
											</Text>
											{customAttachments?.length === 0 ? (
												<AntdUploadArea
													key="profile"
													label="profile-upload"
													title="+ Add attachment"
													onFileSelect={(files) => {}}
													callback={(response) => {
														message.loading('Uploading');
														setCustomAttachments([response]);
													}}
													className={'small-area'}
												/>
											) : (
												<Box width="100%" borderRadius={5} mt="2rem">
													{customAttachments?.map(
														(file: any, index: number) => {
															return (
																<Flex
																	key={index}
																	alignItems={'center'}
																	border="1px solid #9CA3AF"
																	borderRadius="5px"
																	p="9px 13px"
																	mb="1rem"
																>
																	<Box width="7%">
																		<Icon
																			name="attachments"
																			width="2rem"
																		/>
																	</Box>
																	<Box width="85%">
																		{file.name} - {file.type}
																	</Box>
																	<Flex marginRight={'0'}>
																		<Box
																			ml="1rem"
																			color="secondary.50"
																			fontFamily="semibold"
																			cursor="pointer"
																			onClick={() => {
																				setCustomAttachments(
																					[]
																				);
																			}}
																		>
																			Remove
																		</Box>
																	</Flex>
																</Flex>
															);
														}
													)}
												</Box>
											)}
										</Box>
									)}

									<Flex mt="1rem">
										<Checkbox
											onChange={() => {
												setsendWelcomeKit(!sendWelcomeKit);
											}}
											checked={sendWelcomeKit}
										/>{' '}
										<Text mr="1rem"> Default welcome pack required</Text>
									</Flex>

									<Box
										display={{ xs: 'block', sm: 'flex' }}
										marginTop="2rem"
										justifyContent={'space-between'}
									>
										<Box>
											<Button
												disabled={isSubmitting}
												width={{ xs: '100%', md: 'auto' }}
											>
												Send
											</Button>
											<Button
												mt={{ xs: '1rem', sm: 'unset' }}
												ml={{ xs: '0', sm: '1rem' }}
												variant="secondary"
												width={{ xs: '100%', md: 'auto' }}
												onClick={() => setMailSection(false)}
											>
												Previous
											</Button>
											<Button
												mt={{ xs: '1rem', sm: 'unset' }}
												width={{ xs: '100%', md: 'auto' }}
												ml={{ xs: '0', sm: '1rem' }}
												variant="secondary"
												onClick={onClose}
											>
												Cancel
											</Button>
										</Box>
										<Box mt={{ xs: '1rem', sm: 'unset' }}>
											{selectedCoachees?.length > 0 && (
												<a href={`${coacheeRegisterUrl}`} target="_blank">
													<Button
														ml={{ xs: '0', sm: '1rem' }}
														variant="secondary"
														type="button"
														width={{ xs: '100%', md: 'auto' }}
													>
														Preview Attachment
													</Button>
												</a>
											)}
										</Box>
									</Box>
								</Box>
							)}
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

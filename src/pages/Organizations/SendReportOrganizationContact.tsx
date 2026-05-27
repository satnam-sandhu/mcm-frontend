import { FC, useState } from 'react';
import { Tabs } from 'antd';
import { Form, Formik, FormikHelpers } from 'formik';
import { useNavigate } from 'react-router';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Checkbox, Flex, Modal, Text } from 'atoms';
import { FormInput, TextEditor } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

type SendEmailFormType = {
	email?: string;
	firstName?: string;
	lastName?: string;
	userId?: string;
	codes?: any;
	contacts?: any;
	coachees?: any;
};

export type SendReportOrganizationContactProps = {
	show: boolean;
	onSubmit?: (
		values?: SendEmailFormType,
		formikHelpers?: FormikHelpers<SendEmailFormType>
	) => void | Promise<void>;
	onClose?: () => void;
	contactsList: any;
	adminsList: any;
	params?: any;
	SendToAdmin?: any;
};

export const SendReportOrganizationContact: FC<SendReportOrganizationContactProps> = ({
	onSubmit,
	show,
	onClose,
	contactsList,
	adminsList,
	SendToAdmin,
}) => {
	const navigate = useNavigate();
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue] = useState({
		userId: undefined,
		email: undefined,
		firstName: undefined,
		lastName: undefined,
		subject: 'My Coaching Place Status Report',
	});

	const [currentTab, setCurrentTab] = useState('admins');

	const [showMailSection, setMailSection] = useState(false);

	const [selectedAdmins, setSelectedAdmins] = useState(adminsList || []);
	const [selectedContacts, setSelectedContacts] = useState(contactsList || []);

	const AdminList = () => {
		return (
			<Box maxHeight={'400px'} overflowY={'scroll'}>
				{adminsList?.map((x: any) => {
					return x?._id && x?.firstName ? (
						<Flex>
							<Checkbox
								onChange={() => {
									let checkExists = selectedAdmins?.find(
										(y: any) => y?._id === x?._id
									);

									if (checkExists) {
										let newList: any = selectedAdmins?.filter(
											(y: any) => y?._id !== x?._id
										);
										setSelectedAdmins(newList);
									} else {
										let newList: any = [...selectedAdmins, x];
										setSelectedAdmins(newList);
									}
								}}
								checked={selectedAdmins?.find((y: any) => y?._id === x?._id)}
							/>
							{x?.firstName || ''} {x?.lastName || ''}
						</Flex>
					) : (
						''
					);
				})}
			</Box>
		);
	};

	const ContactList = () => {
		return (
			<Box maxHeight={'400px'} overflowY={'scroll'}>
				{contactsList?.map((x: any) => {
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
						</Flex>
					) : (
						''
					);
				})}
			</Box>
		);
	};
	//

	const items = [
		{ label: 'Admins', key: 'admins', children: <AdminList /> },
		{ label: 'Contacts', key: 'contacts', children: <ContactList /> },
	];

	let defaultEditorVal = `Hi {{Contact_List}} ,

Hope this email finds you well.
Please find the attached status report for {{Company_Name}}. If you have any questions, please reach out directly to My Coaching place (should contain an admin email address).

Best Wishes,
My Coaching Place`;

	return (
		<Modal
			isOpen={show}
			onClose={onClose}
			minWidthPct={window?.screen?.width < 700 ? 90 : 50}
			maxWidthPct={50}
		>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues, actions) => {
					let newVal = {
						...formValues,
						contacts: selectedContacts?.map((x: any) => x?.email),
					};

					onSubmitHandler(newVal);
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
										{currentTab === 'admins' ? (
											<Button
												type="button"
												onClick={() => {
													//setMailSection(true);
													// setFieldValue(
													// 	'toList',
													// 	selectedContacts?.map(
													// 		(x: any) => x?.coachee?._id
													// 	)
													// );
													SendToAdmin({
														contacts: selectedAdmins?.map(
															(x: any) => x?.email
														),
														subject: 'Report admin',
														content: defaultEditorVal,
													});
												}}
												disabled={selectedAdmins?.length === 0}
											>
												Send to Admin Email
											</Button>
										) : (
											<Button
												type="button"
												onClick={() => {
													setMailSection(true);

													setFieldValue(
														'toList',
														selectedContacts?.map(
															(x: any) => x?.coachee?._id
														)
													);
												}}
												disabled={selectedContacts?.length === 0}
											>
												Send Email
											</Button>
										)}
										<Button ml="1rem" variant="secondary" onClick={onClose}>
											Cancel
										</Button>
									</Flex>
								</Box>
							) : (
								<Box m="20px">
									{selectedContacts?.length > 0 && (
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
									<TextEditor
										initialContent={defaultEditorVal}
										heightInPx="150px"
										onContentChange={(value) => {
											setFieldValue('content', value);
										}}
									/>

									<Flex marginTop="2rem" justifyContent={'space-between'}>
										<Box>
											<Button disabled={isSubmitting}>Send</Button>
											<Button
												ml="1rem"
												variant="secondary"
												onClick={() => setMailSection(false)}
											>
												Previous
											</Button>
											<Button ml="1rem" variant="secondary" onClick={onClose}>
												Cancel
											</Button>
										</Box>
									</Flex>
								</Box>
							)}
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

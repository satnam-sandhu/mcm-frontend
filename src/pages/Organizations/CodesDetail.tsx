import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Box, Grid, Text, Flex, Image, Button } from 'atoms';
import { PageHeader } from 'molecules';
import { ViewField } from 'molecules/ViewField';
import { CodeForm } from './CodeForm';
import { OrganizationForm } from './OrganizationForm';
import { toast as message } from 'react-toastify';
import { profilePlaceholder } from 'helpers/common';
import useUsers from 'pages/Users/context/users';
import { AddCoachee } from './AddCoachee';
import { ChangeSessionPackage } from './ChangeSessionPackage';
import { useLocationQuery } from 'hooks/useLocationQuery';
import {
	CONNECTION_STATUS,
	ORGANIZATION_VERTICAL_CODE_STATUS,
	EnumKeyFromValue,
} from 'typings/enums/users';
import { SendEmail } from './SendEmail';

import useOrganizations from './context/organizations';

export interface CodesDetailProps {}

export const CodesDetail: React.FC<CodesDetailProps> = (_props: CodesDetailProps) => {
	const { id, page, groupId }: any = useParams();
	const searchParams: any = useLocationQuery();

	let defaultValue: any = {};
	const [showSessionPackageModal, setShowSessionPackageModal] = useState(false);
	const [showAddCoacheeModal, setShowAddCoacheeModal] = useState(false);
	const [selectUsersModal, setSelectUsersModal] = useState(false);
	const [showHistory, setShowHistory] = useState(false);
	const [addUserType, setAddUserType] = useState('coachee');

	const [historyList, setHistoryList] = useState([]);

	const navigate = useNavigate();
	const {
		state: {
			currentOrganization,
			currentGroup,
			contacts,
			codes,
			currentCodeInfo,
			sessionPackages,
		},
		actions: {
			//getOne,
			createOne,
			updateOne,
			//getOrganizationContacts,
			createGroup,
			updateGroup,
			getSingleCodeDetails,
			userAssignCode,
			getSessionPackages,
			updateCodeSessionPackage,
			getCodeHistory,
			codeSendEmail,
			updateGroupCode,
		},
	} = useOrganizations();

	const {
		state: { list: usersList, coachesList },
		actions: { fetchCoaches },
	} = useUsers();

	useEffect(() => {
		fetchCoaches({ all: true, tgcCoach: 1, profile: 1, matching: 1 });
	}, []);

	React.useEffect(() => {
		let organization = '64b90f7e1132c71429749128';
		let organizationVertical = '64b9101e1132c7142974918f';

		if (id) {
			//getOne(id);
			getSingleCodeDetails(id);
			//getCodeDetails(organization, organizationVertical, '64b9101e1132c71429749192');
			//getOrganizationContacts(id, { all: true });
		}
		// if (groupId) {
		// 	resetGroupCodes();
		// 	getOrganizationGroupCodes({ all: true, organizationVertical: groupId });
		// 	getGroup(groupId);
		// }
		getSessionPackages();
	}, []);

	const deactivate = () => {
		let value = {
			...currentCodeInfo,
		};

		if (typeof value?.coach === 'object') {
			value = {
				...value,
				coach: value?.coach?._id,
				sessionPackage: value?.sessionPackage?._id,
			};
		}

		if (typeof value?.coachee === 'object') {
			value = {
				...value,
				coachee: value?.coachee?._id,
				sessionPackage: value?.sessionPackage?._id,
			};
		}

		updateGroupCode(
			currentCodeInfo?._id,
			{
				//...value,
				status: ORGANIZATION_VERTICAL_CODE_STATUS.IN_ACTIVE,
				isConnectionCreated: false,
				deactivate: true,
			},
			() => {
				getSingleCodeDetails(id);
				message.success('Code deactivated successfully');
			}
		);
	};

	const returnText = (value: any) => {
		return typeof value === 'string' ? value : value ? 'Yes' : 'No';
	};

	return (
		<>
			<PageHeader title={'Code Detail'} pl="10px"></PageHeader>

			<Box
				p="1rem"
				borderRadius="0.5rem"
				boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				width={{ xs: '100%', md: '70%' }}
			>
				<Grid
					p="2.4rem"
					border="1px solid"
					borderColor="grey.200"
					borderRadius="0.5rem"
					boxShadow=" 0px 0px 20px rgba(0, 0, 0, 0.05)"
					bg="#ffffff"
					mb="2rem"
				>
					<Box display={{ xs: 'flex' }} justifyContent={'space-between'}>
						<ViewField label="Code" value={currentCodeInfo?.code || 'N/A'} />

						{!showHistory && (
							<Text
								color={'secondary.50'}
								fontFamily={'semibold'}
								mb={{ xs: '1rem', md: 'unset' }}
								cursor="pointer"
								onClick={() => {
									getCodeHistory(currentCodeInfo?.code, (data: any) => {
										setHistoryList(data?.organizationVerticalCodes || []);
										setShowHistory(true);
									});
								}}
							>
								View Code History
							</Text>
						)}
					</Box>
					<>
						<Box height="1px" bg="grey.200" mb="2rem" />

						{showHistory && (
							<>
								<Flex justifyContent={'space-between'} mb="2rem">
									<Text>Code History</Text>

									<Text
										color={'secondary.50'}
										fontFamily={'semibold'}
										mb={{ xs: '1rem', md: 'unset' }}
										cursor="pointer"
										onClick={() => {
											setShowHistory(false);
										}}
									>
										Hide History
									</Text>
								</Flex>
								{historyList?.length === 0 && <Text mb="2rem">No data found</Text>}
								{historyList?.map((x: any) => (
									<Box>
										<Flex style={{ gap: '1rem' }}>
											<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
											<Flex width={{ xs: '100%', md: '25%' }}>
												<Box>
													{' '}
													<Image
														// src={
														// 	x?.coach?.images?.fileName
														// 		? `${x?.coach?.images?.basePath}/${x?.coach?.images?.directoryName}/${x?.coach?.images?.fileName}`
														// 		: PROFILE_PLACEHOLDER
														// }
														src={profilePlaceholder(
															currentCodeInfo?.coach
														)}
														alt="profile image"
														height="3.2rem"
														width="3.2rem"
														objectfit="contain"
														m="auto"
														borderRadius="24px"
														overflow="hidden"
														border="1px solid #E5E7EB"
													/>
												</Box>
												<Box ml="1rem">
													{' '}
													<Text>Coach</Text>
													<Text fontFamily="semibold">
														{x?.coach?.firstName || 'N/A'}{' '}
														{x?.coach?.lastName || ''}
													</Text>
												</Box>
											</Flex>

											<Flex width={{ xs: '100%', md: '25%' }}>
												<Box>
													{' '}
													<Image
														// src={
														// 	x?.coach?.images?.fileName
														// 		? `${x?.coach?.images?.basePath}/${x?.coach?.images?.directoryName}/${x?.coach?.images?.fileName}`
														// 		: PROFILE_PLACEHOLDER
														// }
														src={profilePlaceholder(
															currentCodeInfo?.coachee
														)}
														alt="profile image"
														height="3.2rem"
														width="3.2rem"
														objectfit="contain"
														m="auto"
														borderRadius="24px"
														overflow="hidden"
														border="1px solid #E5E7EB"
													/>
												</Box>
												<Box ml="1rem">
													{' '}
													<Text>Coachee</Text>
													<Text fontFamily="semibold">
														{x?.coachee?.firstName || 'N/A'}{' '}
														{x?.coachee?.lastName || ''}
													</Text>
												</Box>
											</Flex>

											<Box width={{ xs: '100%', md: '25%' }}>
												<Text>Completed Session</Text>
												<Text fontFamily="semibold">
													{x?.meta?.completedSessions || '0'}
												</Text>
											</Box>

											<Box width={{ xs: '100%', md: '25%' }}>
												<Text>Status</Text>
												<Text
													fontFamily="semibold"
													textTransform="capitalize"
												>
													{EnumKeyFromValue(
														CONNECTION_STATUS,
														x?.meta?.connectionStatus
													)?.toLowerCase()}{' '}
												</Text>
											</Box>
										</Flex>
										<Flex mt="2rem">
											<Box width={{ xs: '100%', md: '50%' }}>
												<Text>Session Package</Text>
												<Text fontFamily="semibold">
													{x?.coachee?.sessionPackage?.label ||
														x?.sessionPackage?.label ||
														'N/A'}
												</Text>
											</Box>
										</Flex>
										<Box height="1px" bg="grey.200" mt="1.6rem" mb="2.2rem" />
									</Box>
								))}{' '}
							</>
						)}
					</>
					<ViewField
						label="Organization"
						value={currentCodeInfo?.organization?.name || 'N/A'}
					/>
					<ViewField
						label="Group"
						value={currentCodeInfo?.organizationVertical?.name || 'N/A'}
					/>
					<Box display={{ xs: 'flex' }} justifyContent={'space-between'}>
						<ViewField
							label="Session Package"
							value={currentCodeInfo?.sessionPackage?.label || 'N/A'}
							textType="lowercase"
						/>

						<Text
							color={'secondary.50'}
							fontFamily={'semibold'}
							mb={{ xs: '1rem', md: 'unset' }}
							cursor="pointer"
							onClick={() => {
								setShowSessionPackageModal(true);
							}}
						>
							Edit
						</Text>
					</Box>
					<Box height="1px " bg="grey.200" mb="1.6rem" />
					<Box display={{ xs: 'flex' }} justifyContent={'space-between'}>
						<ViewField
							label="Coachee Name"
							value={`${currentCodeInfo?.coachee?.firstName || 'N/A'} ${
								currentCodeInfo?.coachee?.lastName || ''
							}`}
						/>
						{currentCodeInfo?.coachee?._id && (
							<Text
								color={'secondary.50'}
								fontFamily={'semibold'}
								mb={{ xs: '1rem', md: 'unset' }}
								cursor="pointer"
								onClick={() => {
									setSelectUsersModal(true);
								}}
							>
								Send Email
							</Text>
						)}
						{!currentCodeInfo?.coachee?._id && (
							<Text
								color={'secondary.50'}
								fontFamily={'semibold'}
								mb={{ xs: '1rem', md: 'unset' }}
								cursor="pointer"
								onClick={() => {
									setAddUserType('coachee');
									setShowAddCoacheeModal(true);
								}}
							>
								Add
							</Text>
						)}
					</Box>
					<ViewField
						label="Coachee email"
						value={currentCodeInfo?.coachee?.email || 'N/A'}
						textType={currentCodeInfo?.coachee?.email ? 'lowercase' : 'uppercase'}
					/>{' '}
					<ViewField
						label="Email verified"
						value={returnText(currentCodeInfo?.emailVerified)}
					/>
					<ViewField
						label="Profile completed"
						value={returnText(currentCodeInfo?.isProfileCompleted)}
					/>
					<ViewField
						label="Registered"
						value={returnText(currentCodeInfo?.isRegistered)}
					/>
					<Box height="1px " bg="grey.200" mb="1.6rem" />
					<Box display={{ xs: 'block', md: 'flex' }} justifyContent={'space-between'}>
						<ViewField
							label="Coach Name"
							value={`${currentCodeInfo?.coach?.firstName || 'N/A'} ${
								currentCodeInfo?.coach?.lastName || ''
							}`}
						/>

						<Box display={{ xs: 'block', md: 'flex' }}>
							{currentCodeInfo?.coachee?._id && (
								<Text
									color={'secondary.50'}
									fontFamily={'semibold'}
									mb={{ xs: '1rem', md: 'unset' }}
									cursor="pointer"
									onClick={() => {
										setAddUserType('coach');
										setShowAddCoacheeModal(true);
									}}
									mr={'2rem'}
								>
									{currentCodeInfo?.coach?._id ? 'Edit' : 'Add'}
								</Text>
							)}

							{currentCodeInfo?.connections?.[0]?._id && (
								<Link
									to={`/admin/connections/view/${currentCodeInfo?.connections?.[0]?._id}?previousPage=/admin/organizations/all-codes/view/${id}&previousText=Codes`}
								>
									<Text
										color={'secondary.50'}
										fontFamily={'semibold'}
										mb={{ xs: '1rem', md: 'unset' }}
										cursor="pointer"
									>
										View connection detail
									</Text>
								</Link>
							)}
						</Box>
					</Box>
					{/* <Box height="1px " bg="grey.200" mb="1.6rem" />
					<ViewField
						label="Chemistry Session"
						value={
							currentCodeInfo?.connections?.[0]?.meta?.chemistrySession ? 'Yes' : 'No'
						}
					/>
					<ViewField
						label="Completed coaching session"
						value={`${
							currentCodeInfo?.connections?.[0]?.meetingSessionsMeta?.find(
								(x: any) => x?.type === 2
							)?.completed || 0
						} / ${
							currentCodeInfo?.connections?.[0]?.meetingSessionsMeta?.find(
								(x: any) => x?.type === 2
							)?.total || 0
						}`}
					/> */}
					<Box>
						{!currentCodeInfo?.coach?._id &&
							currentCodeInfo?.status !==
								ORGANIZATION_VERTICAL_CODE_STATUS.IN_ACTIVE && (
								<Button
									type="button"
									variant="secondary"
									className="xs"
									mr="1.6rem"
									onClick={() => {
										deactivate();
									}}
								>
									Deactivate Code
								</Button>
							)}
					</Box>
				</Grid>
			</Box>

			{showAddCoacheeModal && (
				<AddCoachee
					defaultValue={{
						coachId: currentCodeInfo?.coach?._id || currentCodeInfo?.coach,
					}}
					addUserType={addUserType}
					usersList={coachesList?.users?.filter((x: any) => x?.status === 1) || []}
					show={showAddCoacheeModal}
					onClose={() => {
						setShowAddCoacheeModal(false);
					}}
					params={{}}
					onSubmit={(values: any) => {
						let value = values;

						if (addUserType === 'coachee') {
							value = {
								coachee: values?.coachee?._id || values?.coacheeId || undefined,
								email: values?.email || '',
								firstName: values?.firstName || '',
								lastName: values?.lastName || '',
							};

							if (typeof value?.coachee === 'object') {
								value = {
									...value,
									coachee: value?.coachee?._id,
									sessionPackage: value?.sessionPackage?._id,
								};
							}

							userAssignCode(id, value, 'coachee', () => {
								getSingleCodeDetails(id);
								setShowAddCoacheeModal(false);
							});
						} else {
							if (addUserType === 'coach') {
								value = {
									...value,
									coach:
										values?.coach?._id ||
										values?.coach ||
										values?.coachId ||
										undefined,
									isConnectionCreated: true,
								};
							}

							if (typeof value?.coach === 'object') {
								value = {
									coach: value?.coach?._id,
									sessionPackage: value?.sessionPackage?._id,
								};
							}
							if (typeof value?.sessionPackage === 'object') {
								value = {
									...value,
									sessionPackage: value?.sessionPackage?._id,
								};
							}
							userAssignCode(id, value, 'coach', () => {
								getSingleCodeDetails(id);
								setShowAddCoacheeModal(false);
							});
						}

						// userAssignCode(id, value, addUserType, () => {
						// 	getSingleCodeDetails(id);
						// 	setShowAddCoacheeModal(false);
						// });
					}}
				/>
			)}

			{showSessionPackageModal && (
				<ChangeSessionPackage
					sessionPackages={sessionPackages || []}
					show={showSessionPackageModal}
					onClose={() => {
						setShowSessionPackageModal(false);
					}}
					onSubmit={(values: any) => {
						updateCodeSessionPackage(
							id,
							{ ...values, isConnectionCreated: false },
							() => {
								getSingleCodeDetails(id);
								setShowSessionPackageModal(false);
							}
						);
					}}
					defaultValue={{
						sessionPackage: currentCodeInfo?.sessionPackage?._id,
					}}
				/>
			)}

			{selectUsersModal && (
				<SendEmail
					usersList={currentCodeInfo?.coachee ? [currentCodeInfo] : []}
					contactsList={currentCodeInfo?.organization?.contacts}
					show={selectUsersModal}
					onClose={() => {
						setSelectUsersModal(false);
					}}
					//previewAttachement={previewAttachement}
					composeMailSingleMode={true}
					params={{}}
					onSubmit={(values: any) => {
						let emailDatas: any = {};

						if (values?.contacts?.length > 0) {
							emailDatas.contacts = values?.contacts;
						}

						emailDatas.organizationVerticalCodes =
							values?.codes?.length > 0 ? values?.codes?.map((x: any) => x?._id) : [];

						if (values?.content) {
							emailDatas.content = values?.content;
						}

						if (values?.subject) {
							emailDatas.subject = values?.subject;
						}

						if (values?.coachees?.length > 0) {
							emailDatas.coachees = values?.coachees;
						}

						emailDatas.organizationContacts = values?.contacts || [];

						if (values?.subject && values?.content) {
							emailDatas.organization = currentCodeInfo?.organization?._id;
							codeSendEmail(
								{
									...emailDatas,
									organization: currentCodeInfo?.organization?._id,
									organizationVertical:
										currentCodeInfo?.organizationVertical?._id,
									sendWelcomeKit: values?.sendWelcomeKit,
								},
								() => {
									message.success('Email sent successfully');
									setSelectUsersModal(false);
								}
							);
						} else {
							message.error('Subject & Content is required');
						}
					}}
				/>
			)}
		</>
	);
};

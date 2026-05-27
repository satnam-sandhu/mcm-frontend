import React, { useState } from 'react';
import { Menu, Dropdown } from 'antd';

import { Text, Box, Button, Flex, Image, Icon, Checkbox } from 'atoms';
import { ChangeSessionPackage } from './ChangeSessionPackage';
import { CONNECTION_STATUS, EnumKeyFromValue } from 'typings/enums/users';

import { profilePlaceholder } from 'helpers/common';

interface CodeCardProps {
	defaultValue?: any;
	onSubmit?: (values: any) => void | Promise<void>;
	onClose?: () => void;
	codeListData?: any;
	addUser?: any;
	removeUser?: any;
	deactivateCode?: any;
	editUser?: any;
	usersList?: any;
	item?: any;
	updateSessionPackage: any;
	arrayIndex: number;
	activateEmail: boolean;
	checkboxOnchange: any;
	data?: any;
	params?: any;
	sessionPackages?: any;
	getCodeDetails?: any;
}

export const CodeCard: React.FC<CodeCardProps> = ({
	defaultValue = null,
	addUser,
	removeUser,
	editUser,
	usersList,
	item,
	updateSessionPackage,
	arrayIndex,
	activateEmail,
	checkboxOnchange,
	data,
	params,
	sessionPackages,
	getCodeDetails,
	deactivateCode,
}: CodeCardProps) => {
	const [initialValue, setInitialValue]: any = React.useState(defaultValue);

	const [showSessionPackageModal, setShowSessionPackageModal] = useState(false);
	const [showHistory, setShowHistory] = useState(false);
	const [historyList, setHistoryList] = useState([]);

	React.useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [item, defaultValue, defaultValue?.coachee, defaultValue?.coach, defaultValue?.userId]);

	const MenuOption = () => {
		return (
			<Menu>
				<>
					<Menu.Item key="1">
						<Flex
							cursor="pointer"
							onClick={() => {
								setShowSessionPackageModal(true);
							}}
							fontSize="12px"
							alignItems="center"
						>
							Edit Session Package
						</Flex>
					</Menu.Item>
					<Menu.Divider />
					<Menu.Item key="2">
						<Flex
							cursor="pointer"
							onClick={() => {
								getCodeDetails(item?._id, (data: any) => {
									setHistoryList(data?.connections || []);
									setShowHistory(true);
								});
							}}
							fontSize="12px"
							alignItems="center"
						>
							Show History
						</Flex>
					</Menu.Item>
				</>
			</Menu>
		);
	};

	return (
		<>
			<Box
				border="1px solid #E5E7EB"
				boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
				borderRadius="5px"
				p="2.4rem"
				mb="1.4rem"
			>
				<Flex
					display={{ xs: 'block!important', md: 'flex!important' }}
					justifyContent="space-between"
					alignItems={'center'}
				>
					<Flex>
						{activateEmail && (item?.email || item?.coachee?.firstName) && (
							<Checkbox
								onChange={() => {
									checkboxOnchange(arrayIndex);
								}}
								checked={item?.selected}
							/>
						)}
						<Text fontFamily="semibold" fontSize="1.6rem">
							{item?.code}{' '}
						</Text>
						{data?.email !== '' && (
							<Box as="span" ml="2rem" cursor="pointer">
								<Dropdown
									overlay={MenuOption}
									trigger={['click']}
									overlayClassName="topic-options"
									placement="bottomRight"
								>
									<Box
										onClick={(e) => {
											e.stopPropagation();
											e.preventDefault();
										}}
										cursor="pointer"
										p="3px 5px"
									>
										<Icon name="threeDots" width=".4rem" />
									</Box>
								</Dropdown>
							</Box>
						)}
					</Flex>
					<Box mt={{ xs: '2rem', md: '0' }}>
						{/* <Button
							type="button"
							variant="secondary"
							className="xs"
							mr="1.6rem"
							onClick={() => {
								deactivateCode(arrayIndex, params);
							}}
						>
							Deactivate Code
						</Button> */}
						{item?.delete && (item?.email || item?.coachee?._id) ? (
							<Button
								type="button"
								variant="secondary"
								className="xs"
								mr="1.6rem"
								onClick={() => {
									removeUser(arrayIndex, 'coachee', params);
								}}
							>
								Remove Coachee
							</Button>
						) : !item?.coachee?._id ? (
							<Button
								type="button"
								variant="secondary"
								className="xs"
								mr="1.6rem"
								onClick={() => {
									addUser(arrayIndex, 'coachee');
								}}
							>
								Add Coachee
							</Button>
						) : null}
						{item?.coach || item?.coach?._id ? (
							<>
								{/* <Button
							type="button"
							variant="secondary"
							className="xs"
							mr="1.6rem"
							onClick={() => {
								removeUser(arrayIndex, 'coach', params);
							}}
						>
							Remove Coach
						</Button> */}
								<Button
									type="button"
									variant="secondary"
									className="xs"
									mr="1.6rem"
									onClick={() => {
										editUser(arrayIndex, 'coach', params);
									}}
								>
									Edit Coach
								</Button>
							</>
						) : item?.coachee?._id && !item?.coach?._id ? (
							<Button
								type="button"
								variant="secondary"
								className="xs"
								mr="1.6rem"
								mt={{ xs: '1rem', md: '0' }}
								onClick={() => {
									addUser(arrayIndex, 'coach');
								}}
							>
								Add Coach
							</Button>
						) : null}
					</Box>
				</Flex>
				<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
				<Flex
					style={{ gap: '1rem' }}
					display={{ xs: 'block!important', md: 'flex!important' }}
				>
					<Flex width="25%">
						<Box>
							{' '}
							<Image
								// src={
								// 	item?.coachee?.images?.fileName
								// 		? `${item?.coachee?.images?.basePath}/${item?.coachee?.images?.directoryName}/${item?.coachee?.images?.fileName}`
								// 		: PROFILE_PLACEHOLDER
								// }
								src={profilePlaceholder(item?.coachee)}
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
							<Text fontFamily="semibold" mb="1.6rem">
								{item?.coachee?.firstName || item?.firstName || 'N/A'}{' '}
								{item?.coachee?.lastName || item?.lastName || ''}
							</Text>
						</Box>
					</Flex>

					<Flex width="25%">
						<Box>
							{' '}
							<Image
								// src={
								// 	item?.coach?.images?.fileName
								// 		? `${item?.coach?.images?.basePath}/${item?.coach?.images?.directoryName}/${item?.coach?.images?.fileName}`
								// 		: PROFILE_PLACEHOLDER
								// }
								src={profilePlaceholder(item?.coach)}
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
							<Text fontFamily="semibold" mb="1.6rem">
								{item?.coach?.firstName || 'N/A'} {item?.coach?.lastName || ''}
							</Text>
						</Box>
					</Flex>

					<Box width="25%">
						<Text>Connection Status</Text>
						<Text fontFamily="semibold" mb="1.6rem" textTransform="capitalize">
							{item?.status}
						</Text>
					</Box>

					<Box width="25%">
						<Text>Profile</Text>
						<Text fontFamily="semibold" mb="1.6rem">
							{item?.coachee?.isProfileCompleted ? 'Yes' : 'No'}
						</Text>
					</Box>
				</Flex>
				<Flex
					style={{ gap: '1rem' }}
					display={{ xs: 'block!important', md: 'flex!important' }}
				>
					<Box width={{ xs: '100%', md: '25%' }}>
						<Text>Next Session</Text>
						<Text fontFamily="semibold" mb={{ xs: '1rem', md: '0' }}>
							{/* 02/19/2023 */} N/A
						</Text>
					</Box>

					<Box width={{ xs: '100%', md: '25%' }}>
						<Text>Chemistry Session</Text>
						<Text fontFamily="semibold" mb={{ xs: '1rem', md: '0' }}>
							{/* Yes */} N/A
						</Text>
					</Box>

					<Box width={{ xs: '100%', md: '25%' }}>
						<Text>Session Package</Text>
						<Text fontFamily="semibold" mb={{ xs: '1rem', md: '0' }}>
							{item?.coachee?.sessionPackageType?.label ||
								item?.sessionPackageType?.label ||
								'N/A'}
						</Text>
					</Box>

					<Box width={{ xs: '100%', md: '25%' }}>
						<Text>Completed Session</Text>
						<Text fontFamily="semibold" mb={{ xs: '1rem', md: '0' }}>
							{item?.meta?.completedSessions || '0'}
						</Text>
					</Box>
				</Flex>

				{showHistory && historyList && (
					<Box mt="2rem">
						<Flex justifyContent={'space-between'} my="1.6rem">
							<Text>Code History</Text>
							<Text
								fontFamily="semibold"
								color="secondary.50"
								cursor="pointer"
								onClick={() => {
									setShowHistory(false);
								}}
							>
								Hide History
							</Text>
						</Flex>
						{historyList?.map((x: any) => (
							<Flex style={{ gap: '1rem' }}>
								<Flex width={{ xs: '100%', md: '25%' }}>
									<Box>
										{' '}
										<Image
											src={profilePlaceholder(item?.coach)}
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

								<Box width={{ xs: '100%', md: '25%' }}>
									<Text>Completed Session</Text>
									<Text fontFamily="semibold">
										{x?.meta?.completedSessions || '0'}
									</Text>
								</Box>

								<Box width={{ xs: '100%', md: '25%' }}>
									<Text>Status</Text>
									<Text fontFamily="semibold" textTransform="capitalize">
										{EnumKeyFromValue(
											CONNECTION_STATUS,
											x?.meta?.connectionStatus
										)?.toLowerCase()}{' '}
									</Text>
								</Box>

								<Box width={{ xs: '100%', md: '25%' }}>
									<Text>Session Package</Text>
									<Text fontFamily="semibold">
										{x?.coachee?.sessionPackageType?.label ||
											x?.sessionPackageType?.label ||
											'N/A'}
									</Text>
								</Box>
							</Flex>
						))}

						<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
					</Box>
				)}
			</Box>
			{showSessionPackageModal && (
				<ChangeSessionPackage
					sessionPackages={sessionPackages || []}
					show={showSessionPackageModal}
					onClose={() => {
						setShowSessionPackageModal(false);
					}}
					onSubmit={(values: any) => {
						updateSessionPackage({ ...values, isConnectionCreated: false }, () => {
							setShowSessionPackageModal(false);
						});
					}}
					defaultValue={item}
				/>
			)}
		</>
	);
};

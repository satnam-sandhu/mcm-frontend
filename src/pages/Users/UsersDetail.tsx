import { FC, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box, Button, Checkbox, Flex, Text, Image } from 'atoms';
import { AskConfirmation } from 'molecules';
import { LoadingOutlined } from '@ant-design/icons';

// import { UserForm } from './UserForm';
import { ViewUserProfile } from './ViewUserProfile';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { profilePlaceholder } from 'helpers/common';

import useUsers from './context/users';
import { BioExperience } from './ViewBioExperience';
import { MatchingPreference } from './ViewMatchingPreference';

export interface UsersDetailProps {}

export const UsersDetail: FC<UsersDetailProps> = (_props: UsersDetailProps) => {
	const { listType, id }: any = useParams();
	const navigate = useNavigate();

	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [askAdvancedCoachConfirmation, setAskAdvancedCoachConfirmation] = useState(false);

	const [askMatchingConfirmation, setAskMatchingConfirmation] = useState(false);

	const [currentUserType, setCurrentUserType] = useState('');

	const {
		state: { currentAdminUser, loading },
		actions: { getAdminUserById, updateOne, deactivateAdminUser, resetUsers },
	} = useUsers();

	useEffect(() => {
		if (id) {
			getAdminUserById(listType, id);
		}
	}, [id]);

	useEffect(() => {
		return () => {
			resetUsers();
		};
	}, []);

	useEffect(() => {
		if (currentAdminUser) setCurrentUserType(currentAdminUser?.roles?.[0]?.name);
	}, [currentAdminUser]);

	return (
		<>
			{loading ? (
				<Box
					height="calc(100vh - 233px)"
					borderRadius="5px"
					border="2px dashed #9CA3AF"
					display="flex"
					alignItems="center"
					justifyContent="center"
				>
					<Box textAlign="center">
						<Box>
							<LoadingOutlined style={{ fontSize: 24 }} spin />
						</Box>
						<Text as="span" fontSize="20px" fontFamily="medium" marginTop="24px">
							Loading...
						</Text>
					</Box>
				</Box>
			) : (
				<>
					<Box
						justifyContent={'space-between'}
						mb={{ xs: '2rem', sm: '9rem' }}
						display={{ xs: 'block', sm: 'flex' }}
					>
						<Flex alignItems="center">
							<Box>
								<Image
									src={profilePlaceholder(currentAdminUser)}
									alt="profile image"
									height="6.4rem"
									width="6.4rem"
									borderRadius="120px"
									overflow="hidden"
									objectfit="cover"
								/>
							</Box>
							<Box ml="1.6rem">
								<Text
									fontSize="h3"
									lineHeight="h3"
									fontFamily="Archivo-Bold"
									color="primary.50"
									textTransform="capitalize"
								>
									{`${currentAdminUser?.firstName} ${currentAdminUser?.lastName}`}
								</Text>
								{currentUserType === 'Coachee' &&
									currentAdminUser?.organizationVerticalCodes?.[0]
										?.organizationVertical?.organization?.name && (
										<Box
											display={{ xs: 'block', sm: 'flex' }}
											color="primary.50"
											fontSize="16px"
										>
											<Text>
												Organisation :{' '}
												<Text as="span" color="primary.150">
													{
														currentAdminUser
															?.organizationVerticalCodes?.[0]
															?.organizationVertical?.organization
															?.name
													}
												</Text>
											</Text>
											<Text ml={{ xs: '0', sm: '2rem' }}>
												Group :{' '}
												<Text as="span" color="primary.150">
													{currentAdminUser
														?.organizationVerticalCodes?.[0]
														?.organizationVertical?.name || 'N/A'}
												</Text>
											</Text>
										</Box>
									)}
							</Box>
						</Flex>

						<Box display={{ xs: 'block', sm: 'block' }} textAlign={'right'}>
							<Button
								mt={{ xs: '2rem', sm: 'unset' }}
								id="view"
								className="md"
								onClick={() => {
									if (currentAdminUser?.status == 3) {
										updateOne(
											id,
											{
												status: 1,
											},
											() => {
												navigate('/admin/users');
											}
										);
									} else {
										setAskDeleteConfirmation(true);
									}
								}}
							>
								{currentAdminUser?.status == 3 ? 'Activate' : 'Deactivate'}
							</Button>

							{(currentAdminUser?.role?.name === 'coach' ||
								currentAdminUser?.roles?.[0]?.name?.toLowerCase() === 'coach') && (
								<Flex alignItems={'center'} mt="1rem">
									<Checkbox
										onChange={() => {
											setAskAdvancedCoachConfirmation(true);
										}}
										checked={currentAdminUser?.meta?.isAdvancedCoach}
									/>
									Mark as advanced coach
								</Flex>
							)}
							{/* {(currentAdminUser?.role?.name === 'coach' ||
								currentAdminUser?.roles?.[0]?.name?.toLowerCase() === 'coach') && (
								<Flex alignItems={'center'} mt="1rem">
									<Checkbox
										onChange={() => {
											setAskMatchingConfirmation(true);
										}}
										checked={
											currentAdminUser?.preference?.coach?.matchingEligiblity
										}
									/>
									Change matching algorithm
								</Flex>
							)} */}
						</Box>
					</Box>

					<Box width={{ xs: '100%', md: '65%' }}>
						<ViewUserProfile
							defaultValue={currentAdminUser || {}}
							listType={listType}
						/>
						{(currentAdminUser?.organizationVerticalCodes?.length > 0 ||
							currentAdminUser?.meta?.codeVerifiedForOrganization ||
							currentAdminUser?.preference?.coach?.bio) && (
							<>
								<BioExperience
									defaultValue={currentAdminUser || {}}
									listType={listType}
								/>
							</>
						)}
						{listType == 'tgcCoaches' && (
							<MatchingPreference
								defaultValue={currentAdminUser || {}}
								listType={listType}
							/>
						)}
					</Box>
				</>
			)}
			<AskConfirmation
				title={'Deactivate User?'}
				message={
					<Text>
						Are you sure you wish to deactivate this User? The User can't login the
						platform.
					</Text>
				}
				visible={askDeleteConfirmation}
				onClose={() => {
					setAskDeleteConfirmation(false);
				}}
				onOk={() => {
					deactivateAdminUser(listType, id, () => {
						navigate('/admin/users');
					});
					setAskDeleteConfirmation(false);
				}}
				onOkText={'Deactivate'}
			/>

			{askAdvancedCoachConfirmation && (
				<AskConfirmation
					title={
						currentAdminUser?.meta?.isAdvancedCoach
							? 'Change to Standard Coach'
							: 'Change to Advanced Coach'
					}
					message={
						// <Text>
						// 	{currentAdminUser?.meta?.isAdvancedCoach
						// 		? 'Are you sure you wish to change normal coach?'
						// 		: 'Are you sure you wish to change advanced coach?'}
						// </Text>
						''
					}
					visible={askAdvancedCoachConfirmation}
					onClose={() => {
						setAskAdvancedCoachConfirmation(false);
					}}
					onOk={() => {
						updateOne(
							id,
							{
								meta: {
									isAdvancedCoach: !currentAdminUser?.meta?.isAdvancedCoach,
								},
							},
							() => {
								//navigate('/admin/users');
								getAdminUserById(listType, id);
							}
						);
						setAskAdvancedCoachConfirmation(false);
					}}
					onOkText={
						//currentAdminUser?.meta?.isAdvancedCoach ? 'Continue' : 'Make Advanced coach'
						'Continue'
					}
					showDeleteIcon={false}
				/>
			)}

			{askMatchingConfirmation && (
				<AskConfirmation
					title={
						currentAdminUser?.school?.matchingEligiblity
							? 'Disable matching eligiblity'
							: 'Enable matching eligiblity'
					}
					message={
						// <Text>
						// 	{currentAdminUser?.meta?.isAdvancedCoach
						// 		? 'Are you sure you wish to change normal coach?'
						// 		: 'Are you sure you wish to change advanced coach?'}
						// </Text>
						''
					}
					visible={askMatchingConfirmation}
					onClose={() => {
						setAskMatchingConfirmation(false);
					}}
					onOk={() => {
						let nData = {
							school: {
								...currentAdminUser?.school,
								matchingEligiblity: !currentAdminUser?.school?.matchingEligiblity
									? 1
									: 0,
							},
						};
						delete nData.school.createdAt;
						delete nData.school.updatedAt;
						updateOne(id, nData, () => {
							//navigate('/admin/users');
							getAdminUserById(listType, id);
						});
						setAskAdvancedCoachConfirmation(false);
					}}
					onOkText={
						//currentAdminUser?.meta?.isAdvancedCoach ? 'Continue' : 'Make Advanced coach'
						'Continue'
					}
					showDeleteIcon={false}
				/>
			)}
		</>
	);
};

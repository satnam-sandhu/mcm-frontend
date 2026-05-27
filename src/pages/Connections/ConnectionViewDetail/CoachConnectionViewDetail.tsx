import { FC, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import _ from 'lodash';
import { Select as AntSelect } from 'antd';
import styled from 'styled-components';

import { Box, Button, Grid, Text, Flex, Tag, Image } from 'atoms';
import { MessageCard } from './MessageCard';
import { TaskCard } from './TaskCard';
import { CoachUserCard } from './CoachUserCard';
import { ConnectionCard } from './ConnectionCard';
import { profilePlaceholder } from 'helpers/common';
import BodyContainer from 'molecules/BodyContainer';
import { AskConfirmation } from 'molecules/AskConfirmation';
import { AddAdditionalSession } from './AddAdditionalSession';
import { BreakDeclineReasonsConnection } from '../BreakDeclineReasonsConnection';
import { CONNECTION_STATUS, BREAK_CONNECTION_PERCENTAGE } from 'typings/enums/users';

import { TaskProvider } from 'pages/Tasks/context/tasks';
import useConnections from 'pages/Connections/context/connections';
import useMessages from 'pages/Messages/context/messages';
import useSessions from 'pages/Session/context/sessions';

const StyledSelect = styled(AntSelect)`
	.ant-select-selector {
		height: 38px !important;
		padding: 3px 11px !important;
		border-radius: 5px !important;
		width: 150px !important;
	}
`;

const { Option } = AntSelect;

export interface CoachConnectionViewDetailProps {
	userType: string;
}

export const CoachConnectionViewDetail: FC<CoachConnectionViewDetailProps> = ({
	userType,
	..._props
}: CoachConnectionViewDetailProps) => {
	const { id }: any = useParams();

	const [showSessionModal, setSessionModal] = useState<boolean>(false);
	const [changeStatus, setChangeStatus]: any = useState(false);
	const [updatedStatus, setUpdatedStatus]: any = useState();

	const {
		state: { currentConnection: connectionDetails },
		actions: { getOne, updateConnection },
	} = useConnections();

	const [breakConnection, setBreakConnection]: any = useState(false);
	const [askBreakReason, setBreakReasonConnection]: any = useState(false);

	const {
		state: { list: sessionsList },
		actions: { getSessions },
	} = useSessions();

	useEffect(() => {
		getOne(id);
	}, []);

	const {
		state: {},
		actions: { setActiveConversation, getChannel, resetState },
	} = useMessages();

	useEffect(() => {
		getSessions({ connection: id, all: true });
		return () => {
			resetState();
		};
	}, []);

	useEffect(() => {
		if (connectionDetails?._id) {
			getMessagesOfThisConnection();
		}
	}, [connectionDetails?._id]);

	const getMessagesOfThisConnection = async () => {
		const room = [connectionDetails?.coach?._id, connectionDetails?.coachee?._id]
			.sort()
			.join('');
		const activeChannel = await getChannel(room);
		if (activeChannel) setActiveConversation(activeChannel);
	};

	let key = userType === 'coach' ? 'coachee' : 'coach';

	let userData = connectionDetails?.[key] || connectionDetails;

	let TagTypes = userData?.preference?.[key]?.tagTypes;

	let checkCompletedPercentage: number = connectionDetails?.sessionPackage?.count
		? ((connectionDetails?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.completed ||
				0) /
				connectionDetails?.sessionPackage?.count) *
		  100
		: 0;

	let focusAreas = TagTypes?.[2]?.tags;
	let sectorExperience = TagTypes?.[0]?.tags;
	let seniority = TagTypes?.[1]?.tags;

	let name =
		userType === 'coach'
			? `${connectionDetails?.coachee?.firstName || 'N/A'} ${
					connectionDetails?.coachee?.lastName || ''
			  }`
			: `${connectionDetails?.coach?.firstName || 'N/A'} ${
					connectionDetails?.coach?.lastName || ''
			  }`;

	let organizationName =
		userType === 'coach'
			? connectionDetails?.coachee?.organizationVerticalCodes?.[0]?.organizationVertical
					?.organization?.name ||
			  connectionDetails?.coachee?.anonymousOrganization ||
			  null
			: null;

	let bio = `${userData?.preference?.[key]?.bio || 'N/A'}`;

	let sortedSessionsList = _.orderBy(
		sessionsList?.sessions,
		[(obj) => new Date(obj?.startDateTime)],
		['desc']
	);

	// Status options for private coachees (connections.type = 1)
	let statusOptions = [
		{ label: 'Active', value: CONNECTION_STATUS.ACTIVE },
		{ label: 'Break', value: CONNECTION_STATUS.DISCONTINUED },
		{ label: 'Completed', value: CONNECTION_STATUS.COMPLETED },
	];

	return (
		<>
			<Flex justifyContent="space-between">
				<Box>
					<Flex>
						<Box>
							{' '}
							<Image
								src={profilePlaceholder(userData)}
								alt="profile image"
								height="6.4rem"
								width="6.4rem"
								objectfit="cover"
								m="auto"
								borderRadius="120px"
								overflow="hidden"
								border="1px solid #E5E7EB"
							/>
						</Box>
						<Box ml="1rem">
							{' '}
							<Text
								fontFamily="Archivo-Bold"
								fontSize="28.43px"
								lineHeight="110%"
								mt={organizationName ? 'unset' : '1.8rem'}
							>
								{name}
							</Text>
							{organizationName && (
								<Box
									display={{ xs: 'block', sm: 'flex' }}
									color="primary.50"
									fontSize="16px"
								>
									<Text>
										Organization :{' '}
										<Text as="span" color="primary.150">
											{organizationName}
										</Text>
									</Text>
									{connectionDetails?.coachee?.organizationVerticalCodes?.[0]
										?.organizationVertical?.name && (
										<Text ml={{ xs: '0', sm: '2rem' }}>
											Group :{' '}
											<Text as="span" color="primary.150">
												{connectionDetails?.coachee
													?.organizationVerticalCodes?.[0]
													?.organizationVertical?.name || 'N/A'}
											</Text>
										</Text>
									)}
								</Box>
							)}
						</Box>
					</Flex>
				</Box>

				<Flex alignItems="center" justifyContent={'end'} style={{ gap: '1rem' }}>
					{/* Status dropdown for private coachees (connections.type = 1) */}
					{/* {userType === 'coach' && 
					 connectionDetails?.type === 1 && (
						<Box height="38px">
							<StyledSelect
								placeholder="Status"
								style={{ height: '38px' }}
								onChange={(e: any) => {
									setUpdatedStatus(e);
									if (connectionDetails?.status !== e) setChangeStatus(true);
								}}
							>
								{statusOptions
									?.filter((y) => y?.value !== connectionDetails?.status)
									?.map((x: any) => {
										return (
											<Option key={x?.value} value={x?.value}>
												<Flex>
													<Box
														p="4px"
														borderRadius="4px"
														bg="red"
														height="4px"
														width="4px"
													></Box>{' '}
													{x?.label}
												</Flex>
											</Option>
										);
									})}
							</StyledSelect>
						</Box>
					)} */}

					{userType === 'coachee' &&
						connectionDetails?.status === CONNECTION_STATUS.ACTIVE &&
						parseFloat(checkCompletedPercentage?.toFixed(2)) <=
							BREAK_CONNECTION_PERCENTAGE &&
						(connectionDetails?.organization || connectionDetails?.organization?._id) && (
							<Button
								className="md"
								onClick={() => {
									setBreakConnection(true);
								}}
							>
								Break Connection
							</Button>
						)}
				</Flex>
			</Flex>

			<Grid
				//gridTemplateColumns={{ xs: 'unset', md: '75% 23%' }}
				gridTemplateColumns={{ xs: '100%', md: '65% 30%' }}
				//gridColumnGap="2rem"
				style={{ gap: '3.2rem' }}
				mt="2rem"
			>
				<BodyContainer bg="transparent">
					<Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					>
						<Flex justifyContent="space-between">
							<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
								Sessions
							</Text>
							{/* <Link to={`/${userType}/sessions`}>
								<Button variant="secondary">View all sessions</Button>
							</Link> */}
						</Flex>

						{sortedSessionsList?.map((x: any, key: number) => (
							<ConnectionCard
								key={`session-${key}`}
								item={x}
								userType={userType}
								connectionDetails={connectionDetails}
							/>
						))}

						{(sessionsList?.sessions === undefined ||
							sessionsList?.sessions?.length === 0) && (
							<Flex
								alignItems="center"
								justifyContent="center"
								flexDirection={'column'}
								minHeight="200px"
								border="1px dashed #9CA3AF"
								mb="2rem"
							>
								<>
									<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
										No sessions yet
									</Text>
								</>
							</Flex>
						)}

						{connectionDetails && <MessageCard connectionDetails={connectionDetails} />}

						{connectionDetails && (
							<TaskProvider>
								<TaskCard connectionDetails={connectionDetails} />
							</TaskProvider>
						)}

						{connectionDetails?.coachee?.organization?.name && (
							<>
								<Flex justifyContent="space-between">
									<Text
										fontSize={'h4'}
										fontFamily={'Archivo-Bold'}
										mt="3rem"
										mb="2.4rem"
									>
										Experience
									</Text>
								</Flex>

								<Box
									p="2.4rem"
									bg="#FFF"
									boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
									borderRadius="5px"
									border="1px solid #E5E7EB"
								>
									<Text
										fontFamily="semibold"
										fontSize="h5"
										lineHeight="h5"
										mb="1rem"
									>
										Focus areas
									</Text>
									<Flex style={{ gap: '8px' }} flexWrap="wrap">
										{focusAreas?.length > 0
											? focusAreas?.map((x: any, key: number) => (
													<Tag key={`tag-${key}`}>{x?.name}</Tag>
											  ))
											: 'N/A'}
									</Flex>

									<Text
										fontFamily="semibold"
										fontSize="h5"
										lineHeight="h5"
										mt="1.6rem"
										mb="1rem"
									>
										Sector experience
									</Text>
									<Flex style={{ gap: '8px' }} flexWrap="wrap">
										{sectorExperience?.length > 0
											? sectorExperience?.map((x: any, key: number) => (
													<Tag key={`tag-${key}`}>{x?.name}</Tag>
											  ))
											: 'N/A'}
									</Flex>

									<Text
										fontFamily="semibold"
										fontSize="h5"
										lineHeight="h5"
										mt="1.6rem"
										mb="1rem"
									>
										Seniority
									</Text>
									<Flex style={{ gap: '8px' }} flexWrap="wrap">
										{seniority?.length > 0
											? seniority?.map((x: any, key: number) => (
													<Tag key={`tag-${key}`}>{x?.name}</Tag>
											  ))
											: 'N/A'}
									</Flex>

									<Text
										fontFamily="semibold"
										fontSize="h5"
										lineHeight="h5"
										mt="1.6rem"
										mb="1rem"
									>
										Bio
									</Text>
									<Text fontSize="1.6rem">
										<div
											className="vieweditorcontent"
											dangerouslySetInnerHTML={{
												__html: bio || 'N/A',
											}}
										></div>
									</Text>
								</Box>
							</>
						)}
					</Box>
				</BodyContainer>

				<Box>
					<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
						Profile
					</Text>
					<Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						bg="#FFF"
						border="1px solid #E5E7EB"
					>
						<CoachUserCard
							item={
								userType === 'coach'
									? connectionDetails?.coachee
									: connectionDetails?.coach
							}
							userType={userType}
							connectionDetails={connectionDetails}
						/>
					</Box>
				</Box>
			</Grid>

			{showSessionModal && (
				<AddAdditionalSession
					show={showSessionModal}
					onClose={() => setSessionModal(false)}
					onSubmit={(formValues) => {}}
				/>
			)}

			{breakConnection && (
				<AskConfirmation
					title={'Break Connection'}
					message={
						<Text>
							Are you sure you wish to break this connection? This action is
							irreversible.
						</Text>
					}
					visible={breakConnection}
					onClose={() => {
						setBreakConnection(false);
					}}
					onOk={() => {
						setBreakReasonConnection(true);
						setBreakConnection(false);
					}}
					onOkText={'Break Connection'}
					showDeleteIcon={false}
				/>
			)}

		{askBreakReason && (
			<BreakDeclineReasonsConnection
				title={'Break the connection'}
				description={
					'Tell us why you don\'t want to continue with this connection. The requester will be able to see the reason you selected.'
				}
				submitButtonText="Break"
				reasons={[]}
				show={askBreakReason}
				isBreakConnection={true}
				onClose={() => {
					setBreakReasonConnection(false);
				}}
				onSubmit={(values: any) => {
					updateConnection(
						{
							...connectionDetails,
							...values,
							status: CONNECTION_STATUS.DISCONTINUED,
						},
						() => {
							setBreakReasonConnection(false);
							getOne(id);
						}
					);
				}}
			/>
		)}

			{/* Status change confirmation dialog */}
			{changeStatus && (
				<AskConfirmation
					title="Confirmation"
					message={
						<Text>
							Are you sure you wish to change the status this connection?
						</Text>
					}
					visible={changeStatus}
					onClose={() => {
						setChangeStatus(false);
						setUpdatedStatus(undefined);
					}}
					onOk={() => {
						updateConnection(
							{
								...connectionDetails,
								status: updatedStatus,
							},
							() => {
								getOne(id);
								setChangeStatus(false);
								setUpdatedStatus(undefined);
							}
						);
					}}
					onOkText="Confirm"
					showDeleteIcon={false}
				/>
			)}
		</>
	);
};

import { FC, useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { orderBy } from 'lodash';
import { Modal } from 'antd';

import { Box, Button, Flex, Grid, Icon, Text } from 'atoms';
import { toast as message } from 'react-toastify';
import { AskConfirmation } from 'molecules/AskConfirmation';
import { ComposeMessage } from './ComposeMessage';
import { CompleteProfileSection } from './CompleteProfileSection';
import PageHeader from 'molecules/PageHeader';
import { CoachCard } from './CoachCard';
import { EnumKeyFromValue, EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';
import { urlQueryToObj } from 'utils/buildQuery';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { CoachingConnectionsFilters } from './CoachingConnectionsFilters';
import useConnections from './context/connections';
import useAuth from 'pages/Auth/context/Authentication';
import useMessages from 'pages/Messages/context/messages';
import { LoadingOutlined } from '@ant-design/icons';
import { COACHEE_REGISTRATION_TYPE } from 'typings/enums/users';

// const Chat = require('twilio-chat');

export interface ExistConnectionListProps {
	userType?: any;
}

export const ExistConnectionList: FC<ExistConnectionListProps> = ({
	userType,
	..._props
}: ExistConnectionListProps) => {
	const navigate = useNavigate();
	const searchParams: any = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [totalConnections, setTotalConnections]: any = useState(1);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [askComposeMessageConfirmation, setAskComposeMessageConfirmation] = useState(false);
	const [deleteConnectionLoading, setDeleteConnectionLoading] = useState(false);

	const [connectionDetails, setConnectionDetails]: any = useState();
	const [creditLimitError, setCreditLimitError] = useState<any>(false);
	const [showCreditModal, setCreditModal] = useState(false);
	const { visible } = useVisibleState(false);

	const {
		state: { user, notifications, currentPortal },
		actions: { getProfile, getSubscriptionCredits },
	} = useAuth();

	const {
		actions: { getChannel, sendMessage: sendMessageInActiveChannel },
	} = useMessages();

	const {
		state: { list, isConnectionNotActive, loading },
		actions: {
			deleteConnection,
			resetConnections,
			fetchAllConnections,
			getCoacheeConnectionStatus,
			sendInvite,
		},
	} = useConnections();

	const { connections } = list;

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);

		query.all = true;

	if (parseInt(query?.statuses) === 2) {
		query.statuses = [CONNECTION_STATUS.INACTIVE, CONNECTION_STATUS.INVITED];
	} else if (parseInt(query?.statuses) === CONNECTION_STATUS.ACTIVE) {
		query.statuses = [CONNECTION_STATUS.ACTIVE, CONNECTION_STATUS.IDLE];
	} else if (query?.statuses && query?.statuses !== 'all') {
		query.statuses = query?.statuses;
} else if (query?.statuses && query?.statuses === 'all') {
		query.statuses = [
			CONNECTION_STATUS.ACTIVE,
			CONNECTION_STATUS.INVITED,
			CONNECTION_STATUS.COMPLETED,
			CONNECTION_STATUS.INACTIVE,
			CONNECTION_STATUS.DISCONTINUED,
			CONNECTION_STATUS.IDLE,
	];
} else {
	//delete query.statuses;
	query.statuses = [CONNECTION_STATUS.ACTIVE, CONNECTION_STATUS.IDLE];
}
	if (userType === 'coachee') {
		query.statuses = [CONNECTION_STATUS.ACTIVE, CONNECTION_STATUS.IDLE];
	}
		// User based connections
		if (userType) {
			query[userType] = user?._id;
		}

		fetchAllConnections(query);
	};

	useEffect(() => {
		if (currentPortal === 'coach') {
			let query: any = {
				statuses: [
					CONNECTION_STATUS.ACTIVE,
					CONNECTION_STATUS.INVITED,
					CONNECTION_STATUS.COMPLETED,
					CONNECTION_STATUS.INACTIVE,
					CONNECTION_STATUS.DISCONTINUED,
					CONNECTION_STATUS.IDLE,
				],
				all: true,
				coach: user?._id,
				save: false,
			};

			fetchAllConnections(query, (data: any) => {
				setTotalConnections(data?.connections?.length || 0);
			});
		}
	}, []);

	useEffect(() => {
		getProfile();
		getCoacheeConnectionStatus(user?._id);

		return () => {
			resetConnections();
		};
	}, [notifications?.connectionCount]);

	// useEffect(() => {
	// 	fetchUsersWithParams();
	// }, []);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd) {
			searchParams[key] = `${value}`;
		} else {
			delete searchParams[key];
		}
		searchParams['page'] = '1';
		searchParams['statuses'] = searchParams?.statuses ? searchParams?.statuses : 'all';
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) =>
			addOrRemoveFilterParam(appliedFilter[key], key, appliedFilter[key])
		);
		fetchUsersWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	const sendMessage = async (messageText: any, attachments: any[]) => {
		try {
			const otherType = userType === 'coach' ? 'coachee' : 'coach';
			const senderId = user?._id;
			const receiverId = connectionDetails?.[otherType]?._id;
			const room = [senderId, receiverId].sort().join('');

			const newChannel = await getChannel(room);
			let newContent: any = messageText;
			if (attachments.length > 0) {
				attachments.map((attach: any) => {
					newContent += `<a href='${attach.url}' target='_blank'>${attach.name}</a><br/>`;
				});
			}
			const payload = {
				channel: newChannel,
				[userType]: senderId,
				[otherType]: receiverId,
				content: newContent,
				connectionId: connectionDetails?._id,
				connectionDetails: connectionDetails,
			};

			setAskComposeMessageConfirmation(false);
			await sendMessageInActiveChannel(payload);
			setConnectionDetails('');
			navigate(`/${userType}/connections`);
		} catch (e) {
			message.error("Couldn't send First Message");
		}
	};

	return (
		<>
			<PageHeader
				title={userType === 'coach' ? 'Coachees' : 'Connections'}
				pl="10px"
				buttonsAlignment="end"
			>
				<Box display="flex">
					{userType === 'coach' && totalConnections !== 0 && (
						<Link to="/coach/connections/invite?previousPage=/coach/connections&previousText=Connections">
							<Button>
								<Flex>
									<Icon name="plus" width="1.3rem" mr="1.3rem" /> Onboard a
									coachee
								</Flex>
							</Button>
						</Link>
					)}

					{userType === 'coachee' &&
						user?.preference?.coachee?.registrationType ===
							COACHEE_REGISTRATION_TYPE.ORGANIZATION_CODE_INVITE &&
						isConnectionNotActive &&
						connections?.length !== 0 && (
							<Link
								to={
									user?.meta?.profileCompleted
										? `/coachee/connections/search?previousPage=/coachee/connections&previousText=Connections`
										: `/coachee/profile/matching`
								}
							>
								<Button>
									<Flex>
										<Icon name="plus" width="1.3rem" mr="1.3rem" /> Find me a
										coach
									</Flex>
								</Button>
							</Link>
						)}
					{userType === 'coachee' &&
						!isConnectionNotActive &&
						user?.preference?.coachee?.registrationType ===
							COACHEE_REGISTRATION_TYPE.ORGANIZATION_CODE_INVITE && (
							<Box>
								<Button disabled>
									<Flex>
										<Icon name="plus" width="1.3rem" mr="1.3rem" /> Find me a
										coach
									</Flex>
								</Button>
								<Text mt="1rem">Already connection is active</Text>
							</Box>
						)}
				</Box>
			</PageHeader>

			<CompleteProfileSection user={user} userType={userType} />

			{loading ? (
				<Box
					height="calc(100vh - 320px)"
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
					{connections?.length > 0 && (
						<Flex
							// gridTemplateColumns={{
							// 	xs: '1fr',
							// 	sm: '1fr 1fr',
							// 	md: '1fr 1fr 1fr',
							// 	lg: '1fr 1fr 1fr 1fr',
							// }}
							//gridColumnGap="1rem"
							// gridRowGap="2.4rem"
							flexWrap="wrap"
							mb="8rem"
						>
						{orderBy(connections, 'status', 'asc')?.map((x: any, key: number) =>
							x?.coach &&
							x?.coachee &&
							(x?.status === CONNECTION_STATUS.ACTIVE ||
								x?.status === CONNECTION_STATUS.COMPLETED ||
								x?.status === CONNECTION_STATUS.INACTIVE ||
								x?.status === CONNECTION_STATUS.DISCONTINUED ||
								x?.status === CONNECTION_STATUS.IDLE ||
								(user?._id && x?.status === CONNECTION_STATUS.INVITED)) ? (
								<CoachCard
										key={`connect-${key}`}
										defaultValue={x}
										callback={(values, mode) => {
											if (mode === 'delete') setAskDeleteConfirmation(true);
											if (mode === 'view') {
												setConnectionDetails(values);
												navigate(
													`/${userType}/connections/view/${values?._id}?previousPage=/${userType}/connections&previousText=Connections`
												);
											}
											if (mode === 'session-redirect') {
												let sessionType =
													x?.coachee?.organization?.name &&
													!x?.walkthroughSessionScheduled
														? 'Chemistry Session'
														: 'Coaching Session';
												navigate(
													`/${userType}/sessions/schedule?sessionType=${sessionType}&sessionTitle=Session1&coachee=${x?.coachee?._id}&previousPage=/${userType}/connections&previousText=Connections`
												);
											}
											if (mode === 'goto-sessions') {
												navigate(
													`/${userType}/sessions?previousPage=/coach/connections&previousText=Connections`
												);
											}
											if (mode === 'send-message') {
												setConnectionDetails(values);
												setAskComposeMessageConfirmation(true);
											}
											if (mode === 'send-notification') {
												getSubscriptionCredits(user?._id, (data) => {
													if (
														data?.creditReport?.availableCredits === 0
													) {
														setCreditLimitError(true);
													} else if (!x?.meta?.remainderSent) {
														setConnectionDetails(values);
														setCreditModal(true);
													} else {
														setConnectionDetails(values);
														sendInvite({
															_id: values?._id,
															coach: values?.coach?._id,
															coachee: values?.coachee?._id,
														});
													}
												});
											}
										}}
										userType={userType}
									/>
								) : (
									''
								)
							)}
						</Flex>
					)}

					{connections?.length === 0 && userType === 'coachee' && (
						<Flex
							alignItems="center"
							justifyContent="center"
							flexDirection={'column'}
							minHeight="300px"
							border="1px dashed #9CA3AF"
						>
							<>
								<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
									You have no active connection yet.
									{/* Go to Requests tab to find a
									coach */}
								</Text>
								{/* <Text fontSize="16px" mb="1.6rem">
									Add coach to get started with My Coaching Place
								</Text> */}

								{user?.meta?.profileCompleted &&
									isConnectionNotActive &&
									user?.preference?.coachee?.registrationType ===
										COACHEE_REGISTRATION_TYPE.ORGANIZATION_CODE_INVITE && (
										<Flex alignItems="center">
											<Link
												to={`/coachee/connections/search?previousPage=/coachee/connections&previousText=Connections`}
											>
												<Button>
													<Flex>
														<Icon
															name="plus"
															width="1.3rem"
															mr="1.3rem"
														/>{' '}
														Find me a coach
													</Flex>
												</Button>
											</Link>
										</Flex>
									)}
							</>
						</Flex>
					)}

					{connections?.length === 0 && userType === 'coach' && (
						<Flex
							alignItems="center"
							justifyContent="center"
							flexDirection={'column'}
							minHeight="300px"
							border="1px dashed #9CA3AF"
							mb="8rem"
							px="3rem"
						>
							{totalConnections === 0 && (
								<>
									<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
										No coachees added yet
									</Text>
									<Text fontSize="16px" mb="1.6rem">
										Add coachees to get started with My Coaching Place
									</Text>

									<Flex alignItems="center">
										<Link
											to={`/coach/connections/invite?previousPage=/coach/connections&previousText=Connections`}
										>
											<Button>
												<Flex>
													<Icon name="plus" width="1.3rem" mr="1.3rem" />{' '}
													Onboard a coachee
												</Flex>
											</Button>
										</Link>
									</Flex>
								</>
							)}

							{connections?.length === 0 && (
								<>
									{searchParams?.all === 'true' ? (
										<>
											<Text
												fontFamily="Archivo-Bold"
												fontSize="22.62px"
												mb="1.6rem"
											>
												No coachees added yet
											</Text>
											<Text fontSize="16px" mb="1.6rem">
												Add coachees to get started with My Coaching Place
											</Text>
										</>
									) : (
										<Text
											fontFamily="Archivo-Bold"
											fontSize="22.62px"
											mb="1.6rem"
										>
											{typeof searchParams?.statuses === 'string' &&
												parseInt(searchParams?.statuses) ===
													CONNECTION_STATUS.DISCONTINUED &&
												totalConnections !== 0 &&
												'No Connections in Discontinued status'}

											{typeof searchParams?.statuses === 'string' &&
												parseInt(searchParams?.statuses) ===
													CONNECTION_STATUS.COMPLETED &&
												totalConnections !== 0 &&
												'No Connections in Completed status'}

											{((typeof searchParams?.statuses === 'string' &&
												parseInt(searchParams?.statuses) ===
													CONNECTION_STATUS.ACTIVE) ||
												searchParams?.statuses === undefined) &&
												totalConnections !== 0 &&
												'No Connections in Active status'}

											{typeof searchParams?.statuses === 'string' &&
												(parseInt(searchParams?.statuses) ===
													CONNECTION_STATUS.INACTIVE ||
													parseInt(searchParams?.statuses) ===
														CONNECTION_STATUS.INVITED) &&
												totalConnections !== 0 &&
												'No Connections in Inactive status'}
										</Text>
									)}
								</>
							)}
						</Flex>
					)}
				</>
			)}

			{/* Credits confirmation*/}
			{showCreditModal && (
				<Modal
					onCancel={() => setCreditModal(false)}
					centered
					open={showCreditModal}
					footer={false}
				>
					<Text as="h2" fontWeight="semibold">
						Credits required
					</Text>
					<Text mb="4px">
						Great! You’re all set to onboard a new coachee. We'll automatically deduct 1
						of your available credits, which also covers your first session.
					</Text>

					<Flex alignItems="center" mt="16px">
						<Button
							className="sm"
							mr="5px"
							onClick={() => {
								sendInvite(
									{
										_id: connectionDetails?._id,
										coach: connectionDetails?.coach?._id,
										coachee: connectionDetails?.coachee?._id,
									},
									() => {
										setCreditModal(false);
									}
								);
							}}
						>
							Continue
						</Button>
						<Button
							onClick={() => setCreditModal(false)}
							variant="secondary"
							className="sm"
							ml="1rem"
						>
							Cancel
						</Button>
					</Flex>
				</Modal>
			)}

			<Modal
				onCancel={() => setCreditLimitError(false)}
				centered
				open={creditLimitError}
				footer={false}
			>
				<Text as="h2" fontWeight="semibold">
					You’ve reached the end of your credits
				</Text>
				{/* <Text mb="8px">Oh No!</Text> */}
				<Text mb="4px">
					{/* You'll need some more session credits in your account to invite a new
							coachee. Click below to see session credits options */}
					You’ll need some more session credits in your account to invite a new coachee.
					Click below to see session credit options.
				</Text>

				<Flex alignItems="center" mt="16px">
					<Link to={'/coach/subscriptions'}>
						<Button className="sm" mr="5px">
							Add Session Credits
						</Button>
					</Link>
					<Button
						onClick={() => setCreditLimitError(false)}
						variant="secondary"
						className="sm"
						ml="1rem"
					>
						Cancel
					</Button>
				</Flex>
			</Modal>

			<AskConfirmation
				title={'Send coaching request'}
				message={
					<Text>
						If you confirm, we'll send a request to this coach. They have 7 days to
						accept or decline this request. You'll receive an email notification when
						they respond.
					</Text>
				}
				visible={askDeleteConfirmation}
				onClose={() => {
					setAskDeleteConfirmation(false);
					setConnectionDetails('');
				}}
				onOk={() => {
					setDeleteConnectionLoading(true);
					deleteConnection(connectionDetails?._id, (data) => {
						setDeleteConnectionLoading(false);
						if (data) {
							fetchUsersWithParams();
							setAskDeleteConfirmation(false);
							setConnectionDetails('');
						}
					});
				}}
				onOkText={'Send connection request'}
				loading={deleteConnectionLoading}
			/>

			{askComposeMessageConfirmation && (
				<ComposeMessage
					show={askComposeMessageConfirmation}
					onClose={() => {
						setAskComposeMessageConfirmation(false);
						setConnectionDetails('');
					}}
					onSubmit={(values: any) => {
						sendMessage(values?.description, values?.attachments);
					}}
					email={
						userType === 'coach'
							? connectionDetails?.coachee?.email
							: connectionDetails?.coach?.email
					}
					name={
						userType === 'coach'
							? `${connectionDetails?.coachee?.firstName} ${connectionDetails?.coachee?.lastName}`
							: `${connectionDetails?.coach?.firstName} ${connectionDetails?.coach?.lastName}`
					}
				/>
			)}

			{userType === 'coach' && (
				<CoachingConnectionsFilters
					initialValues={{ ...appliedFilter, ...searchParams }}
					//onClose={() => toggle()}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
						//toggle();
					}}
					isCoachingPage={true}
				/>
			)}
		</>
	);
};

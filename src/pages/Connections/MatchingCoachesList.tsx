import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Text, Grid, Icon } from 'atoms';
import { AskConfirmation } from 'molecules/AskConfirmation';
import { BreakDeclineReasonsConnection } from './BreakDeclineReasonsConnection';
import PageHeader from 'molecules/PageHeader';
import { CONNECTION_STATUS } from 'typings/enums/users';
import { ProfileCard } from './ProfileCard';

import { urlQueryToObj } from 'utils/buildQuery';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';

import useConnections from './context/connections';
import useAuth from 'pages/Auth/context/Authentication';
import { isMobile } from 'react-device-detect';

export interface SchoolsListProps {
	userType?: string;
	user?: any;
}

export const MatchingCoachesList: FC<SchoolsListProps> = ({
	userType,
	//user,
	..._props
}: SchoolsListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow]: [any[], any] = useState([]);
	const [askSendRequestConfirmation, setAskSendRequestConfirmation] = useState(false);
	const [askDeclineConfirmation, setAskDeclineConfirmation] = useState(false);
	const [connectionRequestLoading, setConnectionRequestLoading] = useState(false);

	const [showLoader, setLoader] = useState<boolean>(true);

	const [connectionDetails, setConnectionDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		state: { user },
		actions: { getProfile },
	} = useAuth();

	const {
		state: { matchingCoaches, isConnectionNotActive },
		actions: {
			createOne,
			updateConnection,
			//sendInvite,
			getCoacheeConnectionStatus,
			fetchMatchingCoaches,
		},
	} = useConnections();

	const { coaches } = matchingCoaches;
	const [currentRecords, setCurrentRecords] = useState([]);

	useEffect(() => {
		setCurrentRecords(coaches?.slice(0, 3));
	}, [coaches]);

	const loadMore = () => {
		const startIndex = currentRecords.length;
		const endIndex = Math.min(startIndex + 3, coaches.length);
		const nextBatch = coaches.slice(startIndex, endIndex);
		setCurrentRecords((prevRecords: any) => [...prevRecords, ...nextBatch]);
	};

	const fetchConnectionsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		setLoader(true);
		query.list = true;
		let userId = user?._id;
		fetchMatchingCoaches(userId, query, () => {
			setLoader(false);
		});
	};

	useEffect(() => {
		getProfile();
		getCoacheeConnectionStatus(user?._id);
	}, []);

	useEffect(() => {
		if (user?.meta?.profileCompleted) fetchConnectionsWithParams();
	}, [user?.meta?.profileCompleted]);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		searchParams['page'] = '1';
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) =>
			addOrRemoveFilterParam(appliedFilter[key], key, appliedFilter[key])
		);
		fetchConnectionsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	let checkActiveRequestConnnection = coaches?.filter(
		(x: any) => x?.connectionStatus === 'connected'
	)?.length;

	let connectionLength = coaches?.length > 1;

	return (
		<>
			{userType === 'coach' && (
				<PageHeader title={userType === 'coach' ? 'Connection requests' : ''} pl="10px">
					<Box display="flex">
						{selectedRow?.length > 0 && (
							<Button
								mr="1.6rem"
								onClick={() => {
									setAskSendRequestConfirmation(true);
								}}
							>
								Delete
							</Button>
						)}
						{/* <Link to="/coach/tasks/add">
						<Button disabled={selectedRow?.length !== 0}>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Invite a coachee
							</Flex>
						</Button>
					</Link> */}
					</Box>
				</PageHeader>
			)}

			{!showLoader && userType === 'coachee' && (
				<>
					<Text fontFamily="Archivo-Bold" fontSize="h4">
						Here {connectionLength ? 'are' : 'is'} the best available match
						{connectionLength ? 'es' : ''}
					</Text>

					<Text fontSize="1.6rem" mb="3.2rem">
						{/* Based on your expertise and requirements, we’ve found some coaches that you
						could match with.
						<br /> Please select a coach profile from the available option
						{connectionLength ? 's' : ''} below. */}
						These are the coaches best matched to your profile and requirements. You can
						review the profiles and then select the coach you’d like to connect with.
					</Text>
				</>
			)}

			{showLoader && userType === 'coachee' && (
				<Grid justifyContent="center">
					<Flex justifyContent="center" mt="10rem">
						<Box>
							<Icon name="matching" width="9.6rem" />
						</Box>
					</Flex>
					<Text mt="2rem" fontSize={'22.62px'} fontFamily="Archivo-Bold">
						Searching for the best matches
					</Text>
				</Grid>
			)}

			{!showLoader && !user?.meta?.profileCompleted && (
				<Flex
					alignItems="center"
					justifyContent="center"
					flexDirection={'column'}
					minHeight="300px"
					border="1px dashed #9CA3AF"
					px="3rem"
				>
					<>
						<Text mt="2rem" fontSize={'22.62px'} fontFamily="Archivo-Bold" mb="2rem">
							Please complete your profile.
						</Text>
						<Link to="/coachee/profile/matching">
							<Button>
								<Flex>
									<Icon name="plus" width="1.3rem" mr="1.3rem" /> Invite a coachee
								</Flex>
							</Button>
						</Link>
					</>
				</Flex>
			)}

			{!showLoader &&
				user?.meta?.profileCompleted &&
				currentRecords?.map(
					(x: any, key: number) => (
						//x?.status === CONNECTION_STATUS.ACTIVE ? (
						<ProfileCard
							key={`profile-${key}`}
							defaultValue={x}
							userType={userType}
							callback={(val, type) => {
								setAskSendRequestConfirmation(true);
								setConnectionDetails(val);
							}}
							askDecline={(val, type) => {
								setConnectionDetails(val);
								setAskDeclineConfirmation(true);
							}}
							hideSendRequestButton={checkActiveRequestConnnection}
							isConnectionNotActive={isConnectionNotActive}
							user={user}
						/>
					)
					//) : null
				)}

			{!showLoader && coaches?.length === 0 && (
				<Flex
					alignItems="center"
					justifyContent="center"
					flexDirection={'column'}
					minHeight="300px"
					border="1px dashed #9CA3AF"
					px="3rem"
				>
					<>
						<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
							No matching coaches yet
						</Text>
					</>
				</Flex>
			)}

			{!showLoader && currentRecords?.length < coaches.length && (
				<Flex
					justifyContent="center"
					my="2rem"
					onClick={() => {
						loadMore();
					}}
				>
					<Text fontFamily="semibold" fontSize="p2" color="secondary.50" cursor="pointer">
						Review additional matches
					</Text>
				</Flex>
			)}

			<AskConfirmation
				title={'Send coaching request'}
				message={
					<Text>
						If you confirm, we'll send a request to this coach. They have 7 days to
						accept or decline this request. You'll receive an email notification when
						they respond.
					</Text>
				}
				visible={askSendRequestConfirmation}
				onClose={() => {
					setAskSendRequestConfirmation(false);
					setConnectionDetails('');
				}}
				onOk={() => {
					setConnectionRequestLoading(true);
					createOne(
						{
							coach: connectionDetails?._id,
							coachee: user?._id,
							status: CONNECTION_STATUS.REQUESTED,
							createdBy: user?._id,
							organizationVerticalCode:
								user?.organizationVerticalCodes?.[0]?._id ||
								user?.organizationVerticalCodes?.[0],
						},
						(data) => {
							setConnectionRequestLoading(false);
							if (data) {
								setAskSendRequestConfirmation(false);
								setConnectionDetails('');
								getCoacheeConnectionStatus(user?._id);
								navigate(
									'/coachee/connections/requests?previousPage=/coachee/connections&previousText=Connections'
								);
							}
						}
					);
				}}
				onOkText={'Send connection request'}
				showDeleteIcon={false}
				wrapActionButton={isMobile}
				loading={connectionRequestLoading}
			/>

			{askDeclineConfirmation && (
				<BreakDeclineReasonsConnection
					show={askDeclineConfirmation}
					onClose={() => {
						setAskDeclineConfirmation(false);
						setConnectionDetails('');
					}}
					onSubmit={(values: any) => {
						updateConnection(
							{ ...connectionDetails, ...values, status: 'inactive' },
							() => {
								fetchConnectionsWithParams();
								setAskDeclineConfirmation(false);
								setConnectionDetails('');
							}
						);
					}}
				/>
			)}
		</>
	);
};

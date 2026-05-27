import { FC, useEffect, useState } from 'react';
import _ from 'lodash';

import { Flex, Text } from 'atoms';
import { AskConfirmation, PageHeader } from 'molecules';
import { ProfileCard } from './ProfileCard';
import { CompleteProfileSection } from './CompleteProfileSection';
import { BreakDeclineReasonsConnection } from './BreakDeclineReasonsConnection';

import { urlQueryToObj } from 'utils/buildQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import { EnumKeyFromValue, EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';

import useConnections from './context/connections';
import useAuth from 'pages/Auth/context/Authentication';

export interface SchoolsListProps {
	userType?: string;
}

export const RequestsList: FC<SchoolsListProps> = ({ userType, ..._props }: SchoolsListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [askAcceptRequestConfirmation, setAskAcceptRequestConfirmation] = useState(false);
	const [askDeclineConfirmation, setAskDeclineConfirmation] = useState(false);

	const [connectionDetails, setConnectionDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		state: { preferenceInfo, user },
		actions: { getProfileManagement },
	} = useAuth();

	const {
		state: { list },
		actions: { updateConnection, fetchAllConnections, getCoacheeConnectionStatus },
	} = useConnections();

	const fetchConnectionsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.pageName = 'reports';
		query.limit = 1000;

		if (userType === 'coach') {
			//query['filter[status]'] = 'invited';
			//query['filter[status]'] = 'declined';
		}

		query.statuses = [
			//CONNECTION_STATUS.INACTIVE,
			CONNECTION_STATUS.EXPIRED,
			CONNECTION_STATUS.REQUESTED,
			CONNECTION_STATUS.DECLINED,
		];

		// User based connections
		if (userType) {
			query[userType] = user?._id;
		}

		fetchAllConnections(query);
	};

	useEffect(() => {
		fetchConnectionsWithParams();
	}, []);

	// useEffect(() => {
	// 	getCoacheeConnectionStatus(user?._id);
	// }, []);

	// useEffect(() => {
	// 	getProfileManagement();
	// }, []);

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

	const { connections, generalConfig } = list;

	let SendRequests = connections?.filter(
		(x: any) =>
			(x?.createdBy?._id === user?._id && x?.status === CONNECTION_STATUS.REQUESTED) ||
			x?.status === CONNECTION_STATUS.DECLINED ||
			x?.status === CONNECTION_STATUS.EXPIRED
	); // Need to remove active status

	let ReceiveRequests = connections?.filter(
		(x: any) =>
			(x?.createdBy?._id !== user?._id && x?.status === CONNECTION_STATUS.REQUESTED) ||
			x?.status === CONNECTION_STATUS.INACTIVE ||
			x?.status === CONNECTION_STATUS.DECLINED ||
			x?.status === CONNECTION_STATUS.EXPIRED
	); // Need to remove active status

	//ReceiveRequests = _.orderBy(ReceiveRequests, ['status'], ['asc']);

	return (
		<>
			<PageHeader title={'Connection requests'} pl="10px" />

			<CompleteProfileSection user={user} userType={userType} />

			{userType === 'coachee' && (
				<>
					<Text my="3rem" fontSize={'22.62px'} fontFamily="Archivo-Bold" color="#111827">
						Sent requests
					</Text>

					{SendRequests?.length > 0 ? (
						SendRequests?.map((x: any, key: number) => (
							<ProfileCard
								key={`profile-${key}`}
								defaultValue={x}
								userType={userType}
								callback={(val, type) => {
									setAskAcceptRequestConfirmation(true);
									setConnectionDetails(val);
								}}
								askDecline={(val, type) => {
									setConnectionDetails(val);
									setAskDeclineConfirmation(true);
								}}
								generalConfig={generalConfig}
								user={user}
							/>
						))
					) : (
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
									No active coaching requests
								</Text>
								<Text fontSize="16px" mb="1.6rem">
									New coaching requests will appear here.
								</Text>
							</>
						</Flex>
					)}
				</>
			)}

			{userType === 'coach' && (
				<>
					<Text my="3rem" fontSize={'22.62px'} fontFamily="Archivo-Bold" color="#111827">
						Received requests
					</Text>

					{ReceiveRequests?.length > 0 ? (
						ReceiveRequests?.map((x: any, key: number) => {
							if (
								x?.status === CONNECTION_STATUS.INVITED ||
								x?.status === CONNECTION_STATUS.INACTIVE ||
								x?.status === CONNECTION_STATUS.REQUESTED ||
								x?.status === CONNECTION_STATUS.DECLINED ||
								x?.status === CONNECTION_STATUS.EXPIRED
							)
								return (
									<ProfileCard
										key={`profile-${key}`}
										defaultValue={x}
										userType={userType}
										callback={(val, type) => {
											setAskAcceptRequestConfirmation(true);
											setConnectionDetails(val);
										}}
										askDecline={(val, type) => {
											setConnectionDetails(val);
											setAskDeclineConfirmation(true);
										}}
										generalConfig={generalConfig}
										user={user}
									/>
								);
							else return null;
						})
					) : (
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
									No connection requests received yet
								</Text>
								<Text fontSize="16px" mb="1.6rem" textAlign={'center'}>
									When your profile appears as a potential match for a coachee and
									when they have sent you a connection request, the details will
									appear here. You’ll also receive an email notification. While
									you wait to receive connection requests, you can add your own
									coachees and start using all the benefits of platform.
								</Text>
							</>
						</Flex>
					)}
				</>
			)}

			{/* {userType === 'coach' && (
				<>
					<Text my="3rem" fontSize={'22.62px'} fontFamily="Archivo-Bold" color="#111827">
						Sent requests
					</Text>

					{SendRequests?.length > 0 ? (
						SendRequests?.map((x: any, key: number) => (
							<ProfileCard
								key={`profile-${key}`}
								defaultValue={x}
								userType={userType}
								callback={(val, type) => {
									setAskAcceptRequestConfirmation(true);
									setConnectionDetails(val);
								}}
								askDecline={(val, type) => {
									setConnectionDetails(val);
									setAskDeclineConfirmation(true);
								}}
								user={user}
							/>
						))
					) : (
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
									No active coaching requests
								</Text>
								<Text fontSize="16px" mb="1.6rem">
									New coaching requests will appear here.
								</Text>
							</>
						</Flex>
					)}
				</>
			)} */}

			<AskConfirmation
				title={'Accept request'}
				message={null}
				visible={askAcceptRequestConfirmation}
				onClose={() => {
					setAskAcceptRequestConfirmation(false);
					setConnectionDetails('');
				}}
				onOk={() => {
					updateConnection(
						{ ...connectionDetails, status: CONNECTION_STATUS.ACTIVE },
						() => {
							fetchConnectionsWithParams();
							setAskAcceptRequestConfirmation(false);
							setConnectionDetails('');
						}
					);
				}}
				onOkText={'Accept'}
				showDeleteIcon={false}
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
							{ ...connectionDetails, ...values, status: CONNECTION_STATUS.DECLINED },
							() => {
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

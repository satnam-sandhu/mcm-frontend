import { FC, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Select as AntSelect } from 'antd';
import styled from 'styled-components';
import moment from 'moment';

import { Box, Button, Flex, Grid, Text } from 'atoms';
import { AskConfirmation, BodyContainer } from 'molecules';

import { UserCard } from './UserCard';
import { ConnectionCard } from './ConnectionCard';
import { ChangeSessionPackage } from 'pages/Organizations/ChangeSessionPackage';
import { BreakDeclineReasonsConnection } from '../BreakDeclineReasonsConnection';

import useUsers from 'pages/Users/context/users';
import useAuth from 'pages/Auth/context/Authentication';
import useConnections from 'pages/Connections/context/connections';
import useOrganizations from 'pages/Organizations/context/organizations';
import useSessions from 'pages/Session/context/sessions';

import { AddAdditionalSession } from './AddAdditionalSession';

import { EnumKeyFromValue, EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';

export interface SchoolsDetailProps {}

const StyledSelect = styled(AntSelect)`
	.ant-select-selector {
		height: 38px !important;
		padding: 3px 11px !important;
		border-radius: 5px !important;
		width: 150px !important;
	}
`;

const { Option } = AntSelect;

export const AdminConnectionViewDetail: FC<SchoolsDetailProps> = (_props: SchoolsDetailProps) => {
	const { id }: any = useParams();
	const [showSessionModal, setSessionModal] = useState<boolean>(false);
	const [showSessionPackageModal, setSessionPackageModal] = useState<boolean>(false);
	const [breakConnection, setBreakConnection]: any = useState(false);
	const [changeStatus, setChangeStatus]: any = useState(false);
	const [updatedStatus, setUpdatedStatus]: any = useState();
	const [askBreakReason, setBreakReasonConnection]: any = useState(false);
	const {
		state: { currentConnection },
		actions: { getOne, updateConnection },
	} = useConnections();

	const {
		state: { sessionPackages },
		actions: { updateGroupCode, updateCodeSessionPackage, getSessionPackages },
	} = useOrganizations();

	//let currentTask: any = {};

	const {
		state: { list: usersList },
		actions: { fetchUsers },
	} = useUsers();

	const {
		state: {
			//user,
			currentPortal,
		},
	} = useAuth();

	const {
		state: { list: sessionsList },
		actions: { getSessions },
	} = useSessions();

	// const fetchSessionWithParams = () => {
	// 	let query: any = urlQueryToObj(window.location.search);
	// 	/**
	// 	 * this list === ture only comes for users table list.
	// 	 * coach will not allow to communicate to supervisor in coach profile,
	// 	 * he can do it only on development profile
	// 	 */
	// 	query.list = true;
	// 	query.pageName = 'reports'; // we don't have pageName as users in backend so we are using reports value, to get all users
	// 	//fetchAllConnections(query);
	// };

	useEffect(() => {
		getOne(id);
	}, [id]);

	useEffect(() => {
		fetchUsers({ all: true, userType: 'coachee' });
	}, []);

	useEffect(() => {
		getSessionPackages();
	}, []);

	useEffect(() => {
		getSessions({ connection: id, all: true });
	}, []);

	let optionsList = [
		{ label: 'Active', value: CONNECTION_STATUS.ACTIVE },
		{ label: 'Break', value: CONNECTION_STATUS.DISCONTINUED },
		{ label: 'Completed', value: CONNECTION_STATUS.COMPLETED },
	];

	return (
		<>
			<Flex justifyContent="space-between" mb="2rem">
				<Text
					fontFamily="Archivo-Bold"
					fontSize={'h3'}
					lineHeight={'h3'}
					color="primary.50"
					width="50%"
				>
					Connection Detail
				</Text>
				{currentPortal === 'admin' && (
					<Flex alignItems="center" justifyContent={'end'} width="50%">
						<Box height="38px">
							<StyledSelect
								placeholder="Status"
								style={{ height: '38px' }}
								onChange={(e: any) => {
									setUpdatedStatus(e);
									if (currentConnection?.status !== e) setChangeStatus(true);
								}}
							>
								{optionsList
									?.filter((y) => y?.value !== currentConnection?.status)
									?.map((x: any) => {
										return (
											<Option value={x?.value}>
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
						{/* {currentConnection?.status !== CONNECTION_STATUS.INACTIVE &&
							currentConnection?.status !== CONNECTION_STATUS.EXPIRED &&
							currentConnection?.organization && (
								<Button
									className="md"
									ml="1rem"
									onClick={() => {
										setBreakConnection(true);
									}}
								>
									Break Connection
								</Button>
							)} */}
					</Flex>
				)}
			</Flex>

			<Grid
				gridTemplateColumns={{ xs: '100% 100%', md: '65% 30%' }}
				style={{ gap: '3.2rem' }}
			>
				<BodyContainer bg="transparent">
					<Box
						//background="white.0"
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						//mb="8rem"
					>
						<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
							Sessions
						</Text>

						{sessionsList?.sessions
							?.sort(
								(a: any, b: any) =>
									moment(b.startDateTime).valueOf() -
									moment(a.startDateTime).valueOf()
							)
							?.map((x: any, key: number) => (
								<ConnectionCard
									key={`session-${key}`}
									item={x}
									connectionDetails={currentConnection}
									userType={'admin'}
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
					</Box>
				</BodyContainer>

				<Box>
					<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
						Information
					</Text>

					<Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						bg="#FFF"
						border="1px solid #E5E7EB"
					>
						<UserCard type="coach" item={currentConnection?.coach} key="user-1" />
						<Box height="1px" bg="grey.200" mx="2.4rem" />
						<UserCard
							type="coachee"
							item={currentConnection?.coachee}
							addSession={() => {
								setSessionModal(true);
							}}
							editSessionPackage={() => {
								setSessionPackageModal(true);
							}}
							connectionDetails={currentConnection}
							key="user-2"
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

			{showSessionPackageModal && (
				<ChangeSessionPackage
					sessionPackages={sessionPackages || []}
					show={showSessionPackageModal}
					onClose={() => {
						setSessionPackageModal(false);
					}}
					onSubmit={(values: any) => {
						updateCodeSessionPackage(
							currentConnection?.organizationVerticalCode?._id,
							{
								sessionPackage: values?.sessionPackage,
							},
							() => {
								getOne(id);
								setSessionPackageModal(false);
							}
						);
					}}
					defaultValue={currentConnection}
				/>
			)}

			{(breakConnection || changeStatus) && (
				<AskConfirmation
					title={breakConnection ? 'Break Connection' : 'Confirmation'}
					message={
						<Text>
							{breakConnection
								? 'Are you sure you wish to break this connection? This action is irreversible.'
								: 'Are you sure you wish to change the status this connection?'}
						</Text>
					}
					visible={breakConnection || changeStatus}
					onClose={() => {
						setBreakConnection(false);
						setChangeStatus(false);
						//setConnectionDetails('');
					}}
					onOk={() => {
						updateConnection(
							{
								...currentConnection,
								userType: 'admin',
								status: breakConnection
									? CONNECTION_STATUS.INACTIVE
									: updatedStatus,
							},
							() => {
								getOne(id);
							}
						);
						setBreakConnection(false);
						setChangeStatus(false);
						//setConnectionDetails('');
					}}
					onOkText={breakConnection ? 'Break Connection' : 'Confirm'}
					showDeleteIcon={false}
				/>
			)}

		{askBreakReason && (
			<BreakDeclineReasonsConnection
				title={'Break the connection'}
				description={
					"Tell us why you don't want to continue with this connection. The requester will be able to see the reason you selected."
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
							...currentConnection,
							...values,
							userType: 'admin',
							status: CONNECTION_STATUS.INACTIVE,
						},
						() => {
							setBreakReasonConnection(false);
							getOne(id);
						}
					);
				}}
			/>
		)}
		</>
	);
};

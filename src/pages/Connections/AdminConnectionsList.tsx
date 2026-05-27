import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom'

import { Box, Button, Flex, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { ButtonActions } from 'organisms/ButtonActions';
import { ConnectionsFilters } from './ConnectionsFilters';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { urlQueryToObj } from 'utils/buildQuery';
import { BreakDeclineReasonsConnection } from './BreakDeclineReasonsConnection';

import useUsers from 'pages/Users/context/users';
import { EnumKeyFromValue, CONNECTION_STATUS, CONNECTION_STATUS_UI, CONNECTION_TYPE } from 'typings/enums/users';
import useConnections from './context/connections';

import moment from 'moment';

export interface ConnectionsListProps { }

// const CONNECTION_STATUS = {
// 	1: 'Active',
// 	2: 'In Active',
// 	3: 'Invited',
// 	5: 'Expired',
// 	6: 'Deactivated',
// 	7: 'Completed',
// };

function getExpiryDays(requestedAt?: any, status?: number) {
	// If the connection status is not requested, it is active
	if(status == CONNECTION_STATUS.EXPIRED || status == CONNECTION_STATUS.DISCONTINUED) {
		return "N/A";
	} else if(status != CONNECTION_STATUS.REQUESTED) {
		return "Active"
	}
	//
	const requestedDate = moment(requestedAt);
	const expiryDate = requestedDate.clone().add(7, 'days');
	const today = moment().startOf('day');
	let daysToExpire = expiryDate.diff(today, 'days');
	if (daysToExpire <= 0) {
		return 'Expired';
	} else {
		return daysToExpire;
	}
}


const columns = [
	{
		title: 'Coach',
		dataIndex: 'coach',
		key: 'coach',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => {
			let checkTgc = item?.organizationVerticalCode;
			let redirectLink = `/admin/users/view/${checkTgc ? 'tgcCoaches' : 'nonTgcCoaches'}/${item?.coach?._id}?previousPage=/admin/connections`
			return item?.coach?.firstName ? <Link to={redirectLink}><Text>
				{item?.coach?.firstName || 'N/A'} {item?.coach?.lastName || ''}
			</Text></Link> : <Text>N/A</Text>
		},
	},
	{
		title: 'Coachee',
		dataIndex: 'coachee',
		key: 'coachee',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			item?.coachee?.firstName ? <Link to={`/admin/users/view/coachees/${item?.coachee?._id}?previousPage=/admin/connections`}><Text>
				{item?.coachee?.firstName || 'N/A'} {item?.coachee?.lastName || ''}
			</Text></Link> : <Text>N/A</Text>
		),
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text textTransform="capitalize">
				{/* {item.status ? CONNECTION_STATUS[item.status] : 'N/A'} */}
				{CONNECTION_STATUS_UI[item?.status as keyof typeof CONNECTION_STATUS_UI] === 'BROKEN'
					? 'Broken'
					: CONNECTION_STATUS_UI[item?.status as keyof typeof CONNECTION_STATUS_UI]?.toLowerCase() || 'N/A'}
			</Text>
		),
	},
	{
		title: 'Requested Date',
		dataIndex: 'requestedAt',
		key: 'requestedAt',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{item?.requestedAt
					? moment(item?.requestedAt).format('DD/MM/YYYY')
					: (item?.createdAt ? moment(item?.createdAt).format('DD/MM/YYYY') : 'N/A')}
			</Text>
		),
	},
	{
		title: 'Sessions',
		dataIndex: 'meta',
		key: 'meta',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{item?.organizationVerticalCode
					? `${item?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.completed ||
					0
					}/${item?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.total || 0}`
					: item?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.completed || 0}
			</Text>
		),
	},
	{
		title: 'Chemistry',
		dataIndex: 'meta',
		key: 'meta',
		//sorter: false,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{item?.meta?.chemistrySession
					? 'Completed'
					: item?.meta?.walkthroughSessionScheduled
						? 'Scheduled'
						: 'N/A'}
			</Text>
		),
	},
	{
		title: 'Next Session',
		dataIndex: 'nextSessionsCount',
		key: 'nextSessionsCount',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{/* {item?.nextSessionsCount || 0} */}
				{item?.nextSession?.startDateTime
					? moment(item?.nextSession?.startDateTime).format('Do MMMM YYYY, hh:mm a')
					: 'TBC'}
			</Text>
		),
	},
	{
		title: 'Days to Expiry',
		dataIndex: 'requestedAt1',
		key: 'requestedAt',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{item?.requestedAt
					? getExpiryDays(item?.requestedAt, item?.status)
					: 'N/A'}
			</Text>
		),
	},
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,

		render: (_index: any, item: any) => {
			const viewButton = (
				<Link to={`/admin/connections/view/${item?._id}?previousPage=/admin/connections`}>
					<ButtonActions type="view" />
				</Link>
			);

			const brokeButton = <ButtonActions type="break" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton}{' '}
					{item?.status !== 'broken' &&
						item?.status !== 'expired' &&
						item?.coachee?.organization &&
						brokeButton}
				</Flex>
			);
		},
	},
];

export const AdminConnectionsList: FC<ConnectionsListProps> = (_props: ConnectionsListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({ statuses: 'all' });
	const [selectedRow, setSelectedRows]: [any[], any] = useState<any>([]);

	const [connectionDetails, setConnectionDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const [breakConnection, setBreakConnection]: any = useState(false);
	const [askBreakConfirmation, setAskBreakConfirmation] = useState(false);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [tableLoading, setTableLoading]: any = useState(false);

	const {
		state: { list },
		actions: { updateConnection, fetchAllConnections, deleteConnection },
	} = useConnections();

	const {
		state: { list: usersList },
		actions: { fetchUsers },
	} = useUsers();

	const fetchConnectionsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		//query.invitedByCoach = CONNECTION_TYPE.TGC;
		query.page = query.page || 1;
		query.limit = query.limit || 10;
		query.isTgc = true;
		// if (query?.coachee) {
		// 	query['filter[coachee]'] = query?.coachee;
		// 	delete query.coachee;
		// }
		if (query?.statuses === 'all') {
			delete query.statuses;
		}
		setTableLoading(true);
		fetchAllConnections(query, () => {
			setTableLoading(false);
		});
	};

	const { connections, meta } = list;
	const { users } = usersList;

	const onTableChange = useCallback(
		(pageInfo: any, sortInfo: any) => {
			const { columnKey: key, order }: any = sortInfo;
			const { current, pageSize }: any = pageInfo;
			let page = current.toString();
			let sort = searchParams.sort;
			if (key && order) {
				const newSort = `${key}|${order === 'ascend' ? 'ASC' : 'DESC'}`;
				if (sort === newSort) {
					page = current.toString();
				} else {
					page = '1';
					sort = newSort;
				}
			} else if (searchParams.sort) {
				sort = undefined;
				delete searchParams.sort;
				page = '1';
			}
			searchParams.page = page;
			searchParams.limit = pageSize.toString();
			if (sort) {
				searchParams.sort = sort;
			}
			setQuery(searchParams);
			setTimeout(() => {
				fetchConnectionsWithParams();
			}, 500);
		},
		[setQuery, searchParams]
	);

	useEffect(() => {
		fetchConnectionsWithParams();
	}, []);

	useEffect(() => {
		fetchUsers({ all: true });
	}, []);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd) {
			searchParams[key] = `${value}`;
		} else {
			delete searchParams[key];
		}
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

	return (
		<>
			<PageHeader title="Connections" pl="10px">
				<Box display="flex">
					{selectedRow?.length > 0 && (
						<Button
							mr="1.6rem"
							onClick={() => {
								setAskDeleteConfirmation(true);
							}}
						>
							Deactivate
						</Button>
					)}
					{/* <Link to="/admin/connections/create-connection">
						<Button mr="1.6rem">Create Connection</Button>
					</Link> */}
				</Box>
			</PageHeader>

			<BodyContainer bg="white.25">
				<Box
					bg="white.0"
					mb="8rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					border="1px solid #E8EDF2"
				>
					<Table
						dataSource={connections || []}
						rowKey="_id"
						rowSelection={{
							selectedRowKeys: selectedRow,
							onChange: (key) => {
								setSelectedRows(key);
							},
						}}
						columns={columns}
						onChange={(page, filter, sorter) => {
							onTableChange(page, sorter);
						}}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'view') {
										setConnectionDetails(record);
										navigate(
											`/admin/connections/view/${record._id}?previousPage=/admin/connections&previousText=Connections`
										);
										//const url = `/admin/connections/view/${record._id}`;

										// Open in new tab
										//window.open(url, '_blank');
									} else if (target.id === 'delete') {
										setConnectionDetails(record);
									} else if (target.id === 'break') {
										setBreakConnection(true);
										setConnectionDetails(record);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchConnectionsWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Deactivate connections?'}
					message={
						<Text>
							Are you sure you want to delete this{' '}
							{selectedRow ? 'connection' : 'connections'}?
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setConnectionDetails('');
					}}
					onOk={() => {
						deleteConnection(selectedRow, () => {
							setSelectedRows([]);
							fetchConnectionsWithParams();
							setAskDeleteConfirmation(false);
						});
					}}
					onOkText={'Send request'}
				/>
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
							setConnectionDetails('');
						}}
						onOk={() => {
							// updateConnection({ ...connectionDetails, status: 'broken' }, () => {});
							// setBreakConnection(false);
							// setConnectionDetails('');
							setBreakConnection(false);
							setAskBreakConfirmation(true);
						}}
						onOkText={'Break Connection'}
						showDeleteIcon={false}
					/>
				)}

			{askBreakConfirmation && (
				<BreakDeclineReasonsConnection
					title={'Break the connection'}
					submitButtonText={'Break'}
					show={askBreakConfirmation}
					isBreakConnection={true}
					onClose={() => {
						setAskBreakConfirmation(false);
						setConnectionDetails('');
					}}
					onSubmit={(values: any) => {
						updateConnection(
							{
								...connectionDetails,
								...values,
								status: 'broken',
								userType: 'admin',
							},
							() => {
								fetchConnectionsWithParams();
								setAskBreakConfirmation(false);
								setConnectionDetails('');
							}
						);
					}}
				/>
			)}

				<ConnectionsFilters
					usersList={users || []}
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
			{/* )} */}
		</>
	);
};

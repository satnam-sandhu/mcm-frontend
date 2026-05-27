import { FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { isMobile } from 'react-device-detect';

import { Box, Flex, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { ButtonActions } from 'organisms/ButtonActions';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { urlQueryToObj } from 'utils/buildQuery';
import { UsersFilters } from '../UsersFilters';
import moment from 'moment';
import { formatDate } from 'helpers/date-helpers';

import useUsers from '../context/users';

export interface NotMatchingCoachesListProps {}

const columns = [
	{
		title: 'User Name',
		dataIndex: 'userName',
		key: 'userName',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 'auto' : '24%',
		render: (_i: any, item: any) => {
			return (
				<Box className="wordbreak" textTransform="capitalize">
					{item?.userName || 'N/A'}
				</Box>
			);
		},
		fixed: 'left',
	},
	{
		title: isMobile ? (
			<Box>Private Coachees</Box>
		) : (
			<Box>
				Private <br />
				Coachees
			</Box>
		),
		dataIndex: 'privateCoachees',
		key: 'privateCoachees',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.privateCoachees || 0}</Text>,
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.status || "INACTIVE"}</Text>,
	},
	{
		title: 'Sign up date',
		dataIndex: 'signupDate',
		key: 'signupDate',
		sorter: true,
		ellipsis: true,
		width: 150,
		render: (_i: any, item: any) => (
			<Text>
				{/* {moment(item?.signupDate, 'MM DD YYYY').format('L') || 'N/A'} */}
				{item?.signupDate || 'N/A'}
			</Text>
		),
	},
	{
		title: isMobile ? (
			<Box>Scheduled Sessions</Box>
		) : (
			<Box>
				Scheduled <br />
				Sessions
			</Box>
		),
		dataIndex: 'scheduledSessions',
		key: 'scheduledSessions',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.scheduledSessions || 0}</Text>,
	},
	{
		title: isMobile ? (
			<Box>Completed Sessions</Box>
		) : (
			<Box>
				Completed <br />
				Sessions
			</Box>
		),
		dataIndex: 'completedSessions',
		key: 'completedSessions',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.completedSessions || 0}</Text>,
	},
	{
		title: isMobile ? (
			<Box>Sessions using MCP call</Box>
		) : (
			<Box>
				Sessions using <br />
				MCP call
			</Box>
		),
		dataIndex: 'sessionsUsingMCPCall',
		key: 'sessionsUsingMCPCall',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.sessionsUsingMCPCall || 0}</Text> || '',
	},
	{
		title: isMobile ? (
			<Box>Supervision Request</Box>
		) : (
			<Box>
				Supervision <br />
				Request
			</Box>
		),
		dataIndex: 'supervisionRequest',
		key: 'supervisionRequest',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.supervisionRequest || 'No'}</Text>,
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		sorter: true,
		ellipsis: true,
		width: '120px',
		render: (_i: any, item: any) => <Text>{item?.status || 0}</Text> || '',
	},
	{
		title: '',
		dataIndex: 'status1',
		key: 'status1',
		sorter: false,
		ellipsis: false,
		width: '70px',
		fixed: 'right',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link
					to={`/admin/users/view/nonTgcCoaches/${item?._id}?previousPage=/admin/users/not-matching-coaches`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link to={`/admin/users/edit/${item?._id}`}>
					<ButtonActions type="edit" />
				</Link>
			);

			//const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton}
					{/*  {editButton}
					{deleteButton} */}
				</Flex>
			);
		},
	},
];

export const NotMatchingCoachesList: FC<NotMatchingCoachesListProps> = (
	_props: NotMatchingCoachesListProps
) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [tableLoading, setTableLoading]: any = useState(false);
	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [userDetails, setUserDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		state: { adminList },
		actions: { deleteUser, getAdminUsers },
	} = useUsers();

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		// query.list = true;
		query.listType = 'nonTgcCoaches';
		setTableLoading(true);
		getAdminUsers(query, () => {
			setTableLoading(false);
		});
	};

	const { meta, users } = adminList;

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
				fetchUsersWithParams();
			}, 500);
		},
		[setQuery, searchParams]
	);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd && (!value || value?.length > 0)) {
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
		fetchUsersWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	return (
		<>
			<PageHeader title="Users" pl="10px"></PageHeader>
			<BodyContainer bg="white.25">
				<Box
					bg="white.0"
					mb="10rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					//minHeight="100vh"
					border="1px solid #E8EDF2"
				>
					<Table
						dataSource={users || []}
						rowKey="_id"
						// rowSelection={{
						// 	selectedRowKeys: selectedRow,
						// 	onChange: (key) => {
						// 		setSelectedRows(key);
						// 	},
						// }}
						columns={columns}
						onChange={(page, filter, sorter) => {
							onTableChange(page, sorter);
						}}
						//pagination={false}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'delete') {
										setAskDeleteConfirmation(true);
										setUserDetails(record);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchUsersWithParams}
						searchParams={searchParams}
						scroll={{ x: 1700 }}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Delete User?'}
					message={
						<Text>
							Are you sure you wish to delete this user? This action is irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setUserDetails('');
					}}
					onOk={() => {
						deleteUser(userDetails?._id, true, fetchUsersWithParams);
						setAskDeleteConfirmation(false);
						setUserDetails('');
					}}
					onOkText={'Delete'}
				/>

				<UsersFilters
					initialValues={appliedFilter}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
					tab="nonMatchingCoaches"
				/>
			</BodyContainer>
		</>
	);
};

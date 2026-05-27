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

export interface CoacheesListProps { }

const columns = [
	{
		title: 'User Name',
		dataIndex: 'userName',
		key: 'userName',
		sorter: true,
		ellipsis: true,
		fixed: isMobile ? false : 'left',
		width: isMobile ? 140 : 200,
		render: (_i: any, item: any) => {
			return (
				<Box className="wordbreak" textTransform="capitalize">
					<Link
						to={`/admin/connections?statuses=all&page=1&coachee=${item?._id}`}
					>
						{item?.userName || 'N/A'}
					</Link>
				</Box>
			);
		},
	},
	{
		title: 'Sign up date',
		dataIndex: 'signupDate',
		key: 'signupDate',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 130 : 150,
		render: (_i: any, item: any) => (
			<Text>
				{/* {moment(item?.signupDate, 'MM DD YYYY').format('L') || 'N/A'} */}
				{/* {formatDate(item?.signupDate) || 'N/A'} */}
				{item?.signupDate || 'N/A'}
			</Text>
		),
	},
	{
		title: 'Organisation',
		dataIndex: 'organization',
		key: 'organization',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 140 : 180,
		render: (_i: any, item: any) => (
			<Text className="wordbreak">{item?.organization || 'N/A'}</Text>
		),
	},
	{
		title: 'Coach',
		dataIndex: 'coach',
		key: 'coach',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 140 : 180,
		render: (_i: any, item: any) =>
			<Text className="wordbreak">{item?.coach || 'N/A'}</Text> || '',
	},
	{
		title: 'Sessions',
		dataIndex: 'sessions',
		key: 'sessions',
		sorter: false,
		ellipsis: true,
		width: isMobile ? 100 : 120,
		render: (_i: any, item: any) => <Text>{item?.sessions || 'N/A'}</Text> || '',
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 110 : 130,
		render: (_i: any, item: any) => <Text>{item?.status || 'N/A'}</Text> || '',
	},
	{
		title: isMobile ? (
			<Box>Connection Status</Box>
		) : (
			<Box>
				Connection <br />
				Status
			</Box>
		),
		dataIndex: 'connectionStatus',
		key: 'connectionStatus',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 140 : 160,
		render: (_i: any, item: any) => <Text>{item?.connectionStatus || 'N/A'}</Text> || '',
	},
	{
		title: 'Feedback',
		dataIndex: 'feedback',
		key: 'feedback',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 100 : 120,
		render: (_i: any, item: any) =>
			(
				<Text>
					{Number(item?.feedback)
						? item?.feedback?.toFixed('2')
						: item?.feedback || 'N/A'}
				</Text>
			) || '',
	},
	{
		title: 'Completed Profile',
		dataIndex: 'completedProfile',
		key: 'completedProfile',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 150 : 170,
		render: (_i: any, item: any) => <Text>{item?.completedProfile || 'N/A'}</Text> || '',
	},
	{
		title: 'Broken Connections',
		dataIndex: 'brokenConnections',
		key: 'brokenConnections',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 150 : 180,
		render: (_i: any, item: any) => <Text>{item?.brokenConnections?.length || 0}</Text> || '',
	},
	{
		title: '',
		dataIndex: '',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: isMobile ? 60 : 70,
		fixed: isMobile ? false : 'right',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link
					to={`/admin/users/view/coachees/${item?._id}?previousPage=/admin/users/coachees`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link to={`/admin/users/edit/${item?._id}`}>
					<ButtonActions type="edit" />
				</Link>
			);

			const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton}
					{/* {editButton}
					{deleteButton} */}
				</Flex>
			);
		},
	},
];

export const CoacheesList: FC<CoacheesListProps> = (_props: CoacheesListProps) => {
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
		query.listType = 'coachees';

		if (query?.isAdvancedCoach === 'yes') {
			query.isAdvancedCoach = true;
		} else {
			delete query.isAdvancedCoach;
		}
		if (query?.availablity === 'yes') {
			query.availablity = true;
		} else {
			delete query.availablity;
		}
		setTableLoading(true);
		getAdminUsers(query, () => {
			setTableLoading(false);
		});
	};

	const { users, meta } = adminList;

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
		[setQuery, searchParams, fetchUsersWithParams]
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
					overflowX="auto"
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
					scroll={{ x: isMobile ? 1300 : 1600 }}
					onChange={(page, filter, sorter) => {
						onTableChange(page, sorter);
					}}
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
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
					tab="coachee"
				/>
			</BodyContainer>
		</>
	);
};

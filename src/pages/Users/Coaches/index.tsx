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
import useUsers from '../context/users';
import { formatDate } from 'helpers/date-helpers';

export interface CoachesListProps {}

const columns = [
	{
		title: 'User Name',
		dataIndex: 'userName',
		key: 'userName',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 140 : 200,
		render: (_i: any, item: any) => {
			return (
				<Box className="wordbreak" textTransform="capitalize">
					{item?.userName || 'N/A'}
				</Box>
			);
		},
		fixed: isMobile ? false : 'left',
	},
	{
		title: 'Sign up date',
		dataIndex: 'signupDate',
		key: 'signupDate',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 130 : 150,
		render: (_i: any, item: any) => <Text>{item?.signupDate || 'N/A'}</Text>,
	},
	{
		title: isMobile ? (
			<Box>ilable</Box>
		) : (
			<Box>
				Matching <br />
				Available
			</Box>
		),
		dataIndex: 'matchingAvailable',
		key: 'matchingAvailable',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 130 : 150,
		render: (_i: any, item: any) => <Text>{item?.matchingAvailable || 0} </Text>,
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 110 : 130,
		render: (_i: any, item: any) => <Text>{item?.status || "INACTIVE"}</Text>,
	},
	{
		title: 'Availability',
		dataIndex: 'availability',
		key: 'availability',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 110 : 130,
		render: (_i: any, item: any) => <Text>{item?.availability || 0} </Text>,
	},
	{
		title: 'Capacity',
		dataIndex: 'capacity',
		key: 'capacity',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 100 : 120,
		render: (_i: any, item: any) => <Text>{item?.capacity || 0}</Text>,
	},
	{
		title: isMobile ? (
			<Box>Matched Coachees</Box>
		) : (
			<Box>
				Matched <br />
				Coachees
			</Box>
		),
		dataIndex: 'matchedCoachees',
		key: 'matchedCoachees',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 130 : 150,
		render: (_i: any, item: any) => <Text>{item?.matchedCoachees || 0}</Text>,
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
		width: isMobile ? 130 : 150,
		render: (_i: any, item: any) => <Text>{item?.privateCoachees || 0}</Text>,
	},
	{
		title: isMobile ? (
			<Box>Profile Completed</Box>
		) : (
			<Box>
				Profile <br />
				Completed
			</Box>
		),
		dataIndex: 'profileCompleted',
		key: 'profileCompleted',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 140 : 160,
		render: (_i: any, item: any) => <Text>{item?.profileCompleted || 'N/A'}</Text>,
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
		width: isMobile ? 150 : 170,
		render: (_i: any, item: any) => <Text>{item?.supervisionRequest || 'No'}</Text>,
	},
	{
		title: 'Verified',
		dataIndex: 'verified',
		key: 'verified',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 100 : 120,
		render: (_i: any, item: any) => <Text>{item?.verified || 'N/A'}</Text>,
	},
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		fixed: isMobile ? false : 'right',
		width: isMobile ? 60 : 80,
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link to={`/admin/users/view/tgcCoaches/${item?._id}?previousPage=/admin/users`}>
					<ButtonActions type="view" />
				</Link>
			);

			// const editButton = (
			// 	<Link to={`/admin/users/edit/${item?._id}`}>
			// 		<ButtonActions type="edit" />
			// 	</Link>
			// );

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

export const CoachesList: FC<CoachesListProps> = (_props: CoachesListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [tableLoading, setTableLoading]: any = useState(false);
	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [schoolDetails, setUserDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		state: { adminList },
		actions: { deleteUser, getAdminUsers },
	} = useUsers();

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		// query.list = true;
		query.listType = 'tgcCoaches';

		if (query?.isAdvancedCoach === 'yes') {
			query.isAdvancedCoach = true;
		} else if (query?.isAdvancedCoach === 'no') {
			query.isAdvancedCoach = false;
		} else {
			delete query.isAdvancedCoach;
		}

		// if (query?.availability) {
		// 	if (query?.availability === 'yes') {
		// 		query.availability = `matchingAvailable|DESC`;
		// 	} else if (query?.availability === 'no') {
		// 		query.availability = `matchingAvailable|ASC`;
		// 	}
		// }
		if (query?.availablity === 'yes') {
			query.availablity = true;
		} else {
			delete query.availablity;
		}

		setTableLoading(true);
		//query.profileComplete = true;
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
		[setQuery, searchParams, fetchUsersWithParams]
	);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd && value !== undefined && value !== null && value !== '') {
			// Handle arrays and single values
			if (Array.isArray(value)) {
				if (value.length > 0) {
					searchParams[key] = `${value}`;
				} else {
					delete searchParams[key];
				}
			} else {
				searchParams[key] = `${value}`;
			}
		} else {
			delete searchParams[key];
		}
		searchParams['page'] = '1';
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) => {
			const value = appliedFilter[key];
			addOrRemoveFilterParam(true, key, value);
		});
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
					scroll={{ x: isMobile ? 1400 : 1800 }}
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
						deleteUser(schoolDetails?._id, true, fetchUsersWithParams);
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
					tab="coache"
				/>
			</BodyContainer>
		</>
	);
};

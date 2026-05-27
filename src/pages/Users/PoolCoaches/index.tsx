import { FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { urlQueryToObj } from 'utils/buildQuery';
import { UsersFilters } from '../UsersFilters';

import useUsers from '../context/users';

export interface PoolCoachesListProps {}

const columns = [
	{
		title: 'Pool Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => {
			return <Text className="wordbreak">{item?.name || 'N/A'}</Text>;
		},
	},
	{
		title: 'Description',
		dataIndex: 'description',
		key: 'description',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text className="wordbreak">{item?.description || 'N/A'}</Text>
		),
	},
	{
		title: 'No of Coaches',
		dataIndex: 'coaches',
		key: 'coaches',
		sorter: false,
		ellipsis: true,
		width: '150px',
		render: (_i: any, item: any) => <Text>{item?.coaches?.length || 'N/A'}</Text>,
	},
	// {
	// 	title: 'Applied Filters',
	// 	dataIndex: 'filters',
	// 	key: 'filters',
	// 	sorter: false,
	// 	ellipsis: true,
	// 	render: (_i: any, item: any) => <Box display="flex">
	// 		{
	// 			Object.values(item?.filters)?.map((values: any) => {
	// 				return values?.map((obj: any) => (
	// 					<Tag style={{borderRadius:'5px', borderColor:"#E5E7EB", background:"#E5E7EB"}}>{obj?.label || obj?.name}</Tag>
	// 				))
	// 			})
	// 		}
	// 	</Box>,
	// },
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '135px',
		fixed: 'right',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link
					to={`/admin/users/pool-of-coaches/view/${item?._id}?previousPage=/admin/users/pool-of-coaches`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link
					to={`/admin/users/pool-of-coaches/edit/${item?._id}?previousPage=/admin/users/pool-of-coaches`}
				>
					<ButtonActions type="edit" />
				</Link>
			);

			const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton} {editButton} {deleteButton}
				</Flex>
			);
		},
	},
];

export const PoolCoachesList: FC<PoolCoachesListProps> = (_props: PoolCoachesListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();
	const [tableLoading, setTableLoading]: any = useState(false);
	const [appliedFilter, setAppliedFilters]: any = useState({
		sort: 'createdAt|DESC',
	});
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [userDetails, setUserDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		state: { poolList },
		actions: { deletePool, getPools },
	} = useUsers();

	const { pools, meta } = poolList;

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.page = query.page || 1;
		setTableLoading(true);
		getPools(query, () => {
			setTableLoading(false);
		});
	};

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
			<PageHeader title="Users" pl="10px">
				<Box
					display="flex"
					flexDirection={{
						md: 'row',
						xs: 'column',
					}}
				>
					<Link to="add">
						<Button>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Create Pool of
								Coaches
							</Flex>
						</Button>
					</Link>
				</Box>
			</PageHeader>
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
						dataSource={pools || []}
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
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Deactivate Pool?'}
					message={
						<Text>Are you sure you wish to deactivate this pool of Coaches?.</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setUserDetails('');
					}}
					onOk={() => {
						deletePool(userDetails?._id, fetchUsersWithParams);
						setAskDeleteConfirmation(false);
						setUserDetails('');
					}}
					onOkText={'Deactivate'}
				/>

				<UsersFilters
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
					tab="poolOfCoaches"
					// schoolsList={schoolsList}
					// organizationsList={organizationsList}
				/>
			</BodyContainer>
		</>
	);
};

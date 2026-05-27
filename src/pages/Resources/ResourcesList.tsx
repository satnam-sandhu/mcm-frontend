import { FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { formatDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { ButtonActions } from 'organisms/ButtonActions';
import useAuth from 'pages/Auth/context/Authentication';
import { EnumKeyFromValue, RESOURCE_STATUS, RESOURCE_TYPES } from 'typings/enums/users';
import { urlQueryToObj } from 'utils/buildQuery';
import { ResourcesFilters } from './ResourcesFilters';
import useSchools from './context/resources';

export interface ResourcesListProps {
	userType: string;
}

export const columns = (userType: string) => {
	let columnsList = [
		{
			title: 'Name',
			dataIndex: 'name',
			key: 'name',
			sorter: true,
			ellipsis: true,
			width: '30%',
			render: (_i: any, item: any) => (
				<Text wordBreak="break-word">
					{item?.template?.title || item?.template?.name || 'N/A'}
				</Text>
			),
		},
		{
			title: 'Type',
			dataIndex: 'type',
			key: 'type',
			sorter: true,
			ellipsis: true,
			//width: '125px',
			render: (_i: any, item: any) =>
				(
					<Text textTransform="capitalize">
						{item?.type === RESOURCE_TYPES.CONTRACT
							? 'Agreement'
							: EnumKeyFromValue(RESOURCE_TYPES, item?.type)?.toLowerCase()}
					</Text>
				) || '',
		},
		{
			title: 'Date',
			dataIndex: 'createdAt',
			key: 'createdAt',
			sorter: true,
			ellipsis: true,
			//width: '200px',
			render: (_i: any, item: any) =>
				<Text>{formatDate(item?.createdAt) || 'N/A'}</Text> || '',
		},
		// {
		// 	title: 'Author',
		// 	dataIndex: 'count',
		// 	key: 'count',
		// 	ellipsis: true,
		// 	width: '200px',
		// 	render: (_i: any, item: any) => <Text>My Coaching Place</Text> || '',
		// },
		{
			title: 'Times Assigned',
			dataIndex: 'status',
			key: 'status',
			ellipsis: true,
			//width: '200px',
			render: (_i: any, item: any) => <Text>{item?.meta?.assignedCount || 0}</Text> || 'N/A',
		},
		{
			title: 'Times Completed',
			dataIndex: 'meta',
			key: 'meta',
			ellipsis: true,
			//width: '200px',
			render: (_i: any, item: any) => <Text>{item?.meta?.completedCount || 0}</Text> || 'N/A',
		},
		{
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			sorter: true,
			ellipsis: true,
			width: '100px',
			render: (_i: any, item: any) =>
				(
					<Text textTransform="capitalize">
						{EnumKeyFromValue(RESOURCE_STATUS, item?.status)?.toLowerCase()}
					</Text>
				) || '',
		},
		{
			title: '',
			dataIndex: 'status',
			key: 'status',
			sorter: false,
			ellipsis: false,
			width: '160px',
			render: (_index: any, item: any) => {
				const addTaskButton = (
					<Link to={`/${userType}/tasks/add?resourceId=${item?._id}&type=${item?.type}`}>
						<ButtonActions type="assign" />
					</Link>
				);

				const viewButton = (
					<Link
						to={`/${userType}/resources/view/${item?._id}?previousPage=/${userType}/resources&previousText=Resources`}
					>
						<ButtonActions type="view" />
					</Link>
				);

				const editButton = (
					<Link to={`/${userType}/resources/edit/${item?._id}`}>
						<ButtonActions type="edit" />
					</Link>
				);

				const deleteButton = <ButtonActions type="delete" />;

				return (
					<Flex style={{ gap: '4px' }} alignItems="center">
						{userType === 'coach' && <>{addTaskButton}</>} {viewButton}{' '}
						{userType === 'admin' &&
							!(
								item?.type === RESOURCE_TYPES.SURVEY ||
								item?.type === RESOURCE_TYPES.CONTRACT
							) && (
								<>
									{editButton} {deleteButton}
								</>
							)}
					</Flex>
				);
			},
		},
	];
	if (userType === 'admin') {
		//delete columnsList[4];
	} else {
		//delete columnsList[3];
		delete columnsList[5];
	}
	return columnsList;
};

export const ResourcesList: FC<ResourcesListProps> = ({
	userType,
	..._props
}: ResourcesListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [isDeleteSingleMode, setDeleteMode] = useState(true);

	const [resourceDetails, setResourceDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [tableLoading, setTableLoading]: any = useState(false);

	const {
		state: { list },
		actions: { deleteResource, fetchAllResources },
	} = useSchools();

	const {
		state: { user },
	} = useAuth();

	const fetchResourcesWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.page = query.page || 1;
		// if (query?.types) {
		// 	query.types = [3, 1];
		// }
		if (userType === 'admin') {
			query.statuses = [RESOURCE_STATUS.DRAFT, RESOURCE_STATUS.PUBLISHED];
		}
		if (userType === 'coach') {
			query.statuses = [RESOURCE_STATUS.PUBLISHED];
		}

		if (userType === 'coach' && user?.school && user?.meta?.schoolCodeVerified) {
			query.school = user?.school?._id || user?.school;
		}
		if (userType === 'coach' && !query?.sort) {
			query.sort = 'createdAt|DESC';
		}
		setTableLoading(true);
		fetchAllResources(query, () => {
			setTableLoading(false);
		});
	};

	const { resources, meta } = list;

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
				fetchResourcesWithParams();
			}, 500);
		},
		[setQuery, searchParams]
	);

	useEffect(() => {
		fetchResourcesWithParams();
	}, []);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd) {
			searchParams[key] = `${value}`;
		} else {
			if (key === 'lastContacted') {
				delete searchParams['lastContactedFrom'];
				delete searchParams['lastContactedTo'];
			} else {
				delete searchParams[key];
			}
		}
		searchParams['page'] = '1';
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) =>
			addOrRemoveFilterParam(appliedFilter[key], key, appliedFilter[key])
		);
		fetchResourcesWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	return (
		<>
			<PageHeader title="Resource Library" pl="10px">
				{userType === 'admin' && (
					<Box display="flex">
						<Link to={`/${userType}/resources/add`}>
							<Button>
								<Flex>
									<Icon name="docplus" width="1.3rem" mr="1.3rem" fill="#FFF" />{' '}
									Add Resource
								</Flex>
							</Button>
						</Link>
					</Box>
				)}
			</PageHeader>
			<BodyContainer bg="white.25">
				<Box
					bg="white.0"
					mb="8rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					//minHeight={{ xs: 'auto', md: 'calc(100vh - 200px)' }}
					border="1px solid #E8EDF2"
				>
					<Table
						dataSource={resources || []}
						rowKey="_id"
						// rowSelection={{
						// 	selectedRowKeys: selectedRow,
						// 	onChange: (key) => {
						// 		setSelectedRows(key);
						// 	},
						// }}
						columns={columns(userType)}
						onChange={(page, filter, sorter) => {
							onTableChange(page, sorter);
						}}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							if (record?.action === 'delete') {
								setResourceDetails(record);
								setAskDeleteConfirmation(true);
							}
							return {
								onClick: (event) => {
									const { target }: any = event;

									if (target.id === 'delete') {
										setDeleteMode(true);
										setAskDeleteConfirmation(true);
										setResourceDetails(record);
									} else {
										//navigate(`/admin/cohorts?schools=${record?._id}`);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchResourcesWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				{askDeleteConfirmation && (
					<AskConfirmation
						title={'Delete Resource?'}
						message={
							<Text>
								Are you sure you wish to delete this resource? This action is
								irreversible.
							</Text>
						}
						visible={askDeleteConfirmation}
						onClose={() => {
							setAskDeleteConfirmation(false);
							setResourceDetails('');
						}}
						onOk={() => {
							deleteResource(
								isDeleteSingleMode ? resourceDetails?._id : [],
								isDeleteSingleMode,
								fetchResourcesWithParams
							);
							setAskDeleteConfirmation(false);
							setResourceDetails('');
						}}
						onOkText={'Delete'}
					/>
				)}

				<ResourcesFilters
					userType={userType}
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

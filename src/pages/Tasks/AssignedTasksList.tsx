import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { TasksFilters } from './TasksFilters';

import { formatDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { urlQueryToObj } from 'utils/buildQuery';

import useAuth from 'pages/Auth/context/Authentication';
import { EnumKeyFromValue, TASK_STATUS, TASK_TYPES } from 'typings/enums/users';
import usetasks from './context/tasks';

export interface AssignedTasksListProps {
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
			render: (_i: any, item: any) => (
				<Text>
					{item?.name ||
						item?.resource?.template?.name ||
						item?.resource?.template?.title ||
						item?.title ||
						'N/A'}
				</Text>
			),
		},
		{
			title: 'Type',
			dataIndex: 'type',
			key: 'type',
			sorter: true,
			ellipsis: true,
			render: (_i: any, item: any) => (
				<Text textTransform="capitalize">
					{TASK_TYPES.CONTRACT === item?.type
						? 'Agreement'
						: EnumKeyFromValue(TASK_TYPES, item?.type)?.toLowerCase()}
				</Text>
			),
		},
		{
			title: 'Assigned to',
			dataIndex: 'assignee',
			key: 'assignee',
			sorter: true,
			ellipsis: true,
			render: (_i: any, item: any) =>
				(
					<Text>
						{`${item?.assignee?.firstName} ${item?.assignee?.lastName}` || 'N/A'}
					</Text>
				) || '',
		},
		{
			title: 'Due date',
			dataIndex: 'dueDate',
			key: 'dueDate',
			sorter: true,
			ellipsis: true,
			render: (_i: any, item: any) => <Text>{formatDate(item?.dueDate) || 'N/A'}</Text>,
		},
		{
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			sorter: true,
			ellipsis: true,
			render: (_i: any, item: any) => (
				<Text textTransform="capitalize">
					{item?.status === TASK_STATUS.SIGNED_AND_COMPLETED
						? 'Completed'
						: EnumKeyFromValue(TASK_STATUS, item?.status)
								?.toLowerCase()
								?.replace('_', '')}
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
					<Link
						to={`/${userType}/tasks/view/${item?._id}?previousPage=/${userType}/tasks/assigned-tasks&previousText=Tasks`}
					>
						<ButtonActions type="view" />
					</Link>
				);

				const editButton = (
					<Link
						to={`/${userType}/tasks/edit/${item?._id}?previousPage=/${userType}/tasks/assigned-tasks&previousText=Tasks`}
					>
						<ButtonActions type="edit" />
					</Link>
				);

				const deleteButton = <ButtonActions type="delete" />;

				return (
					<Flex style={{ gap: '4px' }} alignItems="center">
						{viewButton}
						{item?.type !== 'contract' ||
						(item?.type === 'contract' && item?.status !== 'completed')
							? editButton
							: null}

						{deleteButton}
					</Flex>
				);
			},
		},
	];

	return columnsList;
};

export const AssignedTasksList: FC<AssignedTasksListProps> = ({
	userType,
	..._props
}: AssignedTasksListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [loading, setLoading] = useState(false);

	const [taskDetails, setTaskDetails]: any = useState();
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const { visible } = useVisibleState(false);

	const {
		state: { list },
		actions: { deleteTask, fetchAllTasks },
	} = usetasks();

	const {
		state: { user },
	} = useAuth();

	const fetchTasksWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);

		if (!query?.types) {
			delete query.types;
		}
		if (!query?.statuses) {
			query.statuses = [
				TASK_STATUS.TO_DO,
				TASK_STATUS.IN_PROGRESS,
				TASK_STATUS.COMPLETED,
				TASK_STATUS.SHARED,
				TASK_STATUS.SIGNED_AND_COMPLETED,
			];
		} else {
			if (query?.statuses?.includes('3')) {
				query.statuses = query?.statuses?.concat(',5');
			}
		}

		query.page = query.page || 1;
		query.assignor = user?._id;
		query.pageName = 'assigned'; // we don't have pageName as users in backend so we are using reports value, to get all users

		setLoading(true);
		fetchAllTasks(query, () => {
			setLoading(false);
		});
	};

	let { meta } = list;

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
				fetchTasksWithParams();
			}, 500);
		},
		[setQuery, searchParams]
	);

	useEffect(() => {
		fetchTasksWithParams();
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
		fetchTasksWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	let filterValues = {
		...appliedFilter,
		...searchParams,
	};

	return (
		<>
			<PageHeader title="Assigned tasks" pl="10px">
				<Box display="flex">
					{selectedRow?.length > 0 && (
						<Button
							variant="secondary"
							px="20px"
							py="9px"
							fontFamily="semibold"
							mr="1.6rem"
							onClick={() => {
								setDeleteMode(false);
								setAskDeleteConfirmation(true);
							}}
						>
							Delete
						</Button>
					)}
					<Link to={`/coach/tasks/add?previousPage=/coach/tasks/assigned-tasks`}>
						<Button
							px="20px"
							py="9px"
							fontFamily="semibold"
							//disabled={selectedRow?.length !== 0}
						>
							<Flex>
								<Icon name="tickCicle" width="2rem" fill="#FFF" />{' '}
								<Text ml="1rem">Assign task</Text>
							</Flex>
						</Button>
					</Link>
				</Box>
			</PageHeader>

			{!loading &&
			list?.tasks?.length === 0 &&
			list?.meta?.total === 0 &&
			!searchParams?.type ? (
				<>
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
								No tasks assigned to other users yet
							</Text>
							<Text fontSize="16px" mb="1.6rem">
								You’ll be able to see progress on assigned tasks here.
							</Text>

							<Link to={`/coach/tasks/add`}>
								<Button
									variant="secondary"
									cursor="pointer"
									px="11px"
									height="38px"
									color="primary.200"
								>
									<Flex>
										<Icon name="tickCicle" width="2rem" />{' '}
										<Text ml="1rem">Assign task</Text>
									</Flex>
								</Button>
							</Link>
						</>
					</Flex>
					<TasksFilters
						initialValues={filterValues}
						onFilter={(values: any) => {
							setAppliedFilters({ ...appliedFilter, ...values });
						}}
					/>
				</>
			) : (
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
							dataSource={list?.tasks || []}
							rowKey="_id"
							rowSelection={{
								selectedRowKeys: selectedRow,
								onChange: (key) => {
									setSelectedRows(key);
								},
							}}
							columns={columns(userType)}
							onChange={(page, filter, sorter) => {
								onTableChange(page, sorter);
							}}
							//pagination={false}
							rowClassName="mcp-table-row"
							onRow={(record: any, rowIndex) => {
								if (record?.action === 'delete') {
									setDeleteMode(true);
									setAskDeleteConfirmation(true);
									setTaskDetails(record);
								}
								return {
									onClick: (event) => {
										const { target }: any = event;
										if (target.id === 'view-details') {
											setTaskDetails(record);
											navigate(`/coach/users/${record._id}`);
										} else if (target.id === 'delete') {
											setDeleteMode(true);
											setAskDeleteConfirmation(true);
											setTaskDetails(record);
										}
									},
								};
							}}
							meta={meta}
							pageOnChange={fetchTasksWithParams}
							searchParams={searchParams}
							loading={loading}
						/>
					</Box>

					<AskConfirmation
						title={'Delete Task?'}
						message={<Text>Are you sure you want to delete this task?</Text>}
						visible={askDeleteConfirmation}
						onClose={() => {
							setAskDeleteConfirmation(false);
							setTaskDetails('');
						}}
						onOk={() => {
							deleteTask(
								isDeleteSingleMode ? [taskDetails?._id] : selectedRow,
								fetchTasksWithParams
							);
							setAskDeleteConfirmation(false);
							setTaskDetails('');
						}}
						onOkText={'Delete'}
					/>

					<TasksFilters
						initialValues={filterValues}
						onFilter={(values: any) => {
							setAppliedFilters({ ...appliedFilter, ...values });
						}}
					/>
				</BodyContainer>
			)}
		</>
	);
};

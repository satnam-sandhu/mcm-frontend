import { FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';

import { formatDate } from 'helpers/date-helpers';
import { TasksFilters } from './TasksFilters';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { urlQueryToObj } from 'utils/buildQuery';

import useAuth from 'pages/Auth/context/Authentication';
import { EnumKeyFromValue, TASK_STATUS, TASK_TYPES } from 'typings/enums/users';
import useTasks from './context/tasks';

export interface TasksListProps {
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
					{/* {item?.type === 'contract' ? 'Agreement' : item?.type || 'N/A'} */}
					{/* {EnumKeyFromValue(TASK_TYPES, item?.type).toLowerCase()} */}
					{TASK_TYPES.CONTRACT === item?.type
						? 'Agreement'
						: EnumKeyFromValue(TASK_TYPES, item?.type)?.toLowerCase()}
				</Text>
			),
		},
		{
			title: 'Assigned by',
			dataIndex: 'assignee',
			key: 'assignee',
			sorter: true,
			ellipsis: true,
			render: (_i: any, item: any) =>
				(
					<Text>
						{`${
							userType === 'coachee'
								? item?.assignor?.firstName
								: item?.assignee?.firstName
						} ${
							userType === 'coachee'
								? item?.assignor?.lastName
								: item?.assignee?.lastName
						}` || 'N/A'}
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
								?.replace('_', ' ')}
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
						to={`/${userType}/tasks/view/${item?._id}?previousPage=/${userType}/tasks&previousText=Tasks`}
					>
						<ButtonActions type="view" />
					</Link>
				);

				const editButton = (
					<Link to={`/${userType}/tasks/edit/${item?._id}`}>
						<ButtonActions type="edit" />
					</Link>
				);

				const deleteButton = <ButtonActions type="delete" />;

				return (
					<Flex style={{ gap: '4px' }} alignItems="center">
						{viewButton}{' '}
						{userType === 'coach' && (
							<>
								{editButton} {deleteButton}
							</>
						)}
					</Flex>
				);
			},
		},
	];

	return columnsList;
};

export const TasksList: FC<TasksListProps> = ({ userType, ..._props }: TasksListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const [schoolDetails, setSchoolDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [tableLoading, setTableLoading] = useState(false);

	const {
		state: { user, notifications },
	} = useAuth();

	const {
		state: { list },
		actions: { deleteTask, fetchAllTasks },
	} = useTasks();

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
		query.assignee = user?._id;
		query.list = true;
		query.pageName = 'yours';
		setTableLoading(true);
		fetchAllTasks(query, () => {
			setTableLoading(false);
		});
	};

	const { tasks, meta } = list;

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
	}, [notifications?.taskCount]);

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

	return (
		<>
			<PageHeader title="Your tasks" pl="10px">
				{userType === 'coach' && (
					<Box display="flex">
						{selectedRow?.length > 0 && (
							<Button
								mr="1.6rem"
								onClick={() => {
									setDeleteMode(false);
									setAskDeleteConfirmation(true);
								}}
							>
								Delete
							</Button>
						)}
						<Link to="/coach/tasks/add">
							<Button
							//disabled={selectedRow?.length !== 0}
							>
								<Flex>
									<Icon name="tickCicle" width="2rem" fill="#FFF" mr="1rem" /> New
									task
								</Flex>
							</Button>
						</Link>
					</Box>
				)}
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
						dataSource={tasks || []}
						rowKey="_id"
						rowSelection={
							userType === 'coach'
								? {
										selectedRowKeys: selectedRow,
										onChange: (key) => {
											setSelectedRows(key);
										},
								  }
								: undefined
						}
						columns={columns(userType)}
						onChange={(page, filter, sorter) => {
							onTableChange(page, sorter);
						}}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							if (record?.action === 'delete') {
								setDeleteMode(true);
								setAskDeleteConfirmation(true);
								setSchoolDetails(record);
							}
							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'delete') {
										setDeleteMode(true);
										setAskDeleteConfirmation(true);
										setSchoolDetails(record);
									} else {
										// if (record.status > 1 && !isEmpty(record.user)) {
										// 	navigate(`/coach/users/${record._id}`);
										// }
										//navigate(`/admin/cohorts?schools=${record?._id}`);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchTasksWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Delete Tasks?'}
					message={
						<Text>
							Are you sure you want to delete this{' '}
							{isDeleteSingleMode ? 'task' : 'tasks'}?
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setSchoolDetails('');
					}}
					onOk={() => {
						deleteTask(
							isDeleteSingleMode ? [schoolDetails?._id] : selectedRow,
							fetchTasksWithParams
						);
						setAskDeleteConfirmation(false);
						setSchoolDetails('');
					}}
					onOkText={'Delete'}
				/>

				<TasksFilters
					initialValues={appliedFilter}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

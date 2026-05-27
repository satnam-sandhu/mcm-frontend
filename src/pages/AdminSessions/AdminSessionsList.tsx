import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { Box, Flex, Table, Text } from 'atoms';
import { AskConfirmation } from 'molecules/AskConfirmation';
import BodyContainer from 'molecules/BodyContainer';
import PageHeader from 'molecules/PageHeader';
import { ButtonActions } from 'organisms/ButtonActions';
import { SessionsFilters } from './SessionsFilters';

import { formatDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { urlQueryToObj } from 'utils/buildQuery';

import useSessions from 'pages/Session/context/sessions';
import useUsers from 'pages/Users/context/users';
import { getSessionTypes } from '../Session/services';

export interface SessionsListProps {}

const columns = [
	{
		title: 'Coach',
		dataIndex: 'coach',
		key: 'coach',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => {
			return `${item?.coach?.firstName || 'N/A'} ${item?.coach?.lastName || ''}`;
		},
	},
	{
		title: 'Coachee',
		dataIndex: 'coachee',
		key: 'coachee',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => {
			return `${item?.coachee?.firstName || 'N/A'} ${item?.coachee?.lastName || ''}`;
		},
	},
	{
		title: 'Date',
		dataIndex: 'startDateTime',
		key: 'startDateTime',
		sorter: true,
		ellipsis: true,
		width: '140px',
		render: (_i: any, item: any) => (
			<Text>{item?.startDateTime ? formatDate(item?.startDateTime) : 'N/A'}</Text>
		),
	},
	{
		title: 'Session Name',
		dataIndex: 'title',
		key: 'title',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.title || 'N/A'}</Text>,
	},
	{
		title: 'Organisation Name',
		dataIndex: 'coacheeOrganization',
		key: 'coacheeOrganization',
		sorter: false,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.coacheeOrganization?.name || 'N/A'}</Text>,
	},
	{
		title: 'Feedback',
		dataIndex: 'meetingSessionFeedback',
		key: 'meetingSessionFeedback',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text textTransform="capitalize">{item?.meetingSessionFeedback?.rating || 'N/A'}</Text>
		),
	},
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '70px',
		render: (_index: any, item: any) => {
			const viewButton = <ButtonActions type="view" />;

			// const brokeButton = <ButtonActions type="break" />;

			// const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton}
					{/* {brokeButton} */}
				</Flex>
			);
		},
	},
];

export const AdminSessionsList: FC<SessionsListProps> = (_props: SessionsListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [tableLoading, setTableLoading]: any = useState(false);
	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [sessionTypes, setSessionTypes]: any = useState({});
	//const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	//const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [connectionDetails, setConnectionDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const [breakConnection, setBreakConnection]: any = useState(false);

	const {
		state: { list },
		actions: { getSessions },
	} = useSessions();

	const {
		state: { list: usersList },
		actions: { fetchUsers },
	} = useUsers();

	const fetchConnectionsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);

		if (query?.coachee) {
			query['filter[coachee]'] = query?.coachee;
			delete query.coachee;
		}
		if (query?.coach) {
			query['filter[coach]'] = query?.coach;
			delete query.coachee;
		}
		if (query?.sessionType) {
			query['filter[sessionType]'] = query?.sessionType;
			delete query.sessionType;
		}
		if (!query?.sort) {
			query.sort = 'startDateTime|DESC';
		}

		query.connectionTypes = [2, 3];
		setTableLoading(true);
		getSessions(query, () => {
			setTableLoading(false);
		});
	};

	const { sessions, meta } = list;
	const { users } = usersList;

	const onTableChange = useCallback(
		(pageInfo: any, sortInfo: any) => {
			const { columnKey: key, order }: any = sortInfo;
			const { current, pageSize }: any = pageInfo;
			let page = current?.toString();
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
		[setQuery, searchParams, fetchConnectionsWithParams]
	);

	useEffect(
		() => {
			fetchConnectionsWithParams();
			getAllSessionTypes();
		}, // eslint-disable-next-line
		[]
	);

	useEffect(
		() => {
			fetchUsers({ all: true });
		},
		// eslint-disable-next-line
		[]
	);

	const getAllSessionTypes = async () => {
		const types = await getSessionTypes();
		setSessionTypes(types);
	};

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
			<PageHeader title="Sessions" pl="10px">
				<Box display="flex">
					{/* {selectedRow?.length > 0 && (
						<Button
							mr="1.6rem"
							onClick={() => {
								setAskDeleteConfirmation(true);
							}}
						>
							Delete
						</Button>
					)} */}
				</Box>
			</PageHeader>

			<BodyContainer bg="white.25">
				<Box
					bg="white.0"
					mb="10rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					border="1px solid #E8EDF2"
				>
					<Table
						dataSource={sessions || []}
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
							if (record?.action === 'view') {
								navigate(
									`/admin/sessions/view/${record._id}?previousPage=/admin/sessions&previousText=Sessions`
								);
							}
							return {
								onClick: (event) => {
									const { target }: any = event;

									if (target.id === 'view') {
										navigate(
											`/admin/sessions/view/${record._id}?previousPage=/admin/sessions&previousText=Sessions`
										);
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
							setBreakConnection(false);
							setConnectionDetails('');
						}}
						onOkText={'Break Connection'}
						showDeleteIcon={false}
					/>
				)}
				<SessionsFilters
					usersList={users || []}
					sessionTypes={sessionTypes}
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

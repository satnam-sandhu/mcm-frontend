import { List, Switch } from 'antd';
import { isEmpty } from 'lodash';
import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { ButtonActions } from 'organisms/ButtonActions';
import { CohortsFilters } from './CohortsFilters';

import { toUTCDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { urlQueryToObj } from 'utils/buildQuery';

import useSchools from 'pages/Schools/context/schools';
import useCohorts from './context/cohorts';

export interface CohortsListProps {}

const columns = [
	{
		title: 'Cohort Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.name || ''}</Text>,
	},
	{
		title: 'Training Provider',
		dataIndex: 'school',
		key: 'school',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.school?.name || '-'}</Text> || '',
	},
	{
		title: 'Coaches',
		dataIndex: 'coachesCount',
		key: 'coachesCount',
		sorter: true,
		ellipsis: true,
		width: '125px',
		render: (_i: any, item: any) => <Text>{item?.coachesCount || '0'}</Text> || '',
	},
	{
		title: 'Used Codes',
		dataIndex: 'usedCodesCount',
		key: 'usedCodesCount',
		sorter: true,
		ellipsis: true,
		width: '150px',
		render: (_i: any, item: any) => <Text>{item?.usedCodesCount || '0'}</Text> || '',
	},
	{
		title: 'Completed Profile',
		dataIndex: 'completedProfilesCount',
		key: 'completedProfilesCount',
		sorter: true,
		ellipsis: true,
		width: '200px',
		render: (_i: any, item: any) => <Text>{item?.completedProfilesCount || '0'}</Text> || '',
	},
	{
		title: 'Status',
		dataIndex: 'active',
		key: 'active',
		sorter: true,
		ellipsis: true,
		width: '150px',
		render: (e: any, record: any) => {
			return <Switch id="delete" checked={record?.status === 1} onChange={() => {}} />;
		},
	},
	{
		title: 'Actions',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '150px',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link
					to={`/admin/cohorts/view/${item?._id}?previousPage=${encodeURIComponent(
						window.location.href
					)}&previousText=Cohorts`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link
					to={`/admin/cohorts/edit/${item?._id}?previousPage=${encodeURIComponent(
						window.location.href
					)}&previousText=Cohorts`}
				>
					<ButtonActions type="edit" />
				</Link>
			);

			// const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton} {editButton}
					{/* {deleteButton} */}
				</Flex>
			);
		},
	},
];

export const CohortsList: FC<CohortsListProps> = (_props: CohortsListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [cohortDetails, setCohortDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [tableLoading, setTableLoading] = useState(false);

	const [isDeleteSingleMode, setDeleteMode] = useState(true);

	const {
		state: { list },
		actions: { fetchAllCohorts, deleteCohort, updateOne },
	} = useCohorts();

	const {
		state: { list: schoolsList },
		actions: { fetchAllSchools },
	} = useSchools();

	const fetchCohortsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		/**
		 * this list === ture only comes for users table list.
		 * coach will not allow to communicate to supervisor in coach profile,
		 * he can do it only on development profile
		 */
		query.page = query.page || 1;
		if (query?.schools) {
			query.schools = [query?.schools];
		}
		query.statuses = [1, 2];
		setTableLoading(true);
		fetchAllCohorts(query, () => {
			setTableLoading(false);
		});
	};

	const { cohorts, meta } = list;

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
				fetchCohortsWithParams();
			}, 500);
		},
		[setQuery, searchParams, fetchCohortsWithParams]
	);

	useEffect(() => {
		fetchCohortsWithParams();
	}, []);

	useEffect(() => {
		fetchAllSchools({ all: true });
	}, []);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd) {
			if (key === 'lastContacted') {
				searchParams['lastContactedFrom'] = toUTCDate(value[0], 'start');
				searchParams['lastContactedTo'] = toUTCDate(value[1], 'end');
			} else {
				searchParams[key] = `${value}`;
			}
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
		fetchCohortsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible]);

	const loadMore = (
		//!initLoading && !loading ? (
		<div
			style={{
				textAlign: 'center',
				marginTop: 12,
			}}
		>
			<Button
				variant="secondary"
				className="xs"
				//onClick={onLoadMore}
			>
				loading more
			</Button>
		</div>
	);
	//) : null;

	return (
		<>
			<PageHeader title="Cohorts" pl="10px">
				<Box display="flex">
					{selectedRow?.length > 0 && (
						<Button
							mr="1.6rem"
							onClick={() => {
								setDeleteMode(false);
								setAskDeleteConfirmation(true);
							}}
						>
							<Flex>
								<Icon name="deleteIcon" width="1.3rem" mr="1.5rem" /> Delete
							</Flex>
						</Button>
					)}
					<Link to="/admin/cohorts/add">
						<Button
						//disabled={selectedRow?.length !== 0}
						>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Add Cohort
							</Flex>{' '}
						</Button>
					</Link>
				</Box>
			</PageHeader>

			<BodyContainer bg="#E5E5E5" mb="10rem">
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					<Box display={'none'}>
						<List
							className="demo-loadmore-list"
							itemLayout="horizontal"
							loadMore={loadMore}
							dataSource={cohorts}
							renderItem={(item: any) => (
								<List.Item
									actions={[
										<Flex style={{ gap: '8px' }}>
											<Link to={`/admin/cohorts/view/${item?._id}`}>
												<Button
													id="view"
													variant="secondary"
													className="xs"
												>
													View
												</Button>
											</Link>
											<Link to={`/admin/cohorts/edit/${item?._id}`}>
												<Button
													id="view"
													variant="secondary"
													className="xs"
												>
													Edit
												</Button>
											</Link>
											<Button
												id="delete"
												variant="secondary"
												className="xs"
												color="danger.300"
											>
												Delete
											</Button>
										</Flex>,
									]}
								>
									{/* <Skeleton avatar title={false} loading={item?.loading} active>
									<List.Item.Meta
										avatar={<Avatar src={item?.picture?.large} />}
										title={<a href="https://ant.design">{item.name?.last}</a>}
										description="Ant Design, a design language for background applications, is refined by Ant UED Team"
									/> */}
									<Flex px="8px">
										<Box mb="1rem">
											<Box>
												<Text fontFamily="semibold" as="span">
													Name
												</Text>{' '}
												: {item?.name || ''}
											</Box>
											<Box>
												<Text fontFamily="semibold" as="span">
													School
												</Text>{' '}
												: {item?.name || ''}
											</Box>
										</Box>
									</Flex>

									{/* </Skeleton> */}
								</List.Item>
							)}
						/>
					</Box>
					<Table
						dataSource={cohorts || []}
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
							if (record?.action === 'delete') {
								if (record?.status === 1) {
									setDeleteMode(true);
									setAskDeleteConfirmation(true);
									setCohortDetails(record);
								} else {
									updateOne(record?._id, { status: 1 }, () => {
										fetchCohortsWithParams();
									});
								}
							}

							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'delete') {
										if (record?.status === 1) {
											setDeleteMode(true);
											setAskDeleteConfirmation(true);
											setCohortDetails(record);
										} else {
											updateOne(
												record?._id,
												{
													status: 1,
												},
												() => {
													fetchCohortsWithParams();
												}
											);
										}
									} else {
										if (record.status > 1 && !isEmpty(record.user)) {
											navigate(`/coach/users/${record._id}`);
										}
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchCohortsWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Deactivate Cohort?'}
					message={
						<Text>
							Are you sure you wish to deactivate this cohort? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setCohortDetails('');
					}}
					onOk={() => {
						deleteCohort(
							isDeleteSingleMode ? [cohortDetails?._id] : selectedRow,
							() => {
								setSelectedRows([]);
								fetchCohortsWithParams();
								setAskDeleteConfirmation(false);
								setCohortDetails('');
							}
						);
					}}
					onOkText={'Deactivate'}
				/>

				<CohortsFilters
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
					schoolsList={schoolsList}
				/>
			</BodyContainer>
		</>
	);
};

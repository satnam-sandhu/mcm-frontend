import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { Switch } from 'antd';
import { isMobile } from 'react-device-detect';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Flex, Icon, Modal, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { ButtonActions } from 'organisms/ButtonActions';
import { SchoolsFilters } from './SchoolsFilters';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { urlQueryToObj } from 'utils/buildQuery';

import useSchools from './context/schools';

export interface SchoolsListProps {}

const columns = [
	{
		title: 'Training Provider Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		width: isMobile ? 'auto' : '25%',
		render: (_i: any, item: any) => <Text>{item?.name || ''}</Text>,
	},
	{
		title: isMobile ? (
			<Box>Matching Algorithm</Box>
		) : (
			<Box>
				Matching <br />
				Algorithm
			</Box>
		),
		width: isMobile ? 'auto' : '125px',
		dataIndex: 'matchingEligiblity',
		key: 'matchingEligiblity',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) =>
			<Text>{item?.matchingEligiblity ? 'Yes' : 'No'}</Text> || '',
	},
	{
		title: isMobile ? (
			<Box>Advance Coaches</Box>
		) : (
			<Box>
				Advance <br />
				Coaches
			</Box>
		),
		width: isMobile ? 'auto' : '125px',
		dataIndex: 'numberOfAdvancedCoaches',
		key: 'numberOfAdvancedCoaches',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) =>
			<Text>{item?.meta?.numberOfAdvancedCoaches || 0}</Text> || '',
	},
	{
		title: 'Cohorts',
		dataIndex: 'numberOfCohorts',
		key: 'numberOfCohorts',
		sorter: true,
		ellipsis: true,
		width: '130px',
		render: (_i: any, item: any) => <Text>{item?.meta?.numberOfCohorts || 0}</Text> || '',
	},
	{
		title: 'Coaches',
		dataIndex: 'numberOfCoaches',
		key: 'numberOfCoaches',
		sorter: true,
		ellipsis: true,
		width: '130px',
		render: (_i: any, item: any) => <Text>{item?.meta?.numberOfCoaches || 0}</Text> || '',
	},
	{
		title: 'Code',
		dataIndex: 'code',
		key: 'code',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.code || 0}</Text> || '',
	},
	{
		title: 'Free Credits',
		dataIndex: 'numberOfFreeCredits',
		key: 'numberOfFreeCredits',
		sorter: true,
		ellipsis: true,
		width: '150px',
		render: (_i: any, item: any) => <Text>{item?.meta?.numberOfFreeCredits || 0}</Text> || '',
	},
	{
		title: 'Status',
		dataIndex: 'active',
		key: 'active',
		sorter: true,
		ellipsis: true,
		width: '130px',
		render: (e: any, record: any) => {
			return <Switch id="delete" checked={record?.status === 1} onChange={() => {}} />;
		},
	},
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '130px',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link to={`/admin/schools/view/${item?._id}`}>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				// <Link
				// 	to={`/admin/schools/edit/${item?._id}?previousPage=${window.location.href}&previousText=Training Providers`}
				// >
				<ButtonActions type="edit" />
				// </Link>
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

export const SchoolsList: FC<SchoolsListProps> = (_props: SchoolsListProps) => {
	const navigate = useNavigate();
	const searchParams: any = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [showActionAlert, setActionAlert] = useState(false);
	const [isDeleteSingleMode, setDeleteMode] = useState(true);

	const [schoolDetails, setSchoolDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [tableLoading, setTableLoading] = useState(false);

	const {
		state: { list },
		actions: { deleteSchool, fetchAllSchools, updateOne },
	} = useSchools();

	const fetchSchoolsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		/**
		 * this list === ture only comes for users table list.
		 * coach will not allow to communicate to supervisor in coach profile,
		 * he can do it only on development profile
		 */
		query.page = query.page || 1;
		query.statuses = [1, 2];
		//setQuery(query);
		setTableLoading(true);
		fetchAllSchools(query, () => {
			setTableLoading(false);
		});
	};

	const { schools, meta } = list;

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
				fetchSchoolsWithParams();
			}, 1000);
		},
		[setQuery, searchParams]
	);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		searchParams['page'] = '1';
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) =>
			addOrRemoveFilterParam(appliedFilter[key], key, appliedFilter[key])
		);
		fetchSchoolsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	return (
		<>
			<PageHeader title="Training Providers" pl="10px">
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
								<Icon name="deleteIcon" width="1.3rem" mr="1.5rem" /> Deactivate
							</Flex>
						</Button>
					)}
					<Link to="/admin/schools/add">
						<Button disabled={selectedRow?.length !== 0}>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Add Training
								Provider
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
					border="1px solid #E8EDF2"
				>
					<Table
						dataSource={schools || []}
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
									setSchoolDetails(record);
								} else {
									updateOne(record?._id, { status: 1 }, () => {
										fetchSchoolsWithParams();
									});
								}
							}
							return {
								onClick: (event) => {
									event.preventDefault();
									const { target }: any = event;
									if (target.id === 'delete') {
										if (record?.status === 1) {
											setDeleteMode(true);
											setAskDeleteConfirmation(true);
											setSchoolDetails(record);
										} else {
											updateOne(record?._id, { status: 1 }, () => {
												fetchSchoolsWithParams();
											});
										}
									} else if (target.id === 'edit') {
										navigate(
											`/admin/schools/edit/${
												record?._id
											}?previousPage=${encodeURIComponent(
												window.location.href
											)}&previousText=Training Providers`
										);
									} else if (target.id === 'view') {
										navigate(`/admin/schools/view/${record?._id}`);
									} else {
										//navigate(`/admin/cohorts?schools=${record?._id}`);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchSchoolsWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<Modal
					isOpen={showActionAlert}
					onClose={() => setActionAlert(false)}
					minWidthPct={40}
					zIndex={10000}
				>
					<Box p="30px">
						<Flex justifyContent="flex-end" alignItems="center">
							<MemoCloseIcon
								fill="black"
								stroke="black"
								style={{ cursor: 'pointer' }}
								onClick={() => setActionAlert(false)}
							/>
						</Flex>
						<Flex justifyContent="center" alignItems="center">
							<Box>
								<Text
									as="h3"
									fontSize="h1"
									mb="0"
									fontWeight="semibold"
									color="#0C0442"
								>
									Delete User
								</Text>
							</Box>
						</Flex>

						<Flex justifyContent="center" alignItems="center" flexDirection="row">
							<Button
								variant="transparent"
								px="20px"
								border="1px solid"
								borderColor="secondary.50"
								mr="2rem"
								onClick={() => {
									setActionAlert(false);
									setSchoolDetails('');
								}}
							>
								Cancel
							</Button>

							<Button
								variant="secondary"
								px="20px"
								fontSize="h1"
								type="submit"
								onClick={() => {
									setActionAlert(false);
									setAskDeleteConfirmation(true);
								}}
							>
								Next
							</Button>
						</Flex>
					</Box>
				</Modal>

				<AskConfirmation
					title={'Deactivate Training Provider?'}
					message={
						<Text>
							Are you sure you wish to deactivate this Training Provider? This action
							is irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setSchoolDetails('');
					}}
					onOk={() => {
						deleteSchool(
							isDeleteSingleMode ? [schoolDetails?._id] : selectedRow,
							() => {
								setSelectedRows([]);
								fetchSchoolsWithParams();
								setAskDeleteConfirmation(false);
								setSchoolDetails('');
							}
						);
					}}
					onOkText={'Deactivate'}
				/>

				<SchoolsFilters
					initialValues={appliedFilter}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

import { Radio, Space } from 'antd';
import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Flex, Modal, Table, Text } from 'atoms';
import { AskConfirmation } from 'molecules/AskConfirmation';
import BodyContainer from 'molecules/BodyContainer';
import { UsersFilters } from '../UsersFilters';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { urlQueryToObj } from 'utils/buildQuery';

import useUsers from '../context/users';

export interface SupervisorsListProps {}

const columns = [
	{
		title: 'User Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.name || ''}</Text>,
	},
	{
		title: 'Phone Number',
		dataIndex: 'isMatching',
		key: 'isMatching',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.isMatching}</Text> || '',
	},
	{
		title: 'Email Address',
		dataIndex: 'count',
		key: 'count',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.count || 0}</Text> || '',
	},
	{
		title: 'School',
		dataIndex: 'count',
		key: 'count',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.count || 0}</Text> || '',
	},
	{
		title: 'Status',
		dataIndex: 'count',
		key: 'count',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>Active</Text> || '',
	},
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link to={`/admin/users/view/${item?._id}`}>
					<Button id="view" variant="secondary" className="xs">
						View
					</Button>
				</Link>
			);

			const editButton = (
				<Link to={`/admin/users/edit/${item?._id}`}>
					<Button id="edit" variant="secondary" className="xs">
						Edit
					</Button>
				</Link>
			);

			const deleteButton = (
				<Button id="delete" variant="secondary" className="xs" color="danger.300">
					Deactivate
				</Button>
			);

			return (
				<Flex style={{ gap: '8px' }}>
					{viewButton} {editButton} {deleteButton}
				</Flex>
			);
		},
	},
];

export const SupervisorsList: FC<SupervisorsListProps> = (_props: SupervisorsListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [showActionAlert, setActionAlert] = useState(false);
	const [deleteMode, setDeleteMode] = useState('hard');

	const [schoolDetails, setSchoolDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		state: { list },
		actions: { updateOne, deleteUser, fetchUsers },
	} = useUsers();

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		/**
		 * this list === ture only comes for users table list.
		 * coach will not allow to communicate to supervisor in coach profile,
		 * he can do it only on development profile
		 */
		query.list = true;
		query.pageName = 'reports'; // we don't have pageName as users in backend so we are using reports value, to get all users
		fetchUsers(query);
	};

	const { users, meta } = list;

	const onTableChange = useCallback(
		(pageInfo: any, sortInfo: any) => {
			const { columnKey: key, order }: any = sortInfo;
			const { current, pageSize }: any = pageInfo;
			let page = current.toString();
			let sort = searchParams.sort;
			if (key && order) {
				const newSort = `${key}|${order === 'ascend' ? 'asc' : 'desc'}`;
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

	const onChange = (e: any) => {
		setDeleteMode(e.target.value);
	};

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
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
			<BodyContainer bg="white.25">
				<Box
					bg="white.0"
					mb="10rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					//minHeight="100vh"
					border="1px solid #E8EDF2"
					mt="2.4rem"
				>
					<Table
						dataSource={users || []}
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
						// pagination={{
						// 	current: parseInt((searchParams.page || 1).toString()) || 1,
						// 	pageSizeOptions: ['10', '20', '50', '100'],
						// 	showSizeChanger: true,
						// 	defaultPageSize:
						// 		parseInt((searchParams.limit || 10).toString()) || 10,
						// 	total: (meta && meta.total) || 0,
						// 	className: 'mcp-pagination',
						// }}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							return {
								onClick: (event) => {
									const { target }: any = event;
									if (
										target.id === 'send-invite' ||
										target.id === 'resend-invite'
									) {
										updateOne(record._id, { status: 1 }, () => {
											fetchUsersWithParams();
										});
										event.preventDefault();
									} else if (target.id === 'view-details') {
										setSchoolDetails(record);
										navigate(`/coach/users/${record._id}`);
									} else if (target.id === 'delete') {
										setAskDeleteConfirmation(true);
										setSchoolDetails(record);
									} else {
										// if (record.status > 1 && !isEmpty(record.user)) {
										// 	navigate(`/coach/users/${record._id}`);
										// }
										navigate(`/admin/cohorts?schools=${record?._id}`);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchUsersWithParams}
						searchParams={searchParams}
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
						<Flex flexDirection="column" justifyContent="center" alignItems="center">
							<hr
								style={{
									border: 'none',
									height: '1px',
									color: '#DEE4E5',
									backgroundColor: '#DEE4E5',
									width: '75%',
								}}
							/>
							<Text my="15px" fontFamily="Poppins-Regular">
								How do you want to delete user?
							</Text>
							<Text
								as="div"
								mt="15px"
								color="#0C0442"
								mb="3rem"
								fontWeight="semibold"
							>
								<Radio.Group onChange={onChange} value={deleteMode}>
									<Space direction="vertical">
										<Radio value="soft">
											Delete account from coach’s side only
										</Radio>
										<Radio value="hard">
											Delete account from coach’s & client’s side
										</Radio>
									</Space>
								</Radio.Group>
							</Text>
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
					title={'Delete School?'}
					message={
						<Text>
							Are you sure you wish to delete this school? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setSchoolDetails('');
					}}
					onOk={() => {
						deleteUser(schoolDetails?._id, deleteMode, fetchUsersWithParams);
						setAskDeleteConfirmation(false);
						setSchoolDetails('');
					}}
					onOkText={'Delete'}
				/>

				<UsersFilters
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

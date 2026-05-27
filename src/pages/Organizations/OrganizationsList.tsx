import { isEmpty } from 'lodash';
import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { OrganizationsFilters } from './OrganizationsFilters';

import { toUTCDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { EnumKeyFromValue, ORGANIZATION_TYPES } from 'typings/enums/users';
import { urlQueryToObj } from 'utils/buildQuery';

import useOrganizations from './context/organizations';

export interface OrganizationListProps {}

const columns = [
	{
		title: 'Organisation Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.name || ''}</Text>,
	},
	{
		title: 'Number Of Codes',
		dataIndex: 'totalInviteCodes',
		key: 'totalInviteCodes',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.numberOfCodes || 0}</Text> || '',
	},
	{
		title: 'Coachees',
		dataIndex: 'numberOfCoachees',
		key: 'numberOfCoachees',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.numberOfCoachees || 0}</Text> || '',
	},
	{
		title: 'Client Type',
		dataIndex: 'type',
		key: 'type',
		sorter: true,
		ellipsis: true,
		width: '140px',
		render: (_i: any, item: any) =>
			(
				<Text textTransform="capitalize">
					{EnumKeyFromValue(ORGANIZATION_TYPES, item?.type).toLowerCase()}
				</Text>
			) || '',
	},
	{
		title: 'Available Codes',
		dataIndex: 'consumedInviteCodes',
		key: 'consumedInviteCodes',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) =>
			<Text>{item?.numberOfCodes - item?.consumedInviteCodes}</Text> || '',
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
					to={`/admin/organizations/view/${item?._id}?previousPage=/admin/organizations`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link
					to={`/admin/organizations/basic/edit/${item?._id}?previousPage=/admin/organizations`}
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

export const OrganizationsList: FC<OrganizationListProps> = (_props: OrganizationListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [organizationDetails, setOrganizationDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const [tableLoading, setTableLoading]: any = useState(false);

	const {
		state: { list },
		actions: { updateOne, fetchOrganizations, deleteOrganization },
	} = useOrganizations();

	const fetchOrganizationsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.page = query.page || 1;
		setTableLoading(true);
		fetchOrganizations(query, () => {
			setTableLoading(false);
		});
		setSelectedRows([]);
	};
	const { organizations, meta } = list;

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
				fetchOrganizationsWithParams();
			}, 500);
		},
		[setQuery, searchParams, fetchOrganizationsWithParams]
	);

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
		fetchOrganizationsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible]);

	return (
		<>
			<PageHeader title="Organisations" pl="10px">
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
					<Link to="/admin/organizations/basic/add">
						<Button disabled={selectedRow?.length !== 0}>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Add Organisation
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
					<Table
						dataSource={organizations || []}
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
								setOrganizationDetails(record);
								setAskDeleteConfirmation(true);
								setDeleteMode(true);
							}
							return {
								onClick: (event) => {
									const { target }: any = event;
									if (
										target.id === 'send-invite' ||
										target.id === 'resend-invite'
									) {
										updateOne(record._id, { status: 1 }, () => {
											fetchOrganizationsWithParams();
										});
										event.preventDefault();
									} else if (target.id === 'view-details') {
										setOrganizationDetails(record);
									} else if (target.id === 'delete') {
										setDeleteMode(true);
										setAskDeleteConfirmation(true);
										setOrganizationDetails(record);
									} else {
										if (record.status > 1 && !isEmpty(record.user)) {
											navigate(`/coach/users/${record._id}`);
										}
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchOrganizationsWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Delete Organisations?'}
					message={
						<Text>
							Are you sure you wish to delete this organisation? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setOrganizationDetails('');
					}}
					onOk={() => {
						deleteOrganization(
							isDeleteSingleMode ? organizationDetails?._id : selectedRow,
							isDeleteSingleMode,
							fetchOrganizationsWithParams
						);
						setAskDeleteConfirmation(false);
						setOrganizationDetails('');
					}}
					onOkText={'Delete'}
				/>

				<OrganizationsFilters
					initialValues={appliedFilter}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

import { isEmpty } from 'lodash';
import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { isMobile } from 'react-device-detect';

import { Box, Button, Flex, Table, Text } from 'atoms';
import { AskConfirmation } from 'molecules/AskConfirmation';
import BodyContainer from 'molecules/BodyContainer';
import PageHeader from 'molecules/PageHeader';

import { toUTCDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { urlQueryToObj } from 'utils/buildQuery';

import useOrganizations from './context/organizations';

export interface OrganizationListProps {
	organizationId: string;
}

export const columns = (organizationId: string) => [
	{
		title: 'Group Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		fixed: 'left',
		width: isMobile ? 'auto' : '270px',
		render: (_i: any, item: any) => <Text>{item?.name || ''}</Text>,
	},
	{
		title: 'Codes',
		dataIndex: 'numberOfCodes',
		key: 'meta.numberOfCodes',
		sorter: true,
		ellipsis: true,
		width: '150px',
		render: (_i: any, item: any) => <Text>{item?.meta?.numberOfCodes || 0}</Text> || '',
	},
	{
		title: 'Coachees',
		dataIndex: 'numberOfCoachees',
		key: 'numberOfCoachees',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.meta?.numberOfCoachees || 0}</Text> || '',
	},
	{
		title: 'Remaining Codes',
		dataIndex: 'consumedInviteCodes',
		key: 'consumedInviteCodes',
		sorter: true,
		ellipsis: true,
		//width: '140px',
		render: (_i: any, item: any) =>
			<Text>{item?.meta?.numberOfCodes - item?.meta?.consumedInviteCodes}</Text> || '',
	},
	{
		title: 'Session Packages',
		dataIndex: 'sessionPackage',
		key: 'sessionPackage',
		sorter: true,
		ellipsis: true,
		//width: '150px',
		render: (_i: any, item: any) => <Text>{item?.sessionPackage?.label || 'N/A'}</Text> || '',
	},
	{
		title: 'Actions',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '100px',
		fixed: 'right',
		render: (_index: any, item: any) => {
			const editButton = (
				<Link
					to={`/admin/organizations/${organizationId}/codes/edit/${item?._id}?previousPage=/admin/organizations/view/${organizationId}`}
				>
					<ButtonActions type="edit" />
				</Link>
			);

			const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '8px' }}>
					{editButton} {deleteButton}
				</Flex>
			);
		},
	},
];

export const GroupList: FC<OrganizationListProps> = ({
	organizationId,
	..._props
}: OrganizationListProps) => {
	const navigate = useNavigate();

	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [organizationDetails, setOrganizationDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [isDeleteSingleMode, setDeleteMode] = useState(true);

	const {
		state: { organizationGroups },
		actions: { fetchOrganizationGroups, deleteOrganizationGroups },
	} = useOrganizations();

	const fetchOrganizationGroupsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.page = query.page || 1;
		query.organization = organizationId;
		fetchOrganizationGroups(query);
	};
	const { organizationGroups: organizationGroupsList, meta } = organizationGroups;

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
				fetchOrganizationGroupsWithParams();
			}, 500);
		},
		[setQuery, searchParams, fetchOrganizationGroupsWithParams]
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
		fetchOrganizationGroupsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible]);

	return (
		<Box mt="3.5rem">
			<PageHeader title="Group List" pl="10px" fontSize="h4">
				<Box display="flex">
					<Link
						to={`/admin/organizations/${organizationId}/codes/add?previousPage=/admin/organizations/view/${organizationId}`}
					>
						<Button variant="secondary" className="xs">
							<Flex>Add Group</Flex>{' '}
						</Button>
					</Link>
				</Box>
			</PageHeader>
			<BodyContainer bg="#E5E5E5">
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					<Table
						dataSource={organizationGroupsList || []}
						rowKey="_id"
						columns={columns(organizationId)}
						onChange={(page, filter, sorter) => {
							onTableChange(page, sorter);
						}}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'view-details') {
										setOrganizationDetails(record);
									} else if (target.id === 'delete') {
										setDeleteMode(false);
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
						pageOnChange={fetchOrganizationGroupsWithParams}
						searchParams={searchParams}
						scroll={{ x: 1200 }}
					/>
				</Box>

				<AskConfirmation
					title={'Delete Organisation Group?'}
					message={
						<Text>
							Are you sure you wish to delete this organisation group? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setOrganizationDetails('');
					}}
					onOk={() => {
						deleteOrganizationGroups(
							organizationId,
							organizationDetails?._id,
							isDeleteSingleMode,
							fetchOrganizationGroupsWithParams
						);
						setAskDeleteConfirmation(false);
						setOrganizationDetails('');
					}}
					onOkText={'Delete'}
				/>
			</BodyContainer>
		</Box>
	);
};

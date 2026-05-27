import { isEmpty } from 'lodash';
import { FC, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { toast as message } from 'react-toastify';
import _ from 'lodash';

import { Box, Button, Flex, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { CodesFilters } from './CodesFilters';

import { toUTCDate } from 'helpers/date-helpers';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { urlQueryToObj } from 'utils/buildQuery';
import { SendReportOrganizationContact } from './SendReportOrganizationContact';

import useOrganizations from './context/organizations';

export interface CodesListProps {}

const columns = [
	{
		title: 'Code',
		dataIndex: 'code',
		key: 'code',
		sorter: true,
		ellipsis: true,
		fixed: 'left',
		render: (_i: any, item: any) => <Text>{item?.code || 'N/A'}</Text>,
	},
	{
		title: 'Organisation',
		dataIndex: 'organization',
		key: 'organization',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.organization || 'N/A'}</Text>,
	},
	{
		title: 'Coachee Name',
		dataIndex: 'coachee',
		key: 'coachee',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.coachee || 'N/A'}</Text>,
	},
	{
		title: 'Profile Complete',
		dataIndex: 'isProfileCompleted',
		key: 'isProfileCompleted',
		sorter: true,
		ellipsis: true,
		//width: '140px',
		render: (_i: any, item: any) => <Text>{item?.isProfileCompleted}</Text> || '',
	},
	{
		title: 'Registered',
		dataIndex: 'isRegistered',
		key: 'isRegistered',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.isRegistered}</Text> || '',
	},
	{
		title: 'Connection',
		dataIndex: 'connection',
		key: 'connection',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.connection || 'N/A'}</Text>,
	},
	{
		title: 'Coach Name',
		dataIndex: 'coach',
		key: 'coach',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.coach || 'N/A'}</Text>,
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
			const viewButton = (
				<Link
					to={`/admin/organizations/all-codes/view/${item?._id}?previousPage=/admin/organizations/all-codes&previousText=Codes`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			return <Flex style={{ gap: '8px' }}>{viewButton}</Flex>;
		},
	},
];

export const CodesList: FC<CodesListProps> = (_props: CodesListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [selectedObjectRows, setSelectedObjectRows]: [any[], any] = useState([]);

	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [organizationDetails, setOrganizationDetails]: any = useState();
	const { visible } = useVisibleState(false);
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const [showContactsModal, setShowContactsModal] = useState(false);
	const [tableLoading, setTableLoading] = useState(false);

	const {
		state: { allCodes, currentOrganization, admins },
		actions: {
			updateOne,
			getAllCodes,
			deleteOrganization,
			getOne,
			sendReportContactEmail,
			getAdmins,
		},
	} = useOrganizations();

	const getAllCodesWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		if (query.statuses !== undefined) query.redeemed = [query.statuses];
		if (query.organization) query.organization = query.organization;

		query.page = query.page || 1;
		query.limit = query.limit || 100;
		setTableLoading(true);
		getAllCodes(query, () => {
			setTableLoading(false);
		});
		setSelectedRows([]);
	};
	const { codes, meta } = allCodes;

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
				getAllCodesWithParams();
			}, 500);
		},
		[setQuery, searchParams, getAllCodesWithParams]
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
		getAllCodesWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible]);

	useEffect(() => {
		getAdmins();
	}, []);

	return (
		<>
			<PageHeader title="Codes" pl="10px">
				<Box display="flex">
					{selectedObjectRows?.length > 0 &&
						_.uniqBy(selectedObjectRows, 'organization')?.length === 1 && (
							<Button
								mr="1.6rem"
								onClick={() => {
									getOne(selectedObjectRows?.[0]?.organizationId, () => {
										setShowContactsModal(true);
									});
								}}
							>
								<Flex>Send report</Flex>
							</Button>
						)}
				</Box>
			</PageHeader>
			<BodyContainer bg="#E5E5E5" mb="10rem">
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					<Table
						dataSource={codes || []}
						rowKey="_id"
						rowSelection={{
							selectedRowKeys: selectedRow,
							onChange: (key, rows) => {
								setSelectedRows(key);
								setSelectedObjectRows(rows);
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
											getAllCodesWithParams();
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
						pageOnChange={getAllCodesWithParams}
						searchParams={{ ...searchParams, limit: searchParams?.limit || 100 }}
						scroll={{ x: 1800 }}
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
							getAllCodesWithParams
						);
						setAskDeleteConfirmation(false);
						setOrganizationDetails('');
					}}
					onOkText={'Delete'}
				/>

				{showContactsModal && (
					<SendReportOrganizationContact
						contactsList={currentOrganization?.contacts}
						adminsList={admins}
						show={showContactsModal}
						onClose={() => {
							setShowContactsModal(false);
						}}
						//previewAttachement={previewAttachement}
						//params={{}}
						onSubmit={(values: any) => {
							let emailDatas: any = {};

							if (values?.contacts?.length > 0) {
								emailDatas.contacts = values?.contacts;
							}

							if (values?.content) {
								emailDatas.content = values?.content;
							}

							if (values?.subject) {
								emailDatas.subject = values?.subject;
							}

							emailDatas.organizationContacts = values?.contacts || [];

							if (values?.subject && values?.content) {
								sendReportContactEmail(
									{
										organization: currentOrganization?._id,
										codes: selectedRow,
										...emailDatas,
									},
									() => {
										message.success('Email sent successfully');
										setSelectedRows([]);
										setSelectedObjectRows([]);
										setShowContactsModal(false);
									}
								);
							} else {
								message.error('Subject & Content is required');
							}
						}}
						SendToAdmin={(values: any) => {
							let emailDatas: any = {};

							if (values?.contacts?.length > 0) {
								emailDatas.contacts = values?.contacts;
							}

							if (values?.content) {
								emailDatas.content = values?.content;
							}

							if (values?.subject) {
								emailDatas.subject = values?.subject;
							}

							//emailDatas.organizationContacts = values?.contacts || [];

							if (values?.subject && values?.content) {
								sendReportContactEmail(
									{
										...emailDatas,
										organization: currentOrganization?._id,
										codes: selectedRow,
										isAdmin: true,
									},
									() => {
										message.success('Email sent successfully');
										setSelectedRows([]);
										setSelectedObjectRows([]);
										setShowContactsModal(false);
									}
								);
							} else {
								message.error('Subject & Content is required');
							}
						}}
					/>
				)}

				<CodesFilters
					initialValues={{ ...appliedFilter, ...searchParams }}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
					tableLoading={tableLoading}
				/>
			</BodyContainer>
		</>
	);
};

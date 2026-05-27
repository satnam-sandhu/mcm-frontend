import { FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { COUPON_STATUS, COUPON_TYPES, EnumKeyFromValue } from 'typings/enums/users';
import { urlQueryToObj } from 'utils/buildQuery';

import useCoupons from './context/coupons';

export interface TagsListProps {}

const columns = [
	{
		title: 'Discount Code',
		dataIndex: 'code',
		key: 'code',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.code || 'N/A'}</Text>,
	},
	{
		title: 'Discount Type',
		dataIndex: 'type',
		key: 'type',
		sorter: true,
		ellipsis: true,
		width: '150px',
		render: (_i: any, item: any) => (
			<Text textTransform="capitalize">
				{EnumKeyFromValue(COUPON_TYPES, item?.type).toLowerCase()}
			</Text>
		),
	},
	{
		title: 'Discount value',
		dataIndex: 'price',
		key: 'price',
		width: '150px',
		sorter: false,
		ellipsis: true,
		render: (_i: any, item: any) => {
			return item?.type === COUPON_TYPES.FIXED ? item?.price : item?.percent || 'N/A';
		},
	},
	{
		title: 'Allowed number of billing cycles',
		dataIndex: 'numberOfBillingCycles',
		key: 'numberOfBillingCycles',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => {
			return item?.numberOfBillingCycles || 'N/A';
		},
	},
	{
		title: 'Times Used',
		dataIndex: 'redeems',
		key: 'redeems',
		width: '150px',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.redeems}</Text>,
	},
	{
		title: 'Discount Status',
		dataIndex: 'status',
		key: 'status',
		width: '200px',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text textTransform="capitalize">
				{EnumKeyFromValue(COUPON_STATUS, item?.status).toLowerCase()}
			</Text>
		),
	},

	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '150px',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link
					to={`/admin/coupons/view/${item?._id}?previousPage=${encodeURIComponent(
						window.location.href
					)}`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link
					to={`/admin/coupons/edit/${item?._id}?previousPage=${encodeURIComponent(
						window.location.href
					)}`}
				>
					<ButtonActions type="edit" />
				</Link>
			);

			const deleteButton = <ButtonActions type="delete" />;

			return (
				<Flex style={{ gap: '4px' }}>
					{viewButton} {editButton} {deleteButton}
				</Flex>
			);
		},
	},
];

export const CouponsList: FC<TagsListProps> = (_props: TagsListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [couponDetails, setCouponDetails]: any = useState();
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const { visible } = useVisibleState(false);
	const [tableLoading, setTableLoading]: any = useState(false);

	const {
		state: { list },
		actions: { fetchCoupons, deleteCoupon },
	} = useCoupons();

	const fetchCouponsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.list = true;
		setTableLoading(true);
		fetchCoupons(query, () => {
			setTableLoading(false);
		});
	};
	const { tags, meta } = list;

	const onTableChange = useCallback(
		(pageInfo: any, sortInfo: any) => {
			const { columnKey: key, order }: any = sortInfo;
			const { current, pageSize }: any = pageInfo;
			let page = current ? current.toString() : '';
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
			searchParams.limit = pageSize ? pageSize.toString() : pageSize;
			if (sort) {
				searchParams.sort = sort;
			}
			setQuery(searchParams);
			setTimeout(() => {
				fetchCouponsWithParams();
			}, 500);
		},
		[setQuery, searchParams]
	);

	useEffect(() => {
		fetchCouponsWithParams();
	}, []);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd) {
			if (key === 'lastContacted') {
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
		fetchCouponsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible]);

	return (
		<>
			<PageHeader title="Discount code" pl="10px">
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
					<Link to="/admin/coupons/add">
						<Button disabled={selectedRow?.length !== 0}>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Add Discount code
							</Flex>
						</Button>
					</Link>
				</Box>
			</PageHeader>
			<BodyContainer mb="1rem">
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					minHeight={{ xs: 'auto', md: 'calc(100vh - 200px)' }}
				>
					<Table
						dataSource={tags || []}
						rowKey="_id"
						columns={columns}
						onChange={(page, filter, sorter) => {
							onTableChange(page, sorter);
						}}
						rowClassName="mcp-table-row"
						onRow={(record: any, rowIndex) => {
							if (record?.action === 'delete') {
								setDeleteMode(true);
								setAskDeleteConfirmation(true);
								setCouponDetails(record);
							}

							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'delete') {
										setDeleteMode(true);
										setAskDeleteConfirmation(true);
										setCouponDetails(record);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchCouponsWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Delete Coupon?'}
					message={
						<Text>
							Are you sure you wish to delete this coupon? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setCouponDetails('');
					}}
					onOk={() => {
						deleteCoupon(couponDetails, isDeleteSingleMode, fetchCouponsWithParams);
						setAskDeleteConfirmation(false);
						setCouponDetails('');
					}}
					onOkText={'Delete'}
				/>
			</BodyContainer>
		</>
	);
};

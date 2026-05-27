import { FC, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Icon, Table, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import { ButtonActions } from 'organisms/ButtonActions';
import { urlQueryToObj } from 'utils/buildQuery';

import useTags from './context/tags';

export interface TagsListProps {}

const columns = [
	{
		title: 'Tag Name',
		dataIndex: 'name',
		key: 'name',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.name || 'N/A'}</Text>,
	},
	{
		title: 'Description',
		dataIndex: 'description',
		key: 'description',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.description || 'N/A'}</Text> || '',
	},
	{
		title: 'Type',
		dataIndex: 'tagType',
		key: 'tagType',
		sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => {
			return item?.tagType?.name || 'N/A';
		},
	},
	{
		title: '',
		dataIndex: 'status',
		key: 'status',
		sorter: false,
		ellipsis: false,
		width: '100px',
		render: (_index: any, item: any) => {
			const viewButton = (
				<Link
					to={`/admin/tags/view/${item?._id}?previousPage=${encodeURIComponent(
						window.location.href
					)}&previousText=Tags`}
				>
					<ButtonActions type="view" />
				</Link>
			);

			const editButton = (
				<Link
					to={`/admin/tags/edit/${item?._id}?previousPage=${encodeURIComponent(
						window.location.href
					)}&previousText=Tags`}
				>
					<ButtonActions type="edit" />
				</Link>
			);

			return (
				<Flex style={{ gap: '4px' }}>
					{viewButton} {editButton}
				</Flex>
			);
		},
	},
];

export const TagsList: FC<TagsListProps> = (_props: TagsListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [tagDetails, setTagDetails]: any = useState();
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const { visible } = useVisibleState(false);
	const [tableLoading, setTableLoading] = useState(false);

	const {
		state: { list },
		actions: { fetchTags, fetchTagTypes, deleteTag },
	} = useTags();

	const fetchTagsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.list = true;

		query.statuses = [1, 2];
		setTableLoading(true);
		fetchTags(query, () => {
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
				fetchTagsWithParams();
			}, 500);
		},
		[setQuery, searchParams]
	);

	useEffect(() => {
		fetchTagTypes({ all: true });
	}, []);

	useEffect(() => {
		fetchTagsWithParams();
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
		fetchTagsWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible]);

	return (
		<>
			<PageHeader title="Tags" pl="10px">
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
					<Link to="/admin/tags/add">
						<Button
						//disabled={selectedRow?.length !== 0}
						>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Add Tag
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
								setTagDetails(record);
							}

							return {
								onClick: (event) => {
									const { target }: any = event;
									if (target.id === 'delete') {
										setDeleteMode(true);
										setAskDeleteConfirmation(true);
										setTagDetails(record);
									}
								},
							};
						}}
						meta={meta}
						pageOnChange={fetchTagsWithParams}
						searchParams={searchParams}
						loading={tableLoading}
					/>
				</Box>

				<AskConfirmation
					title={'Delete Tag?'}
					message={
						<Text>
							Are you sure you wish to delete this tag? This action is irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setTagDetails('');
					}}
					onOk={() => {
						deleteTag(isDeleteSingleMode ? [tagDetails?._id] : selectedRow, () => {
							fetchTagsWithParams();
							setAskDeleteConfirmation(false);
							setTagDetails('');
						});
					}}
					onOkText={'Delete'}
				/>
			</BodyContainer>
		</>
	);
};

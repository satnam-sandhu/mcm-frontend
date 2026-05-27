import { FC, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box, Button, Flex, Text, Table } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { urlQueryToObj } from 'utils/buildQuery';
import { SchoolForm } from './SchoolForm';
import { ViewSchoolDetails } from './ViewSchoolDetails';

import useSchools from './context/schools';
import useCohorts from 'pages/Cohorts/context/cohorts';

export interface SchoolsDetailProps {}

const columns = [
	{
		title: 'Cohort Name',
		dataIndex: 'name',
		key: 'name',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.name || ''}</Text>,
	},
	// {
	// 	title: 'Training Provider',
	// 	dataIndex: 'school',
	// 	key: 'school',
	// 	//sorter: true,
	// 	ellipsis: true,
	// 	render: (_i: any, item: any) => <Text>{item?.school?.name || '-'}</Text> || '',
	// },
	{
		title: 'Coaches',
		dataIndex: 'coachesCount',
		key: 'coachesCount',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.coachesCount || '0'}</Text> || '',
	},
	{
		title: 'Used Codes',
		dataIndex: 'usedCodesCount',
		key: 'usedCodesCount',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.usedCodesCount || '0'}</Text> || '',
	},
	{
		title: 'Completed Profile',
		dataIndex: 'completedProfilesCount',
		key: 'completedProfilesCount',
		//sorter: true,
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.completedProfilesCount || '0'}</Text> || '',
	},
	// {
	// 	title: 'Status',
	// 	dataIndex: 'active',
	// 	key: 'active',
	// 	sorter: true,
	// 	ellipsis: true,
	// 	render: (e: any, record: any) => {
	// 		return <Switch id="delete" checked={record?.status === 1} onChange={() => {}} />;
	// 	},
	// },
	// {
	// 	title: 'Actions',
	// 	dataIndex: 'status',
	// 	key: 'status',
	// 	sorter: false,
	// 	ellipsis: false,
	// 	width: '150px',
	// 	render: (_index: any, item: any) => {
	// 		const viewButton = (
	// 			<a href={`/admin/cohorts/view/${item?._id}`} target="_blank">
	// 				<ButtonActions type="view" />
	// 			</a>
	// 		);

	// 		const editButton = (
	// 			<a href={`/admin/cohorts/edit/${item?._id}`} target="_blank">
	// 				<ButtonActions type="edit" />
	// 			</a>
	// 		);

	// 		return (
	// 			<Flex style={{ gap: '8px' }}>
	// 				{viewButton} {editButton}
	// 			</Flex>
	// 		);
	// 	},
	// },
];

export const SchoolsDetail: FC<SchoolsDetailProps> = (_props: SchoolsDetailProps) => {
	const { mode, id }: any = useParams();
	const navigate = useNavigate();

	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [cohortDetails, setCohortDetails]: any = useState();
	const [isDeleteSingleMode, setDeleteMode] = useState(true);
	const [askCohortDeleteConfirmation, setAskCohortDeleteConfirmation] = useState(false);

	const {
		state: { currentSchool },
		actions: { getOne, createOne, updateOne, deleteSchool },
	} = useSchools();

	const {
		state: { list: cohortsList },
		actions: { fetchAllCohorts, deleteCohort, updateOne: updateOneCohort },
	} = useCohorts();

	useEffect(() => {
		if (id) getOne(id);
	}, []);

	const fetchCohortsWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		/**
		 * this list === ture only comes for users table list.
		 * coach will not allow to communicate to supervisor in coach profile,
		 * he can do it only on development profile
		 */
		if (query.previousPage) delete query.previousPage;
		if (query.previousText) delete query.previousText;
		query.page = query.page || 1;
		query.limit = 1000;
		query.schools = [id];
		query.statuses = [1, 2];

		fetchAllCohorts(query);
	};

	useEffect(() => {
		if (id) fetchCohortsWithParams();
	}, []);

	return (
		<>
			<PageHeader
				title={
					mode === 'view'
						? 'Training Provider Detail'
						: id
						? 'Edit Training Provider'
						: 'Add New Training Provider'
				}
				pl="10px"
			>
				{' '}
				{mode === 'view' && (
					<Box>
						<Button
							id="view"
							variant={currentSchool?.status === 1 ? 'secondary' : 'primary'}
							cursor="pointer"
							onClick={() => {
								/* Activate */
								if (currentSchool?.status === 1) {
									setAskDeleteConfirmation(true);
								} else {
									updateOne(id, { status: 1 }, () => {
										getOne(id);
									});
								}
							}}
						>
							{currentSchool?.status === 1 ? 'Deactivate' : 'Activate'}
						</Button>
						<Button
							id="view"
							variant="primary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => navigate(`/admin/schools/edit/${id}`)}
						>
							Edit
						</Button>
					</Box>
				)}
			</PageHeader>

			<BodyContainer width={{ xs: '100%', md: '50%' }} mb="5rem">
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					{mode === 'view' ? (
						<ViewSchoolDetails defaultValue={currentSchool || {}} />
					) : (
						<Box>
							<SchoolForm
								onSubmit={(schools) => {
									if (id) {
										let query: any = urlQueryToObj(window.location.search);
										delete schools._id;
										updateOne(id, schools, () => {
											if (query?.previousPage)
												window.location.href = query?.previousPage;
											else navigate(query?.previousPage || '/admin/schools');
										});
									} else {
										createOne(schools, () => {
											navigate('/admin/schools');
										});
									}
								}}
								defaultValue={id && currentSchool ? currentSchool : {}}
							/>
						</Box>
					)}
				</Box>
			</BodyContainer>

			{mode === 'view' && cohortsList?.cohorts?.length > 0 && (
				<>
					<PageHeader title={'Cohorts'} pl="10px" />
					<BodyContainer width={{ xs: '100%', md: '100%' }} mb="5rem">
						<Box
							background="white.0"
							borderRadius="0.5rem"
							boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						>
							<Table
								dataSource={cohortsList?.cohorts || []}
								pagination={false}
								rowKey="_id"
								// rowSelection={{
								// 	selectedRowKeys: selectedRow,
								// 	onChange: (key) => {
								// 		setSelectedRows(key);
								// 	},
								// }}
								columns={columns}
								onChange={(page, filter, sorter) => {
									//onTableChange(page, sorter);
								}}
								rowClassName="mcp-table-row"
								onRow={(record: any, rowIndex) => {
									if (record?.action === 'delete') {
										if (record?.status === 1) {
											setDeleteMode(true);
											setAskCohortDeleteConfirmation(true);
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
													setAskCohortDeleteConfirmation(true);
													setCohortDetails(record);
												} else {
													updateOneCohort(
														record?._id,
														{
															status: 1,
														},
														() => {
															if (id) fetchCohortsWithParams();
														}
													);
												}
											}
										},
									};
								}}
								meta={{}}
								pageOnChange={fetchCohortsWithParams}
								searchParams={{}}
							/>
						</Box>
					</BodyContainer>
				</>
			)}

			{askDeleteConfirmation && (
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
					}}
					onOk={() => {
						deleteSchool([id], () => {
							navigate('/admin/schools');
							//getOne(id);
						});
						setAskDeleteConfirmation(false);
					}}
					onOkText={'Deactivate'}
				/>
			)}

			{askCohortDeleteConfirmation && (
				<AskConfirmation
					title={'Deactivate Cohort?'}
					message={
						<Text>
							Are you sure you wish to deactivate this Cohort? This action is
							irreversible.
						</Text>
					}
					visible={askCohortDeleteConfirmation}
					onClose={() => {
						setAskCohortDeleteConfirmation(false);
					}}
					onOk={() => {
						deleteCohort([cohortDetails?._id], () => {
							//navigate(0);
							//getOne(id);
							if (id) fetchCohortsWithParams();
						});
						setAskCohortDeleteConfirmation(false);
					}}
					onOkText={'Deactivate'}
				/>
			)}
		</>
	);
};

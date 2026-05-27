import { Box, Button, Modal, Text } from 'atoms';
import { useParams, useNavigate } from 'react-router-dom';
import Table from 'atoms/Table';
import { Empty } from 'antd';
import { Flex } from 'atoms';
import moment from 'moment';
import qs from 'qs';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { urlQueryToObj } from 'utils/buildQuery';
//import { useNavigate } from 'react-router';
import ActionableAlert from 'molecules/ActionableAlert';
import { AskConfirmation } from 'molecules/AskConfirmation';
import useReports from './context/reports';
import { ButtonActions } from 'organisms/ButtonActions';
import { useLocationQuery } from 'hooks/useLocationQuery';

export const Details: React.FC<any> = (props) => {
	const qParams = useLocationQuery();
	const navigate = useNavigate();
	const [dataMapping, setData]: any = React.useState([]);
	const { page } = useParams();
	const {
		state: { list },
		actions: { fetchDetails, fetchAll, updateOne, deleteReports },
	} = useReports();
	//const navigate = useNavigate();
	const [selectedReport, setSelectedReport]: any = React.useState(null);

	const [selectedRow, setSelectedRows]: [any[], any] = React.useState([]);
	const [selectedRowData, setSelectedRowData]: [any[], any] = React.useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = React.useState(false);

	let queryParams: any = qs.parse(props?.location?.search, {
		ignoreQueryPrefix: true,
	});

	let developId = queryParams?.developId;

	// Development mode details api fix, add developId remove
	if (queryParams?.developId) {
		delete queryParams?.developId;
	}

	const titles = {
		coaching: 'Coaching Report Detail',
		supervision: 'Supervision Report Detail',
	};

	const about = {
		coaching: `Client - ${queryParams['clientInitials']}`,
		supervision: `Supervisor - ${queryParams['supervisorName']}`,
	};

	React.useEffect(() => {
		//fetchDetails({ params: JSON.stringify(queryParams) });
	}, [fetchDetails]);

	const fetchWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.reportType = query?.type;

		// if (query?.type === 'supervision') {
		// 	delete query.clientInitials;
		// }

		query.page = query?.page || 1;

		delete query.type;
		delete query.previousPage;
		delete query.previousText;

		fetchAll(query);
	};

	useEffect(() => {
		fetchWithParams();
	}, []);

	React.useEffect(() => {
		const tablesData: any = [];
		let newData: any = [list?.reports];

		newData?.forEach((table: any) => {
			let { columns } = table;
			const { reports } = table;
			columns = columns?.map((column: any) => {
				const columnProps: any = {
					title: column.name,
					dataIndex: column.key,
					key: column.key,
					sorter: (a: any, b: any) => {
						if (typeof a[column.key] === 'string') {
							return a[column.key].localeCompare(b[column.key]);
						} else {
							return a[column.key] - b[column.key];
						}
					},
					render: (_i: any, item: any) =>
						(
							<Text as="p" m="0" p="0" fontFamily="regular">
								{['fromDate', 'toDate'].includes(column.key)
									? moment(item[column.key], 'YYYY-MM-DDThh:mm:ss').format(
											'MMM DD YYYY'
									  )
									: item[column.key]}
							</Text>
						) || '',
				};

				if (column.name === 'Competency') {
					columnProps.width = '40%';
				}

				// if (['date', 'fromDate', 'toDate'].includes(column.key)) {
				// 	columnProps.sorter = (a: any, b: any) =>
				// 		moment(a[column.key]).unix() - moment(b[column.key]).unix();
				// }

				return columnProps;
			});

			//Edit Button
			if (['supervision', 'coaching'].includes(page || '') && columns?.length) {
				columns.push({
					title: '',
					dataIndex: 'edit-action',
					key: 'edit-action',
					render: (_index: any, item: any) => {
						const viewButton = (
							<Link
								to={`/coach/reports/${page}/view/${item?._id}?previousPage=/coach/reports/${page}/details&clientInitials=${qParams.clientInitials}&type=${qParams.type}&accreditation=${qParams.accreditation}&previousText=Reports`}
							>
								<ButtonActions type="view" />
							</Link>
						);

						const editButton = (
							<Link
								to={`/coach/reports/${page}/edit/${item?._id}?previousPage=/coach/reports/${page}/details&clientInitials=${qParams.clientInitials}&type=${qParams.type}&accreditation=${qParams.accreditation}&previousText=Reports`}
							>
								<ButtonActions type="edit" />
							</Link>
						);

						const deleteButton = <ButtonActions type="delete" />;

						return (
							<Flex style={{ gap: '4px' }} alignItems="center">
								{viewButton} {/* {userType === 'coach' && ( */}
								<>
									{editButton} {deleteButton}
								</>
								{/* )} */}
							</Flex>
						);
					},
					// render: (_i: any, item: any) => (
					// 	<Button
					// 		display="inline"
					// 		variant="transparent"
					// 		px="20px"
					// 		py="5px"
					// 		mr="2rem"
					// 		fontFamily="semibold"
					// 		onClick={() => {
					// 			setSelectedReport(item);
					// 		}}
					// 	>
					// 		Edit
					// 	</Button>
					// ),
				});
			}
			if (columns?.length) tablesData.push({ columns, reports });
		});

		setData(tablesData);
	}, [list]);

	let pageTitle =
		page === 'coaching'
			? 'Coaching log and reporting detail'
			: 'Supervision log and reporting detail';

	let reportOn = '';

	if (queryParams['type']) {
		const index = queryParams['type'].toString();
		pageTitle = titles[index];
		reportOn = about[index];
	}

	// const renderReports = () => {
	// 	switch (queryParams.type) {
	// 		case 'coaching':
	// 			return (
	// 				<NewCLog
	// 					isEdit
	// 					existingValue={selectedReport}
	// 					onClose={() => setSelectedReport(null)}
	// 					onSubmit={(report) => {
	// 						updateOne(report.id, {
	// 							report,
	// 						}).then(() => {
	// 							setSelectedReport(null);
	// 							fetchDetails({
	// 								params: JSON.stringify(queryParams),
	// 							});
	// 						});
	// 					}}
	// 				/>
	// 			);
	// 		case 'supervision':
	// 			return (
	// 				<NewSLog
	// 					isEdit
	// 					existingValue={selectedReport}
	// 					onClose={() => setSelectedReport(null)}
	// 					onSubmit={(report: any) => {
	// 						updateOne(report.id, {
	// 							report,
	// 						}).then(() => {
	// 							setSelectedReport(null);
	// 							fetchDetails({
	// 								params: JSON.stringify(queryParams),
	// 							});
	// 						});
	// 					}}
	// 				/>
	// 			);
	// 		default:
	// 			return null;
	// 	}
	// };

	return (
		<Box
			width="100%"
			style={{
				overflow: 'auto',
			}}
		>
			{/* <Button
				display="inline"
				variant="transparent"
				fontFamily="semibold"
				marginLeft="15"
				pl="0"
				onClick={() => {
					navigate(`/coach/reports?type=${queryParams.type}`);
				}}
			>
				&lt; Back to {queryParams.type}
			</Button> */}
			<Text
				as="h2"
				fontWeight="bold"
				color="#262626"
				//marginLeft="15"
				// marginTop="15"
			>
				{pageTitle}
			</Text>
			<Text
				as="p"
				color="#262626"
				fontWeight="600"
				fontSize="18px"
				marginLeft="15"
				marginTop="12"
			>
				{reportOn}
			</Text>
			{dataMapping.map((table: any, index: number) => (
				<Table
					key={`ct${index}`}
					rowKey={queryParams.type === 'development' ? 'date' : 'id'}
					// rowSelection={{
					// 	selectedRowKeys: selectedRow,
					// 	onChange: (key, selectedRows) => {
					// 		setSelectedRows(key);
					// 		setSelectedRowData(selectedRows);
					// 	},
					// }}
					//rowKey="rowTitle"
					columns={table?.columns || []}
					scroll={{ x: true }}
					style={{
						margin: 35,
						marginBottom: '5em',
						marginTop: '5em',
						minWidth: 'auto',
					}}
					onRow={(record: any, rowIndex) => {
						if (record?.action === 'delete') {
							setSelectedReport(record);
							setAskDeleteConfirmation(true);
						}
						return {
							onClick: (event) => {
								const { target }: any = event;
								if (target.id === 'delete') {
									setAskDeleteConfirmation(true);
									setSelectedReport(record);
								}
							},
						};
					}}
					dataSource={table?.reports || []}
					pagination={false}
					className="eh-table"
					meta={{}}
					pageOnChange={{}}
					searchParams={{}}
				/>
			))}
			{dataMapping?.length === 0 && (
				<Flex justifyContent={'center'} py="2rem">
					<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
				</Flex>
			)}
			{selectedRow.length > 0 && (
				<ActionableAlert
					selectionCount={selectedRow.length}
					onCancel={() => {
						setSelectedRows([]);
						setSelectedRowData([]);
					}}
					onDelete={() => {
						setAskDeleteConfirmation(true);
					}}
				/>
			)}
			<AskConfirmation
				title="Confirmation"
				message="Are you sure you want to delete the report?"
				visible={askDeleteConfirmation}
				onClose={() => setAskDeleteConfirmation(false)}
				onOk={() => {
					let data = selectedRowData?.map((x) => x.date);
					// let developData = {
					// 	data: data,
					// 	id: developId,
					// };

					deleteReports(selectedReport?._id, page).then(() => {
						// fetchDetails({
						// 	params: JSON.stringify(queryParams),
						// });
						setAskDeleteConfirmation(false);
						// setSelectedRows([]);
						// setSelectedRowData([]);
						setTimeout(() => {
							window.location.reload();
							// navigate(
							// 	`/coach/reports/${page}/details?clientInitials=${qParams.clientInitials}&type=${qParams.type}&accreditation=${qParams.accreditation}&previousText=Reports`
							// );
						});
					});
				}}
			/>
		</Box>
	);
};

import { Box, Modal, Text, Flex } from 'atoms';
import { Link } from 'react-router-dom';
import Table from 'atoms/Table';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';
import moment from 'moment';
import { urlQueryToObj } from 'utils/buildQuery';
// import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import useUsers from 'pages/Users/context/users';
import useReports from '../context/reports';
import useConnections from 'pages/Connections/context/connections';
import useAuth from 'pages/Auth/context/Authentication';
import { TabHeader } from '../TabHeader';
//import { NewCoachingLog } from './NewCoachingLog';
import { CoachingFilters } from './CoachingFilters';
import { ButtonActions } from 'organisms/ButtonActions';

interface CoachingListProps {
	currentTab?: boolean;
}

export const CoachingList: React.FC<CoachingListProps> = ({ currentTab }: CoachingListProps) => {
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();
	const [accredit, setAccredit] = React.useState(searchParams?.accreditation || 'ICF');
	const [appliedFilter, setAppliedFilters]: any = useState({});
	const { show, hide, visible, onVisiblityChange } = useVisibleState(false);
	const [dataMapping, setData]: any = React.useState([]);

	const {
		state: { user },
	} = useAuth();

	// const {
	// 	state: { list: users },
	// 	actions: { fetchUsers },
	// } = useUsers();

	const {
		state: { list: connections },
		actions: { fetchAllConnections },
	} = useConnections();

	const {
		state: { list, reportDropdownOptions },
		actions: { createOne, download, fetchAll, fetchDropdownOptions },
	} = useReports();

	const fetchWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.all = true;
		query.limit = 1000;
		query.reportType = 'coaching';
		query.accreditation = accredit || 'ICF';

		fetchAll(query);
	};

	React.useEffect(() => {
		fetchAllConnections({ all: true, coach: user?._id });
		// fetchUsers({
		// 	limit: 1000,
		// 	status: '0,1,2,3,4',
		// 	pageName: 'reports',
		// 	userType: 'coachee',
		// });
		fetchDropdownOptions({
			types: ['reportSessionType'],
		});
	}, []);

	React.useEffect(() => {
		fetchWithParams();
	}, [accredit, currentTab, fetchAll]);

	React.useEffect(() => {
		if (searchParams?.clientId) {
			onVisiblityChange(true);
		}
	}, [searchParams]);

	useEffect(() => {
		if (searchParams?.accredit) {
			setAccredit(searchParams?.accredit);
		}
	}, [searchParams]);

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		if (isAdd) {
			if (key === 'lastContacted') {
				//searchParams['lastContactedFrom'] = toUTCDate(value[0], 'start');
				//searchParams['lastContactedTo'] = toUTCDate(value[1], 'end');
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
		fetchWithParams();
	}, [appliedFilter]);

	React.useEffect(() => {
		const tablesData: any = [];
		let i = 0;

		// let secondTable = list?.reports?.summary?.reports?.map((x: any) =>
		// 	x?.map((y: any, key: number) => {
		// 		let keyname = list?.reports?.summary?.columns[key]?.key;
		// 		return { keyname: y };
		// 	})
		// );

		let newData: any;

		if (list?.reports?.summary?.reports) {
			newData = [
				list?.reports,
				{
					columns: list?.reports?.summary?.columns,
					reports: list?.reports?.summary?.reports,
				},
			];
		} else newData = [list?.reports];

		newData?.forEach((table: any, index: number) => {
			let { columns }: any = table;
			const { reports } = table;
			columns = columns
				?.filter((x: any) => x?.showColumn)
				?.map((column: any) => {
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
										: typeof item[column.key] === 'string' &&
										  (item[column.key]?.includes('null') ||
												item[column.key]?.includes('undefined'))
										? 'N/A'
										: item[column.key]}
								</Text>
							) || '',
					};

					if (['date', 'fromDate', 'toDate'].includes(column.key)) {
						columnProps.sorter = (a: any, b: any) =>
							moment(a[column.key]).unix() - moment(b[column.key]).unix();
					}

					if (i > 0) {
						columnProps.sorter = false;
					}

					return columnProps;
				});

			if (columns?.length && index === 0) {
				columns.push({
					title: '',
					dataIndex: 'edit-action',
					key: 'edit-action',
					width: 70,
					fixed: 'right',
					render: (_index: any, item: any) => {
						let url =
							`/coach/reports/coaching/details?clientInitials=${
								item?.clientInitials || item?.clientName
							}` +
							`&type=coaching&accreditation=${accredit}&previousPage=/coach/reports&previousText=Coaching log and reporting`;

						const viewButton = (
							<Link to={`${url}`}>
								<ButtonActions type="view" />
							</Link>
						);

						return (
							<Flex style={{ gap: '4px' }} alignItems="center">
								{viewButton}
							</Flex>
						);
					},
				});
			}
			//if (columns?.length) tablesData.push({ columns, reports });

			i += 1;

			tablesData.push({ columns, reports });
		});
		setData(tablesData);
	}, [list]);

	function hideCoachingLogForm() {
		if (searchParams.clientId) {
			delete searchParams.clientId;
			delete searchParams.sessionId;
			delete searchParams.duration;
			setQuery(searchParams);
		}
		hide();
	}

	return (
		<Box>
			<TabHeader
				onAccreditChange={(item) => {
					setAccredit(item);
					setAppliedFilters({ ...appliedFilter, accredit: item });
				}}
				onAction={(type: string) => {
					type === 'new-log'
						? navigate(
								`/coach/reports/coaching/add?previousPage=/coach/reports&previousText=Reports`
						  )
						: type === 'download-log'
						? download(
								{
									reportType: 'coaching',
									accreditation: accredit,
									downloadType: 'xlsx',
									sort: 'updatedAt|1',
								},
								`Report-Coaching-${accredit}-${moment().format('YYYY-MM-DD')}`
						  )
						: nop();
				}}
				currentAccedit={accredit}
				page={'coaching'}
			>
				{dataMapping?.map((table: any, index: number) => (
					<Box
						boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
						borderRadius="5px"
						mb="8rem"
						key={`ct${index}`}
					>
						<Table
							key={`ct${index}`}
							rowKey="_id"
							columns={table?.columns || []}
							scroll={{ x: true }}
							dataSource={table?.reports || []}
							pagination={false}
							className="mcp-table"
							onRow={(record: any, rowIndex) => {
								return {
									onClick: (event) => {
										/**
										 * Allow table click only for first table,
										 * for bottom cumulative table don't allow details page
										 */
										// if (index === 0) {
										// 	navigate(
										// 		`/coach/reports/coaching/details?clientInitials=${
										// 			record?.clientInitials || record?.clientName
										// 		}` +
										// 			`&type=coaching&accreditation=${accredit}&previousPage=/coach/reports&previousText=Coaching log and reporting`
										// 	);
										// }
									},
								};
							}}
							meta={{}}
							pageOnChange={{}}
							searchParams={searchParams}
						/>
					</Box>
				))}
			</TabHeader>

			<CoachingFilters
				initialValues={{ ...searchParams, ...appliedFilter }}
				onFilter={(values: any) => {
					setAppliedFilters({ ...appliedFilter, ...values });
				}}
				usersList={connections?.connections || []}
				//usersList={users?.users || []}
				reportDropdownOptions={reportDropdownOptions}
			/>
		</Box>
	);
};

function nop() {}

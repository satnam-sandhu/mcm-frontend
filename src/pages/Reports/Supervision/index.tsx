import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import moment from 'moment';
import { Link } from 'react-router-dom';

import { Box, Modal, Flex, Text, Table } from 'atoms';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';

import { ButtonActions } from 'organisms/ButtonActions';
import { TabHeader } from '../TabHeader';
import { urlQueryToObj } from 'utils/buildQuery';
import { NewSupervisionLog } from './NewSupervisionLog';
import { SupervisionFilters } from './SupervisionFilters';

import useConnections from 'pages/Connections/context/connections';
import useAuth from 'pages/Auth/context/Authentication';
import useUsers from 'pages/Users/context/users';
import useReports from '../context/reports';
import { el } from 'date-fns/locale';

interface SupervisionListProps {
	currentTab?: boolean;
}

export const SupervisionList: React.FC<SupervisionListProps> = ({
	currentTab,
}: SupervisionListProps) => {
	const navigate = useNavigate();
	const searchParams: any = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const [accredit, setAccredit] = React.useState(searchParams?.accreditation || 'ICF');
	const [appliedFilter, setAppliedFilters]: any = useState({});
	const { show, hide, visible, onVisiblityChange } = useVisibleState(false);
	const [dataMapping, setData]: any = React.useState([]);

	const {
		state: { user },
	} = useAuth();

	const {
		state: { list: users },
		actions: { fetchUsers },
	} = useUsers();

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
		query.accreditation = query.accredit || accredit;
		query.reportType = 'supervision';
		fetchAll(query);
	};

	useEffect(() => {
		fetchWithParams();
	}, []);

	useEffect(() => {
		if (searchParams?.accredit) {
			setAccredit(searchParams?.accredit);
		}
	}, [searchParams]);

	React.useEffect(() => {
		fetchAllConnections({ all: true, coach: user?._id });
		// fetchUsers({
		// 	limit: 1000,
		// 	status: '0,1,2,3,4',
		// 	pageName: 'reports',
		// 	userType: 'coachee',
		// });
	}, []);

	useEffect(() => {
		fetchDropdownOptions({
			types: ['reportSessionType'],
		});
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
		fetchWithParams();
	}, [appliedFilter]);

	React.useEffect(() => {
		const tablesData: any = [];
		let i = 0;

		let newData: any = [];

		if (accredit === 'EMCC') {
			newData = [
				list?.reports,
				{
					columns: list?.reports?.summary?.columns,
					reports: list?.reports?.summary?.reports,
				},
			];
		} else {
			newData = [list?.reports];
		}

		newData?.forEach((table: any, index: number) => {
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

				if (i > 0) {
					columnProps.sorter = false;
				}

				return columnProps;
			});

			if (columns?.length && index === 0 && accredit === 'ICF') {
				columns.push({
					title: '',
					dataIndex: 'edit-action',
					key: 'edit-action',
					width: 70,
					fixed: 'right',
					render: (_index: any, item: any) => {
						let url =
							`/coach/reports/supervision/details?clientInitials=${
								item?.clientInitials || item?.clientName || item?.nameOfTheMentor
							}` +
							`&type=supervision&accreditation=${accredit}&previousPage=/coach/reports&previousText=Supervision log and reporting`;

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
					if (type === 'new-log') {
						navigate(
						  `/coach/reports/supervision/add?previousPage=/coach/reports&previousText=Reports`
						);
					  } else if (type === 'download-log') {
						download(
						  {
							reportType: 'supervision',
							accreditation: accredit,
							downloadType: 'xlsx',
							sort: 'updatedAt|1',
						  },
						  `Report-Supervision-${accredit}-${moment().format('YYYY-MM-DD')}`
						);
					}
				}}
				currentAccedit={accredit}
				page={'supervision'}
			>
				{dataMapping?.map((table: any, index: number) => (
					<Box
						boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
						borderRadius="5px"
						mb="6rem"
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
							// onRow={(record: any, rowIndex) => {
							// 	return {
							// 		onClick: (event) => {
							// 			/**
							// 			 * Allow table click only for first table,
							// 			 * for bottom cumulative table don't allow details page
							// 			 */
							// 			if (index === 0) {
							// 				navigate(
							// 					`/coach/reports/supervision/details?coachingSupervisorName=${record?.coachingSupervisorName}` +
							// 						`&type=supervision&accreditation=${accredit}&previousPage=/coach/reports&previousText=Supervision log and reporting`
							// 				);
							// 			}
							// 		},
							// 	};
							// }}
							meta={{}}
							pageOnChange={{}}
							searchParams={searchParams}
						/>
					</Box>
				))}
			</TabHeader>

			<SupervisionFilters
				initialValues={appliedFilter}
				onFilter={(values: any) => {
					setAppliedFilters({ ...appliedFilter, ...values });
				}}
				usersList={users?.users || []}
				reportDropdownOptions={reportDropdownOptions}
			/>

			{visible && (
				<Modal isOpen={visible} onClose={() => hideCoachingLogForm()}>
					<NewSupervisionLog
						clientId={searchParams?.clientId}
						duration={searchParams?.duration}
						onClose={() => hideCoachingLogForm()}
						onSubmit={(report: any) => {
							createOne({
								type: 'coaching',
								report,
								sessionId: searchParams?.sessionId,
							}).then(() => {
								hideCoachingLogForm();
								fetchAll({
									type: 'coaching',
									accreditation: accredit,
								});
							});
						}}
					/>
				</Modal>
			)}
		</Box>
	);
};

function nop() {}

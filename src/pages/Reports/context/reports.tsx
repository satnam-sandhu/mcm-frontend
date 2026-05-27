import { useReducer } from 'react';
import { createContainer, createReducer, createAction } from 'utils/context';
import { api, downloadFile } from 'utils/api/api';
import { message } from 'antd';
import * as APIRoutes from './APIRoutes';
import { buildQuery } from 'utils/buildQuery';
import { useCallback } from 'react';

export type StateType = {
	list: any;
	// clientTypes: any;
	// coachingTypes: any;
	// reportSessionTypes: any;
	// areasWorkedOnLists: any;
	reportDropdownOptions: any;
	currentReport: any;
};

const initialState: StateType = {
	list: {
		reports: [
			// {
			// 	columns: [
			// 		{ name: 'From (date)', key: 'fromDate' },
			// 		{ name: 'To (date)', key: 'toDate' },
			// 		{
			// 			name: 'Organization (name) or Private Client (initials)',
			// 			key: 'clientInitials',
			// 		},
			// 		{
			// 			name: 'Individual Organization Client Initials (not name)',
			// 			key: 'organizationName',
			// 		},
			// 		{ name: '1:1 Coaching Hours', key: 'oneToOneCoachingTotal' },
			// 		{ name: 'Team/Group Coaching Hours', key: 'groupCoaching' },
			// 		{ name: 'Executive Coaching Hours', key: 'executiveTotal' },
			// 		{ name: 'Private Coaching Hours', key: 'privateTotal' },
			// 		{ name: 'Total Coaching Hours', key: 'totalHours' },
			// 	],
			// 	data: [
			// 		{
			// 			fromDate: '2023-04-17T12:00:00.000Z',
			// 			toDate: '2023-04-20T12:00:00.000Z',
			// 			clientInitials: 'sureshh',
			// 			organizationName: 'sureshh',
			// 			privateTotal: 0,
			// 			executiveTotal: 0,
			// 			oneToOneCoachingTotal: 0.04,
			// 			groupCoaching: 0,
			// 			totalHours: 0.04,
			// 		},
			// 		{
			// 			fromDate: '2023-03-14T12:00:00.000Z',
			// 			toDate: '2023-03-14T12:00:00.000Z',
			// 			clientInitials: 'asAS',
			// 			organizationName: 'asAS',
			// 			privateTotal: 0,
			// 			executiveTotal: 0,
			// 			oneToOneCoachingTotal: 0,
			// 			groupCoaching: 0.38,
			// 			totalHours: 0.38,
			// 		},
			// 	],
			// },
			// {
			// 	columns: [
			// 		{ name: '', key: 'rowTitle' },
			// 		{ name: '1:1 Coaching Hours', key: 'totalOneToOneCoachingTotal' },
			// 		{ name: 'Team/Group Coaching Hours', key: 'totalGroupCoaching' },
			// 		{ name: 'Executive Coaching Hours', key: 'totalExecutiveTotal' },
			// 		{ name: 'Private Coaching Hours', key: 'totalPrivateTotal' },
			// 		{ name: 'Total Coaching Hours', key: 'sumTotalHours' },
			// 	],
			// 	data: [
			// 		{
			// 			rowTitle: 'Subtotal Hours',
			// 			totalOneToOneCoachingTotal: 0.04,
			// 			totalGroupCoaching: 0.38,
			// 			totalExecutiveTotal: 0,
			// 			totalPrivateTotal: 0,
			// 			sumTotalHours: 0.42,
			// 		},
			// 		{
			// 			rowTitle: '% of Total Hours',
			// 			totalOneToOneCoachingTotal: 9.52,
			// 			totalGroupCoaching: 90.48,
			// 			totalExecutiveTotal: 0,
			// 			totalPrivateTotal: 0,
			// 			sumTotalHours: '',
			// 		},
			// 	],
			// },
		],
	},
	reportDropdownOptions: {},
	currentReport: {},
};

const actions = {
	getOne: createAction('GET_ONE'),
	resetOne: createAction('RESET_ONE'),
	fetchREPORTS: createAction('REPORT_LIST'),
	clearReports: createAction('CLEAR_REPORTS'),
	fetchDefaultOptions: createAction('REPORT_DEFAULT_OPTIONS'),
};

const reducer = createReducer<StateType>({
	[`${actions.fetchREPORTS}`]: (state, { payload }) => ({
		...state,
		list: {
			reports: payload,
		},
	}),
	[`${actions.clearReports}`]: (state, { payload }) => ({
		...state,
		list: {
			reports: [],
		},
	}),
	[`${actions.fetchDefaultOptions}`]: (state, { payload }) => ({
		...state,
		reportDropdownOptions: payload || {},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentReport: payload?.report || {},
	}),
	[`${actions.resetOne}`]: (state) => ({
		...state,
		currentReport: {},
	}),
});

export const {
	useContext: useReports,
	Context: ReportContext,
	Provider: ReportProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(reducer, {
		...initialState,
	});

	const fetchAll = useCallback(async (queryParams: any, callback?: (data: any) => void) => {
		try {
			dispatch(actions.clearReports());
			if (Object.entries(queryParams).length === 0) {
				queryParams = {
					page: 1,
					limit: 10,
				};
			} else if (!queryParams.limit) {
				queryParams = {
					...queryParams,
					limit: 10,
				};
			}
			// queryParams = {
			// 	...queryParams,
			// 	sort: 'updatedAt|1',
			// };

			const { data } = await api(`${APIRoutes.reports}?${buildQuery(queryParams)}`, {
				method: 'get',
			});

			dispatch(actions.fetchREPORTS(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	}, []);

	const fetchDetails = useCallback(async (queryParams: any, callback?: (data: any) => void) => {
		try {
			dispatch(actions.clearReports());
			queryParams = {
				...queryParams,
				sort: 'updatedAt|desc',
			};

			const { data } = await api(`${APIRoutes.reports}/details?${buildQuery(queryParams)}`, {
				method: 'get',
			});
			dispatch(actions.fetchREPORTS(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	}, []);

	const fetchDropdownOptions = useCallback(
		async (queryParams: any, callback?: (data: any) => void) => {
			try {
				queryParams = {
					...queryParams,
				};

				const { data } = await api(`${APIRoutes.reportsDropdownOptions}`, {
					method: 'post',
					data: { ...queryParams },
				});
				dispatch(actions.fetchDefaultOptions(data?.data));
				if (typeof callback === 'function') {
					callback(data);
				}
			} catch (error) {
				message.error(error.message);
			}
		},
		[]
	);

	const download = useCallback(
		async (queryParams: any, filename: any, callback?: (data: any) => void) => {
			try {
				const { data } = await api(`${APIRoutes.reports}?${buildQuery(queryParams)}`, {
					method: 'get',
					responseType: 'blob',
				});

				downloadFile(data, `${filename}.xlsx`);
			} catch (error) {
				message.error(error.message);
			}
		},
		[]
	);

	const downloadSampleReport = useCallback(
		async (reportType: any, callback?: (data: any) => void) => {
			try {
				const { data } = await api(`${APIRoutes.reports}/download/template`, {
					method: 'get',
					responseType: 'blob',
				});
				downloadFile(data, 'sample-report.xlsx');
			} catch (error) {
				message.error(error.message);
			}
		},
		[]
	);

	const uploadReport = useCallback(
		async (reportType: string, values: any, callback?: (data: any) => void) => {
			try {
				const { data } = await api(`${APIRoutes.reports}/upload`, {
					method: 'post',
					headers: {
						'Content-Type': 'multipart/form-data',
					},
				});

				if (typeof callback === 'function') {
					callback(data);
				}
			} catch (error) {
				message.error(error.message);
			}
		},
		[]
	);

	const getOne = async (id: any, page: any, callback?: (data: any) => void) => {
		try {
			dispatch(actions.resetOne());
			const { data } = await api(`${APIRoutes.reports}/${page}/${id}`, {
				method: 'get',
			});
			dispatch(actions.getOne(data));
			if (typeof callback === 'function') {
				callback(data?.report);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void, messageText?: string) => {
		try {
			const { data } = await api(`${APIRoutes.reports}`, {
				method: 'post',
				data: { ...values },
			});
			message.success(messageText || 'Report created successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateOne = async (id: string, values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.reports}/${id}`, {
				method: 'patch',
				data: { ...values },
			});
			message.success('Updated report successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateDetailLog = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.reports}/development/detail`, {
				method: 'patch',
				data: { ...values },
			});
			message.success('Updated report successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const deleteReports = async (
		id: string,
		reportType: string,
		callback?: (data: any) => void
	) => {
		try {
			let url = `${APIRoutes.reports}/${reportType}/${id}`;

			const { data } = await api(url, {
				method: 'delete',
				//data: values,
			});
			message.success('Report deleted successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	return {
		state,
		actions: {
			fetchAll,
			fetchDetails,
			download,
			downloadSampleReport,
			uploadReport,
			getOne,
			createOne,
			updateDetailLog,
			updateOne,
			deleteReports,
			fetchDropdownOptions,
			clearAll: () => dispatch(actions.clearReports()),
		},
	};
});

export default useReports;

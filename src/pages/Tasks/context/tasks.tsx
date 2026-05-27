import { useReducer } from 'react';
import { toast as message } from 'react-toastify';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';

export type TasksState = {
	list: any;
	tasks: any;
	loading: boolean;
	currentTask: any;
};

const initialState: TasksState = {
	list: {
		tasks: [],
		meta: {},
	},
	tasks: [],
	currentTask: null,
	loading: true,
};

const actions = {
	fetchTasks: createAction('TASKS_LIST'),
	createOne: createAction('TASK_CREATE'),
	getOne: createAction('GET_ONE_TASK'),
	resetOne: createAction('RESET_ONE_TASK'),
};

const userReducer = createReducer<TasksState>({
	[`${actions.fetchTasks}`]: (state, { payload }) => ({
		...state,
		list: {
			tasks: payload.tasks,
			meta: payload?.meta,
		},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentTask: { ...payload?.task },
	}),
	[`${actions.resetOne}`]: (state, { payload }) => ({
		...state,
		currentTask: {},
	}),
});

export const {
	useContext: useTasks,
	Context: TaskContext,
	Provider: TaskProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(userReducer, {
		...initialState,
	});

	const fetchAllTasks = async (queryParams: any, callback?: (data: any) => void) => {
		try {
			if (!queryParams?.all && Object.entries(queryParams).length === 0) {
				queryParams = {
					page: 1,
					limit: 10,
				};
			} else if (!queryParams?.all && !queryParams.limit) {
				queryParams = {
					...queryParams,
					limit: 10,
				};
			}

			//let url = `${APIRoutes.tasks}/${queryParams?.pageName}`;
			let url = `${APIRoutes.tasks}`;

			const { data } = await api(`${url}?${buildQuery(queryParams)}`, {
				method: 'get',
			});

			dispatch(actions.fetchTasks(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.tasks, {
				method: 'post',
				data: { ...values },
			});
			message.success('The task has been successfully assigned');

			dispatch(actions.createOne(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const getOne = async (id: any, callback?: (data: any) => void) => {
		try {
			dispatch(actions.resetOne());
			const { data } = await api(`${APIRoutes.tasks}/${id}`, {
				method: 'get',
			});
			dispatch(actions.getOne(data));
			if (typeof callback === 'function') {
				callback(data?.task);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateOne = async (id: string, values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.tasks}/${id}`, {
				method: 'put',
				data: { ...values },
			});
			message.success('Updated successfully');
			dispatch(actions.createOne(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const deleteTask = async (ids: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.tasks}`, {
				method: 'delete',
				data: { tasks: ids },
			});
			message.success(`${ids?.length === 1 ? 'Task is' : 'Tasks'} deleted successfully`);
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const deleteContractTask = async (values: any, callback?: (data: any) => void) => {
		// try {
		// 	const { data } = await api(`${APIRoutes.downloadContract}`, {
		// 		method: 'post',
		// 		data: { ...values },
		// 	});
		// 	message.success(`Download successfully`);
		// 	if (typeof callback === 'function') {
		// 		callback(data);
		// 	}
		// } catch (error) {
		// 	message.error(error.message);
		// }

		try {
			const response = await api(`${APIRoutes.downloadContract}`, {
				method: 'post',
				data: { ...values },
			});
			const url = window.URL.createObjectURL(new Blob([response.data]));
			const link = document.createElement('a');
			link.href = url;
			link.setAttribute('download', `Agreement-${Date.now()}.pdf`);
			document.body.appendChild(link);
			link.click();
			message.success('Agreement PDF downloaded successfully');
			//dispatch(actions.downloadTaskContractPdf(response));
			if (typeof callback === 'function') {
				callback(response);
			}
		} catch (error) {
			console.log('error: ', error);
			message.error(error.message);
		}
	};

	return {
		state,
		actions: {
			fetchAllTasks,
			createOne,
			updateOne,
			getOne,
			deleteTask,
			deleteContractTask,
		},
	};
});

export default useTasks;

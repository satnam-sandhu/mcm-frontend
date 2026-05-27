import { useReducer } from 'react';
import { toast as message } from 'react-toastify';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';

export type ResourcesState = {
	list: any;
	resources: any;
	loading: boolean;
	currentResource: any;
};

const initialState: ResourcesState = {
	list: {
		resources: [],
		meta: {},
	},
	resources: [],
	currentResource: null,
	loading: true,
};

const actions = {
	fetchResources: createAction('RESOURCES_LIST'),
	createOne: createAction('RESOURCE_CREATE'),
	getOne: createAction('GET_ONE_RESOURCE'),
};

const userReducer = createReducer<ResourcesState>({
	[`${actions.fetchResources}`]: (state, { payload }) => ({
		...state,
		list: {
			resources: payload?.resources || [],
			meta: payload?.meta,
		},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentResource: payload?.resource,
	}),
});

export const {
	useContext: useResources,
	Context: ResourceContext,
	Provider: ResourceProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(userReducer, {
		...initialState,
	});

	const fetchAllResources = async (queryParams: any, callback?: (data: any) => void) => {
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

			const { data } = await api(`${APIRoutes.resources}?${buildQuery(queryParams)}`, {
				method: 'get',
			});

			dispatch(actions.fetchResources(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.resources, {
				method: 'post',
				data: { ...values },
			});
			message.success('Resource Created successfully');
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
			const { data } = await api(`${APIRoutes.resources}/${id}`, {
				method: 'get',
			});
			dispatch(actions.getOne(data));
			if (typeof callback === 'function') {
				callback(data?.resource);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateOne = async (id: string, values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.resources}/${id}`, {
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

	const deleteResource = async (id: string, type: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.resources}/${id}`, {
				method: 'delete',
			});
			message.success('Resources deleted successfully');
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
			fetchAllResources,
			createOne,
			updateOne,
			getOne,
			deleteResource,
		},
	};
});

export default useResources;

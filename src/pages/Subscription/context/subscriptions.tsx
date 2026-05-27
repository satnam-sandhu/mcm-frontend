import { useReducer } from 'react';
import { toast as message } from 'react-toastify';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';

export type SubsciptionsState = {
	list: any;
	schools: any;
	loading: boolean;
	currentSchool: any;
};

const initialState: SubsciptionsState = {
	list: {
		plans: [],
		meta: {},
	},
	schools: [],
	currentSchool: null,
	loading: true,
};

const actions = {
	fetchPlans: createAction('PLANS_LIST'),
	createOne: createAction('SCHOOL_CREATE'),
	getOne: createAction('GET_ONE_SCHOOL'),
};

const userReducer = createReducer<SubsciptionsState>({
	[`${actions.fetchPlans}`]: (state, { payload }) => ({
		...state,
		list: {
			plans: payload?.plans || [],
			meta: payload?.meta,
		},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentSchool: payload?.school,
	}),
});

export const {
	useContext: useSubscriptions,
	Context: SubscriptionContext,
	Provider: SubscriptionProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(userReducer, {
		...initialState,
	});

	const fetchAllPlans = async (queryParams: any, callback?: (data: any) => void) => {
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

			const { data } = await api(`${APIRoutes.plans}?${buildQuery(queryParams)}`, {
				method: 'get',
			});

			dispatch(actions.fetchPlans(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.plans, {
				method: 'post',
				data: { ...values },
			});
			message.success('Training Provider Created successfully');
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
			const { data } = await api(`${APIRoutes.plans}/${id}`, {
				method: 'get',
			});
			dispatch(actions.getOne(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateOne = async (id: string, values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.plans}/${id}`, {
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

	return {
		state,
		actions: {
			fetchAllPlans,
			createOne,
			updateOne,
			getOne,
		},
	};
});

export default useSubscriptions;

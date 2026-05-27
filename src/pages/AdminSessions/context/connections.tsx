import { useReducer } from 'react';
import { toast as message } from 'react-toastify';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';
import { isEmpty } from 'lodash';
import { CONNECTION_STATUS } from 'typings/enums/users';

export type ConnectionsState = {
	list: any;
	matchingConnections: any;
	connections: any;
	loading: boolean;
	currentConnection: any;
};

const initialState: ConnectionsState = {
	list: {
		connections: [],
		meta: {},
	},
	matchingConnections: {
		connections: [],
		meta: {},
	},
	connections: [],
	currentConnection: null,
	loading: true,
};

const actions = {
	fetchConnections: createAction('CONNECTIONS_LIST'),
	createOne: createAction('CONNECTION_CREATE'),
	getOne: createAction('GET_ONE_CONNECTION'),
	fetchMatchingConnections: createAction('MATCHING_CONNECTIONS_LIST'),
};

const userReducer = createReducer<ConnectionsState>({
	[`${actions.fetchConnections}`]: (state, { payload }) => ({
		...state,
		list: {
			connections: payload?.connections || [],
			meta: payload?.meta,
		},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentConnection: payload?.connection,
	}),
	[`${actions.fetchMatchingConnections}`]: (state, { payload }) => ({
		...state,
		matchingConnections: {
			connections: isEmpty(payload?.data) ? [] : payload?.data,
			meta: payload?.data?.pagination,
		},
	}),
});

export const {
	useContext: useConnections,
	Context: ConnectionContext,
	Provider: ConnectionProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(userReducer, {
		...initialState,
	});

	const fetchAllConnections = async (queryParams: any, callback?: (data: any) => void) => {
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

			const { data } = await api(
				`${APIRoutes.fetchAllConnections}?${buildQuery(queryParams)}`,
				{
					method: 'get',
				}
			);

			dispatch(actions.fetchConnections(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchMatchingConnections = async (
		userId: string,
		queryParams: any,
		callback?: (data: any) => void
	) => {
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

			const { data } = await api(`${APIRoutes.fetchMatchingConnections}/${userId}`, {
				method: 'get',
			});

			dispatch(actions.fetchMatchingConnections(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.newConnection, {
				method: 'post',
				data: { ...values, coach: values?.coach?._id, coachee: values?.coachee?._id },
			});

			message.success('Connection send request successfully');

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
			const { data } = await api(`${APIRoutes.newConnection}/${id}`, {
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
			const { data } = await api(`${APIRoutes.newConnection}/${id}`, {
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

	const sendInvite = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.newConnectionInvite, {
				method: 'patch',
				data: { ...values },
			});
			message.success('Send Invite successfully');
			//dispatch(actions.createOne(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createCoacheeSendRequest = async (values: any, callback?: (data: any) => void) => {
		try {
			// const { data } = await api(APIRoutes.newConnection, {
			// 	method: 'post',
			// 	data: { ...values },
			// });
			message.success(
				'Your request has been sent. They will be notified and respond to your request soon.'
			);
			//dispatch(actions.createOne(data));
			if (typeof callback === 'function') {
				callback({});
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const deleteConnection = async (id: string, type: string, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.newConnection}/${id}?flag=${type}`, {
				method: 'delete',
			});
			message.success('Schools deleted successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateConnection = async (values: any, callback?: (data: any) => void) => {
		try {
			let newData = {
				...values,
				coach: values?.coach?._id,
				coachee: values?.coachee?._id,
			};

			delete newData._id;

			const { data } = await api(`${APIRoutes.newConnection}/${values?._id}`, {
				method: 'patch',
				data: newData,
			});
			// message.success(
			// 	`The coaching request has been ${
			// 		values?.status === 'active' ? 'accepted' : 'declined'
			// 	}`
			// );
			message.success(
				`${
					values?.status === CONNECTION_STATUS.ACTIVE
						? 'The connection status moved to Active'
						: values?.status === CONNECTION_STATUS.DISCONTINUED
						? 'The connection status moved to Break' ? values?.status === CONNECTION_STATUS.COMPLETED ? 'The connection status moved to Completed':
						'The connection status moved to Declined'
				}`
			);
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const updateSingleConnection = async (
		values: any,
		id: string,
		callback?: (data: any) => void
	) => {
		try {
			let newData = {
				...values,
			};

			// {
			// 	"coach": "63f3a722a2f1372b939af8e0",
			// 	"coachee": "63f3a722a2f1372b939af8e0",
			// 	"reasons": [
			// 	  "This is not a good platform"
			// 	],
			// 	"status": "active",
			// 	"invitationToken": "alsdkfa-kjwkn2nsl-aklsdnlnl-klasndlnf"
			//   }

			const { data } = await api(`${APIRoutes.newConnection}/${id}`, {
				method: 'patch',
				data: newData,
			});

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
			fetchAllConnections,
			fetchMatchingConnections,
			createOne,
			updateOne,
			getOne,
			sendInvite,
			deleteConnection,
			updateConnection,
			createCoacheeSendRequest,
			updateSingleConnection,
		},
	};
});

export default useConnections;

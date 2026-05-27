import { useReducer } from 'react';
import { toast as message } from 'react-toastify';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';
import { CONNECTION_STATUS } from 'typings/enums/users';

export type ConnectionsState = {
	list: any;
	matchingCoaches: any;
	connections: any;
	loading: boolean;
	currentConnection: any;
	declineReasons: any;
	isConnectionNotActive: any;
};

const initialState: ConnectionsState = {
	list: {
		connections: [],
		meta: {},
		generalConfig: {},
	},
	matchingCoaches: {
		coaches: [],
		meta: {},
	},
	connections: [],
	currentConnection: null,
	loading: true,
	declineReasons: [],
	isConnectionNotActive: null,
};

const actions = {
	fetchConnections: createAction('CONNECTIONS_LIST'),
	resetConnections: createAction('RESET_CONNECTIONS_LIST'),
	createOne: createAction('CONNECTION_CREATE'),
	getOne: createAction('GET_ONE_CONNECTION'),
	updateConnection: createAction('UPDATE_ONE_CONNECTION'),
	fetchMatchingCoaches: createAction('MATCHING_CONNECTIONS_LIST'),
	fetchDeclineReasons: createAction('DECLINE_REASONS'),
	checkConnectionActiveStatus: createAction('GET_ACTIVE_CONNECTION_STATUS'),
	setLoading: createAction('SET_LOADING'),
};

const userReducer = createReducer<ConnectionsState>({
	[`${actions.fetchConnections}`]: (state, { payload }) => ({
		...state,
		list: {
			connections: payload?.connections || [],
			meta: payload?.meta,
			generalConfig: payload?.data?.generalConfig,
		},
		loading: false,
	}),
	[`${actions.resetConnections}`]: (state, { payload }) => ({
		...state,
		list: {
			connections: [],
			meta: {},
			generalConfig: {},
		},
		loading: true,
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentConnection: payload?.connection,
	}),
	[`${actions.updateConnection}`]: (state, { payload }) => {
		let datas = state?.list?.connections?.map((x: any) => {
			return payload?._id === x?._id
				? (x = {
						...x,
						status: payload?.status,
						meta: {
							...x.meta,
							firstMessage: x?.firstMessage || payload?.meta?.firstMessage,
						},
				  })
				: x;
		});

		return {
			...state,
			list: {
				connections: datas,
				meta: state?.list?.meta,
			},
		};
	},
	[`${actions.fetchMatchingCoaches}`]: (state, { payload }) => ({
		...state,
		matchingCoaches: {
			coaches: payload?.coaches.slice(0, 6),
			meta: payload?.meta,
		},
	}),
	[`${actions.checkConnectionActiveStatus}`]: (state, { payload }) => ({
		...state,
		isConnectionNotActive: payload,
		// checkConnectionActiveStatus: {
		// 	checkConnectionActiveStatus:
		// 	meta: payload?.data?.pagination,
		// },
	}),
	[`${actions.fetchDeclineReasons}`]: (state, { payload }) => ({
		...state,
		declineReasons: payload?.modeInfo?.reason,
	}),
	[`${actions.setLoading}`]: (state, { payload }) => ({
		...state,
		loading: payload,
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
			dispatch(actions.setLoading(true));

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

			const { data } = await api(`${APIRoutes.connections}?${buildQuery(queryParams)}`, {
				method: 'get',
			});

			if (queryParams?.save === undefined) dispatch(actions.fetchConnections(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};
	const resetConnections = async () => {
		dispatch(actions.resetConnections());
	};

	const fetchMatchingCoaches = async (
		userId: string,
		queryParams: any,
		callback?: (data: any, error?: any) => void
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

			const { data } = await api(
				`${APIRoutes.fetchMatchingCoaches}/${userId}/matching-coaches`,
				{
					method: 'get',
				}
			);

			dispatch(actions.fetchMatchingCoaches(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			callback('', error);
			message.error(error.message);
		}
	};

	const getCoacheeConnectionStatus = async (userId: string, callback?: (data: any) => void) => {
		try {
			const { data } = await api(
				`${APIRoutes.connectionAvailablityCheck}/${userId}/availability`,
				{
					method: 'get',
				}
			);

			//let status = data?.data?.status === 'active' || data?.data?.status === 'invited';

			let status = data?.available; // If connection is active or requested, false will come

			dispatch(actions.checkConnectionActiveStatus(status));

			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.connections, {
				method: 'post',
				data: {
					...values,
					coach: values?.coach?._id || values?.coach,
					coachee: values?.coachee?._id || values?.coachee,
					orgGroupCodeId: values?.coachee?.orgGroupCodeId,
				},
			});

			message.success('Connection send request successfully');

			dispatch(actions.createOne(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
			if (typeof callback === 'function') {
				callback(null);
			}
		}
	};

	const getOne = async (id: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.connections}/${id}`, {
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
			const { data } = await api(`${APIRoutes.connections}/${id}`, {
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

	const sendInvite = async (values: any, callback?: (data: any, error?: any) => void) => {
		try {
			let messageText = 'Invitation sent successfully';
			let url = values?._id
				? APIRoutes.resendConnectionInvite
				: APIRoutes.newConnectionInvite;
			if (values?._id) {
				delete values._id;
				messageText = 'Invitation sent successfully';
			}
			const { data } = await api(url, {
				method: 'post',
				data: { ...values },
			});
			message.success(messageText);
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
			if (typeof callback === 'function') {
				callback('', error.message);
			}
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

	const deleteConnection = async (ids: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.connections}`, {
				method: 'delete',
				data: {
					connections: ids,
				},
			});
			message.success('Connections deactivated successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
			if (typeof callback === 'function') {
				callback(null);
			}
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

			const { data } = await api(`${APIRoutes.connections}/${values?._id}`, {
				method: 'put',
				data: newData,
			});
			if (values?.userType === 'admin') {
				message.success(
					`${
						values?.status === CONNECTION_STATUS.ACTIVE
							? 'The connection status moved to Active'
							: values?.status === CONNECTION_STATUS.DISCONTINUED
							? 'The connection status moved to Break'
							: values?.status === CONNECTION_STATUS.COMPLETED
							? 'The connection status moved to Completed'
							: 'The connection status moved to Declined'
					}`
				);
			} else {
				message.success(
					`The coaching request has been ${
						values?.status === CONNECTION_STATUS.ACTIVE
							? 'accepted'
							: values?.status === CONNECTION_STATUS.DISCONTINUED
							? 'broken'
							: 'declined'
					}`
				);
			}
			dispatch(actions.updateConnection(data?.connection));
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

			const { data } = await api(`${APIRoutes.connections}/${id}`, {
				method: 'put',
				data: newData,
			});

			dispatch(actions.updateConnection(data?.connection));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchDeclineReasons = async (queryParams: any, callback?: (data: any) => void) => {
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

			const { data } = await api(`${APIRoutes.fetcDeclineReasons}`, {
				method: 'get',
			});

			dispatch(actions.fetchDeclineReasons(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const getTwilioToken = async (identity: string) => {
		try {
			if (identity) {
				const { data } = await api(`${APIRoutes.twilioToken}?email=${identity}`, {
					method: 'get',
				});

				return data?.twilio?.token;
			}

			// if (identity) {
			// 	const response = await fetch(`http://localhost:5000/auth/user/${identity}`)
			// 	const responseJson = await response.json()
			// 	return responseJson.token
			// }
		} catch (error) {
			message.error(error.message);
		}
	};

	const notify = async (payload: any) => {
		try {
			const { data } = await api(`/messages/counts`, {
				method: 'post',
				data: { ...payload },
			});

			// if (identity) {
			// 	const response = await fetch(`http://localhost:5000/auth/user/${identity}`)
			// 	const responseJson = await response.json()
			// 	return responseJson.token
			// }
		} catch (error) {
			message.error(error.message);
		}
	};

	return {
		state,
		actions: {
			fetchAllConnections,
			fetchMatchingCoaches,
			getCoacheeConnectionStatus,
			createOne,
			updateOne,
			getOne,
			sendInvite,
			deleteConnection,
			updateConnection,
			createCoacheeSendRequest,
			updateSingleConnection,
			fetchDeclineReasons,
			getTwilioToken,
			notify,
			resetConnections,
		},
	};
});

export default useConnections;

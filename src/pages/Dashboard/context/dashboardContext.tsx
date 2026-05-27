import { message } from 'antd';
import { useReducer } from 'react';
import { api } from 'utils/api/api';
import { createAction, createContainer, createReducer } from 'utils/context';
import * as APIRoutes from './APIRoutes';

export type StateType = {
	totalCodes: any;
};

const initialState: StateType = {
	totalCodes: {},
};

const actions = {
	fetchTotalCodes: createAction('TOTAL_CODES_LIST'),
};

const reducer = createReducer<StateType>({
	[`${actions.fetchTotalCodes}`]: (state, { payload }) => ({
		...state,
		stats: payload?.data?.stats,
	}),
});

export const {
	useContext: useDashboard,
	Context: DashboardContext,
	Provider: DashboardProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(reducer, {
		...initialState,
	});

	const sendSupervisorRequest = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.sendSupervisorRequest}`, {
				method: 'post',
				data: values,
			});
			if (typeof callback === 'function') {
				message.success('Request sent successfully');
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchDashboardData = async (id: string, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.dashboardCoaches}/${id}/dashboard`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	// Organization Start
	const fetchTotalCodes = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.totalCodes}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalConnectionRequests = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.totalConnectionRequests}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalTGCCoachees = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.totalTGCCoachees}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalCoachingHours = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.totalCoachingHours}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};
	// Organization End

	// Coach Start
	const fetchTotalCoaches = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.coaches}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalEngagements = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.totalCoachEngagements}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalTGCCoaches = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.tgcCoaches}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchProfileCompletedCoaches = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.profileCompleted}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalCoachCapacity = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.coachesCapacities}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTotalTGCInvitedCoachees = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.invitedCoachees}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchEhuddleCoaches = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.ehuddleCoaches}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchEhuddleCoachees = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.ehuddleCoachees}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};
	// Coach End

	// Subscription Start

	const fetchRevenues = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.revenues}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchCoaches = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.totalCoaches}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchSubscribers = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.subscribers}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchCredits = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.credits}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchFreeCredits = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.freeCredits}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchUsersSignup = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.usersSignup}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchPurchases = async (callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes.purchases}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};
	// Subscription End

	// Feature TGC Start
	const fetchChartData = async (URL_VALUE: string, callback?: (data: any) => void) => {
		try {
			const { data } = await api(`${APIRoutes[URL_VALUE]}`, {
				method: 'get',
			});
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	// Feature TGC End

	return {
		state,
		actions: {
			sendSupervisorRequest,
			fetchDashboardData,
			//Organization
			fetchTotalCodes,
			fetchTotalConnectionRequests,
			fetchTotalTGCCoachees,
			fetchTotalCoachingHours,
			//Coach
			fetchTotalCoaches,
			fetchTotalEngagements,
			fetchTotalTGCCoaches,
			fetchProfileCompletedCoaches,
			fetchTotalCoachCapacity,
			fetchTotalTGCInvitedCoachees,
			fetchEhuddleCoaches,
			fetchEhuddleCoachees,
			//Subscription
			fetchRevenues,
			fetchCoaches,
			fetchSubscribers,
			fetchCredits,
			fetchFreeCredits,
			fetchUsersSignup,
			fetchPurchases,

			fetchChartData,
		},
	};
});

export default useDashboard;

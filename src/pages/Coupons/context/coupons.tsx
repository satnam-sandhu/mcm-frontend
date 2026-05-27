import { toast as message } from 'react-toastify';
import { useReducer } from 'react';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';

export type CouponsState = {
	list: any;
	loading: boolean;
	currentCoupon: any;
};

const initialState: CouponsState = {
	list: {
		coupons: [],
		meta: {},
	},
	currentCoupon: null,
	loading: true,
};

const actions = {
	fetchCoupons: createAction('COUPONS_LIST'),
	createOne: createAction('TAG_CREATE'),
	getOne: createAction('GET_ONE_TAG'),
};

const couponReducer = createReducer<CouponsState>({
	[`${actions.fetchCoupons}`]: (state, { payload }) => ({
		...state,
		list: {
			tags: payload.coupons,
			meta: payload?.meta,
		},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentCoupon: payload.coupon,
	}),
});

export const {
	useContext: useCoupons,
	Context: CouponContext,
	Provider: CouponProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(couponReducer, {
		...initialState,
	});

	const fetchCoupons = async (queryParams: any, callback?: (data: any) => void) => {
		try {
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

			const { data } = await api(`${APIRoutes.coupons}?${buildQuery(queryParams)}`, {
				method: 'get',
			});
			dispatch(actions.fetchCoupons(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.coupons, {
				method: 'post',
				data: { ...values },
			});
			message.success('Coupon is created successfully');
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
			const { data } = await api(`${APIRoutes.coupons}/${id}`, {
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
			const { data } = await api(`${APIRoutes.coupons}/${id}`, {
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

	const deleteCoupon = async (
		couponDetails: any,
		isSingleMode = true,
		callback?: (data: any) => void
	) => {
		try {
			let url = isSingleMode
				? `${APIRoutes.coupons}/${couponDetails?._id}`
				: `${APIRoutes.coupons}`;
			const { data } = await api(url, {
				method: 'delete',
			});
			message.success('Coupon deleted successfully');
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
			fetchCoupons,
			createOne,
			updateOne,
			getOne,
			deleteCoupon,
		},
	};
});

export default useCoupons;

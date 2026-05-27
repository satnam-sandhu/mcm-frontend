import { toast as message } from 'react-toastify';
import { useReducer } from 'react';

import { api } from 'utils/api/api';
import { buildQuery } from 'utils/buildQuery';
import * as APIRoutes from './APIRoutes';
import { createAction, createContainer, createReducer } from 'utils/context';

export type TagsState = {
	list: any;
	tagTypes: any;
	loading: boolean;
	currentTag: any;
};

const initialState: TagsState = {
	list: {
		tags: [],
		meta: {},
	},
	tagTypes: [],
	currentTag: null,
	loading: true,
};

const actions = {
	fetchTags: createAction('TAGS_LIST'),
	createOne: createAction('TAG_CREATE'),
	getOne: createAction('GET_ONE_TAG'),
	fetchTagTypes: createAction('TAG_TYPES'),
	resetTagTypes: createAction('RESET_TAG_TYPES'),
};

const tagReducer = createReducer<TagsState>({
	[`${actions.fetchTags}`]: (state, { payload }) => ({
		...state,
		list: {
			tags: payload.tags,
			meta: payload?.meta,
		},
	}),
	[`${actions.getOne}`]: (state, { payload }) => ({
		...state,
		currentTag: payload.tag,
	}),
	[`${actions.fetchTagTypes}`]: (state, { payload }) => ({
		...state,
		tagTypes: payload.tagTypes || payload.data,
	}),
	[`${actions.resetTagTypes}`]: (state, { payload }) => ({
		...state,
		tagTypes: [],
	}),
});

export const {
	useContext: useTags,
	Context: TagContext,
	Provider: TagProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(tagReducer, {
		...initialState,
	});

	const fetchTags = async (queryParams: any, callback?: (data: any) => void) => {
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

			const { data } = await api(`${APIRoutes.tags}?${buildQuery(queryParams)}`, {
				method: 'get',
			});
			dispatch(actions.fetchTags(data));
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const createOne = async (values: any, callback?: (data: any) => void) => {
		try {
			const { data } = await api(APIRoutes.tags, {
				method: 'post',
				data: { ...values },
			});
			message.success('Tag is created successfully');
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
			const { data } = await api(`${APIRoutes.tags}/${id}`, {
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
			const { data } = await api(`${APIRoutes.tags}/${id}`, {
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

	const deleteTag = async (ids: any, callback?: (data: any) => void) => {
		try {
			let url = `${APIRoutes.tags}`;
			const { data } = await api(url, {
				method: 'delete',
				data: {
					tags: ids,
				},
			});
			message.success('Tag deleted successfully');
			if (typeof callback === 'function') {
				callback(data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	const fetchTagTypes = async (queryParams: any, callback?: (data: any) => void) => {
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

			if (queryParams?.page === 1) {
				actions.resetTagTypes([]);
			}

			const { data } = await api(`${APIRoutes.tagTypes}?${buildQuery(queryParams)}`, {
				method: 'get',
			});
			dispatch(actions.fetchTagTypes(data));
			if (typeof callback === 'function') {
				callback(data?.data);
			}
		} catch (error) {
			message.error(error.message);
		}
	};

	return {
		state,
		actions: {
			fetchTags,
			createOne,
			updateOne,
			getOne,
			deleteTag,
			fetchTagTypes,
		},
	};
});

export default useTags;

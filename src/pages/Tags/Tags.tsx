import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { TagsDetail } from './TagsDetail';
import { TagsList } from './TagsList';

import { TagProvider } from './context/tags';

export interface TagsProps {}

export const TagsPage: FC<TagsProps> = (_props: TagsProps) => {
	return (
		<TagProvider>
			<Routes>
				<Route path={`/add`} element={<TagsDetail />} />
				<Route path={`/:mode/:id`} element={<TagsDetail />} />
				<Route path={`/`} element={<TagsList />} />
			</Routes>
		</TagProvider>
	);
};

import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { CohortsList } from './CohortsList';
import { CohortsDetail } from './CohortsDetail';

import { CohortProvider } from './context/cohorts';
import { SchoolProvider } from 'pages/Schools/context/schools';

export interface CohortsProps {}

export const CohortsPage: FC<CohortsProps> = (_props: CohortsProps) => {
	return (
		<CohortProvider>
			<SchoolProvider>
				<Routes>
					<Route path={`/add`} element={<CohortsDetail />} />
					<Route path={`/:mode/:id`} element={<CohortsDetail />} />
					<Route path={`/`} element={<CohortsList />} />
				</Routes>
			</SchoolProvider>
		</CohortProvider>
	);
};

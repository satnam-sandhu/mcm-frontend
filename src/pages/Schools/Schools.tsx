import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { SchoolsDetail } from './SchoolsDetail';
import { SchoolsList } from './SchoolsList';

import { SchoolProvider } from './context/schools';
import { CohortProvider } from 'pages/Cohorts/context/cohorts';

export interface SchoolsProps {}

export const SchoolsPage: FC<SchoolsProps> = (_props: SchoolsProps) => {
	return (
		<SchoolProvider>
			<CohortProvider>
				<Routes>
					<Route path={`/add`} element={<SchoolsDetail />} />
					<Route path={`/:mode/:id`} element={<SchoolsDetail />} />
					<Route path={`/`} element={<SchoolsList />} />
				</Routes>
			</CohortProvider>
		</SchoolProvider>
	);
};

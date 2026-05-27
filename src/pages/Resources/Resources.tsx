import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { ResourcesDetail } from './ResourcesDetail';
import { CoachResourcesDetail } from './CoachResourcesDetail';
import { ResourcesList } from './ResourcesList';

import { ResourceProvider } from './context/resources';
import { SchoolProvider } from 'pages/Schools/context/schools';
import { TagProvider } from 'pages/Tags/context/tags';

export interface ResourcesProps {
	userType: string;
}

export const ResourcesPage: FC<ResourcesProps> = (_props: ResourcesProps) => {
	const { userType } = _props;
	return (
		<ResourceProvider>
			<SchoolProvider>
				<TagProvider>
					<Routes>
						<Route path={`/add`} element={<ResourcesDetail />} />
						<Route
							path={`/:mode/:id`}
							element={
								userType === 'coach' ? (
									<CoachResourcesDetail />
								) : (
									<ResourcesDetail />
								)
							}
						/>
						<Route path={`/:mode/:id/old`} element={<ResourcesDetail />} />
						<Route path={`/`} element={<ResourcesList {..._props} />} />
					</Routes>
				</TagProvider>
			</SchoolProvider>
		</ResourceProvider>
	);
};

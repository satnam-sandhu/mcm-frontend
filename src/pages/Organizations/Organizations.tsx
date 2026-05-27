import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { UserProvider } from 'pages/Users/context/users';
import { OrganizationProvider } from './context/organizations';
import { OrganizationsDetail } from './OrganizationsDetail';
import { OrganizationsList } from './OrganizationsList';
import { CodesList } from './CodesList';
import { ViewDetail } from './ViewDetail';
import { CodesDetail } from './CodesDetail';
import { WelcomeKitMailPreview } from './WelcomeKitMailPreview';

export interface UsersProps {}

export const OrganizationsPage: React.FC<UsersProps> = (_props: UsersProps) => {
	return (
		<UserProvider>
			<OrganizationProvider>
				<Routes>
					<Route path={`/:page/add`} element={<OrganizationsDetail />} />
					<Route path={`/:page/edit/:id`} element={<OrganizationsDetail />} />

					<Route path={`/:id/:page/add`} element={<OrganizationsDetail />} />

					<Route path={`/:id/:page/edit/:groupId`} element={<OrganizationsDetail />} />

					<Route path={`/view/:id`} element={<ViewDetail />} />

					<Route path={`/preview`} element={<WelcomeKitMailPreview />} />

					<Route path={`/all-codes/view/:id`} element={<CodesDetail />} />

					<Route path={`/all-codes`} element={<CodesList />} />

					<Route path={`/`} element={<OrganizationsList />} />
				</Routes>
			</OrganizationProvider>
		</UserProvider>
	);
};

import { UserProvider } from 'pages/Users/context/users';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ReportProvider } from './context/reports';
import { TagProvider } from 'pages/Tags/context/tags';
import { ConnectionProvider } from 'pages/Connections/context/connections';
import { Details } from './Details';
import { ReportsList } from './ReportsList';
import { ReportAddEditDetail } from './ReportAddEditDetail';

export interface PageProps {}

export const ReportsPage: React.FC<PageProps> = (_props: PageProps) => {
	return (
		<ReportProvider>
			<UserProvider>
				<ConnectionProvider>
					<TagProvider>
						<Routes>
							<Route path="/" element={<ReportsList />} />
							<Route path="/:page" element={<ReportsList />} />
							<Route path="/:page/details" element={<Details />} />
							<Route path="/:page/:mode" element={<ReportAddEditDetail />} />
							<Route path="/:page/:mode/:id" element={<ReportAddEditDetail />} />
							{/* <Route path="/upload" element={<ReportAddEditDetail />} /> */}
						</Routes>
					</TagProvider>
				</ConnectionProvider>
			</UserProvider>
		</ReportProvider>
	);
};

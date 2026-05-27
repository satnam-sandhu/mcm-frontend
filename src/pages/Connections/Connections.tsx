import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { RequestsList } from './RequestsList';
import { ExistConnectionList } from './ExistConnectionList';
import { MatchingCoachesList } from './MatchingCoachesList';
import { AdminConnectionsList } from './AdminConnectionsList';

import { ConnectionAddEditDetail } from './ConnectionAddEditDetail';
import { AdminConnectionViewDetail } from './ConnectionViewDetail/AdminConnectionViewDetail';
import { CoachConnectionViewDetail } from './ConnectionViewDetail';
//import { SessionViewDetail } from './ConnectionViewDetail/SessionViewDetail';

import { ConnectionProvider } from './context/connections';
import { UserProvider } from 'pages/Users/context/users';
import { ReportProvider } from 'pages/Reports/context/reports';
import { MessageProvider } from 'pages/Messages/context/messages';
import { SessionProvider } from 'pages/Session/context/sessions';

import useAuth from 'pages/Auth/context/Authentication';
import { OrganizationProvider } from 'pages/Organizations/context/organizations';

export interface SchoolsProps {}

export const ConnectionsPage: FC<SchoolsProps> = (_props: SchoolsProps) => {
	const {
		state: { user, currentPortal },
	} = useAuth();

	return (
		<OrganizationProvider>
			<ConnectionProvider>
				<MessageProvider>
					<UserProvider>
						<ReportProvider>
							<SessionProvider>
								<Routes>
									<Route path={`/add`} element={<ConnectionAddEditDetail />} />
									<Route path={`/:page`} element={<ConnectionAddEditDetail />} />

									{/* Coache Routes */}
									{currentPortal === 'coach' && (
										<>
											<Route
												path={`/`}
												element={
													<ExistConnectionList userType={currentPortal} />
												}
											/>
											<Route
												path={`/coaching`}
												element={
													<ExistConnectionList userType={currentPortal} />
												}
											/>
											<Route
												path={`/requests`}
												element={<RequestsList userType={currentPortal} />}
											/>
											<Route
												path={`/view/:id`}
												element={
													<CoachConnectionViewDetail
														userType={currentPortal}
													/>
												}
											/>
										</>
									)}

									{/* Coachee Routes */}
									{currentPortal === 'coachee' && (
										<>
											<Route
												path={`/`}
												element={
													<ExistConnectionList userType={currentPortal} />
												}
											/>
											<Route
												path={`/search`}
												element={
													<MatchingCoachesList
														userType={currentPortal}
														user={user}
													/>
												}
											/>
											<Route
												path={`/requests`}
												element={<RequestsList userType={currentPortal} />}
											/>
											<Route
												path={`/view/:id`}
												element={
													<CoachConnectionViewDetail
														userType={currentPortal}
													/>
												}
											/>
										</>
									)}

									{/* Admin Routes */}
									{currentPortal === 'admin' && (
										<>
											<Route path={`/`} element={<AdminConnectionsList />} />
											{/* <Route
												path={`/session/view`}
												element={<SessionViewDetail />}
											/> */}
											<Route
												path={`/view/:id`}
												element={<AdminConnectionViewDetail />}
											/>
										</>
									)}
								</Routes>
							</SessionProvider>
						</ReportProvider>
					</UserProvider>
				</MessageProvider>
			</ConnectionProvider>
		</OrganizationProvider>
	);
};

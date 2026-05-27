import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SessionListPage } from './SessionListPage';
import { SchedulePage } from './SchedulePage';
import { SessionDetailPage } from './SessionDetailPage';
import { FeedbackPage } from './Feedback';
import { SessionEndPage } from './SessionEnd';
import { ReflectionPage } from './ReflectionPage';
// import { WaitingPage } from './WaitingPage';
import { Suspense } from 'react';
import { Loader } from 'atoms';

import { UserProvider } from 'pages/Users/context/users';
import { SessionProvider } from './context/sessions';
import { ConnectionProvider } from 'pages/Connections/context/connections';
import { TagProvider } from 'pages/Tags/context/tags';

export interface SessionsProps {}

export const RoutePage: React.FC<SessionsProps> = (
	_props: SessionsProps
) => {
	return (
		<Suspense fallback={<Loader />}>
			<UserProvider>
				<SessionProvider>
					<ConnectionProvider>
					<TagProvider>
						<Routes>
							<Route path={`/`} element={<SessionListPage/>} />
							<Route path={`/schedule`} element={<SchedulePage/>} />
							<Route path={`/:id`} element={<SessionDetailPage/>} />
							<Route path={`/feedback/:id`} element={<FeedbackPage/>} />
							<Route path={`/sessionEnd/:id`} element={<SessionEndPage/>} />
							<Route path={`/editReflection/:id`} element={<ReflectionPage/>} />
							{/*<Route path={`/waitingRoom`} element={<WaitingPage/>} /> */}
							</Routes>
						</TagProvider>
					</ConnectionProvider>
				</SessionProvider>
			</UserProvider>
		</Suspense>
	);
};
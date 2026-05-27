import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { AdminSessionsList } from './AdminSessionsList';
import { SessionDetail } from './SessionDetail';
import { SessionViewDetail } from './SessionViewDetail/SessionViewDetail';
//import { SessionViewDetail } from './SessionViewDetail/SessionViewDetail';

import { SessionProvider } from 'pages/Session/context/sessions';
import { UserProvider } from 'pages/Users/context/users';
import useAuth from 'pages/Auth/context/Authentication';

export interface SchoolsProps {}

export const AdminSessionsPage: FC<SchoolsProps> = (_props: SchoolsProps) => {
	const {
		state: {
			//user,
			currentPortal,
		},
	} = useAuth();

	return (
		<SessionProvider>
			<UserProvider>
				<Routes>
					<Route path={`/add`} element={<SessionDetail />} />
					<Route path={`/:page`} element={<SessionDetail />} />

					{/* Admin Routes */}
					{currentPortal === 'admin' && (
						<>
							<Route path={`/`} element={<AdminSessionsList />} />
							<Route path={`/session/view/:id`} element={<SessionViewDetail />} />
							<Route path={`/view/:id`} element={<SessionViewDetail />} />
						</>
					)}
				</Routes>
			</UserProvider>
		</SessionProvider>
	);
};

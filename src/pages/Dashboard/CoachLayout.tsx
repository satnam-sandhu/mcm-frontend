import useAuth from 'pages/Auth/context/Authentication';
//import { UserProvider } from 'pages/Users/context/users';
import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';
import {
	//useLocation,
	Navigate,
} from 'react-router';
import { Layout } from 'templates';
//import { UserType } from 'typings/enums/users';
import { CommonDashboard } from './CommonDashboard';
import { Profile } from 'pages/Profile/Profile';
import TasksPage from 'pages/Tasks';
import ResourcesPage from 'pages/Resources';
import ConnectionsPage from 'pages/Connections';
import MessagePage from 'pages/Messages';
import { OtherProfile } from 'pages/Profile/OtherProfile';
import SessionsPage from 'pages/Session';
//import CompleteProfile from 'pages/Auth/CompleteProfile';

export type CoachLayoutProps = {};

export const CoachLayout: FC<CoachLayoutProps> = (props) => {
	//const location = useLocation();
	const {
		state: { user, currentPortal },
		actions: { switchProtal },
	} = useAuth();

	if (!user) {
		return null;
	}

	const roles = user?.roles;

	// if (location?.pathname === '/coach') {
	// 	return <Navigate to="/coach/home" />;
	// }

	if (user?.role?.name === 'coach' || roles?.[0]?.name?.toLowerCase() === 'coach') {
		if (currentPortal !== 'coach') {
			switchProtal('coach');
		}

		if (!user?.meta?.basicProfileCompleted) {
			return <Navigate to="/coach/complete-profile" />;
		}

		return (
			// <UserProvider>
			<Layout userType={'coach'}>
				<Routes>
					<Route path={`/home`} element={<CommonDashboard />} />
					{/* <Route path={`/complete-profile`} element={<CompleteProfile />} /> */}
					<Route path={`/sessions/*`} element={<SessionsPage />} />
					<Route path={`/profile/:page`} element={<Profile />} />
					<Route path={`/other-profile/:id`} element={<OtherProfile />} />
					<Route path={`/messages/*`} element={<MessagePage />} />
					<Route path={`/connections/*`} element={<ConnectionsPage />} />
					<Route path={`/tasks/*`} element={<TasksPage userType="coach" />} />
					<Route path={`/resources/*`} element={<ResourcesPage userType="coach" />} />
					<Route path={`/reports`} element={<div>reports</div>} />
					<Route path={`/coach`} element={<Navigate to="/coach/home" />} />
				</Routes>
			</Layout>
			// </UserProvider>
		);
	} else {
		return <Navigate to="/unauthorized" />;
	}
};

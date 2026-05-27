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
import { CommonDashboard } from 'pages/Dashboard/CommonDashboard';
import { Profile } from 'pages/Profile/Profile';
import { OtherProfile } from 'pages/Profile/OtherProfile';
import CompleteProfile from 'pages/Auth/CompleteProfile';
import MessagePage from 'pages/Messages';
import TasksPage from 'pages/Tasks';
import ConnectionsPage from 'pages/Connections';
import SessionsPage from 'pages/Session';

export type ClientLayoutProps = {};

export const ClientLayout: FC<ClientLayoutProps> = (props) => {
	//const location = useLocation();
	const {
		state: { user, currentPortal },
		actions: { switchProtal },
	} = useAuth();

	if (!user) {
		return null;
	}

	const roles = user?.roles;

	if (user?.role?.name === 'coachee' || roles?.[0]?.name?.toLowerCase() === 'coachee') {
		if (currentPortal !== 'coachee') {
			switchProtal('coachee');
		}

		return (
			<Layout userType={'coachee'}>
				<Routes>
					<Route path={`/home`} element={<CommonDashboard />} />
					<Route path={`/complete-profile`} element={<CompleteProfile />} />
					<Route path={`/sessions/*`} element={<SessionsPage />} />
					<Route path={`/profile/:page`} element={<Profile />} />
					<Route path={`/other-profile/:id`} element={<OtherProfile />} />
					<Route path={`/messages/*`} element={<MessagePage />} />
					<Route path={`/connections/*`} element={<ConnectionsPage />} />
					<Route path={`/tasks/*`} element={<TasksPage userType="coachee" />} />
					<Route path={`/resources`} element={<div>resources</div>} />
					<Route path={`/reports`} element={<div>reports</div>} />
					<Route path={`/coachee`} element={<Navigate to="/coachee/home" />} />
				</Routes>
			</Layout>
		);
	} else {
		// return <Navigate to="/unauthorized" />;
	}
};

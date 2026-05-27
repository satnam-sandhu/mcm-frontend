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
import { AdminDashboard } from 'pages/Dashboard/AdminDashboard';
import { Profile } from 'pages/Profile/Profile';
import UsersPage from 'pages/Users';
import SchoolsPage from 'pages/Schools';
import CohortsPage from 'pages/Cohorts';
import MessagePage from 'pages/Messages';
import OrganizationsPage from 'pages/Organizations';
import ResourcesPage from 'pages/Resources';
import TagsPage from 'pages/Tags';
import CouponsPage from 'pages/Coupons';
//import TasksPage from 'pages/Tasks';
import ConnectionsPage from 'pages/Connections';
import SessionsPage from 'pages/AdminSessions';
import { OtherProfile } from 'pages/Profile/OtherProfile';

export type AdminLayoutProps = {};

export const AdminLayout: FC<AdminLayoutProps> = (props) => {
	//const location = useLocation();
	const {
		state: { user, currentPortal },
		actions: { switchProtal },
	} = useAuth();

	if (!user) {
		return null;
	}

	const roles = user?.roles;

	if (user?.role?.name === 'admin' || roles?.[0]?.name === 'admin') {
		if (currentPortal !== 'admin') {
			switchProtal('admin');
		}
		return (
			// <UserProvider>
			<Layout userType={'admin'}>
				<Routes>
					<Route path={`/home/*`} element={<AdminDashboard />} />
					<Route path={`/schools/*`} element={<SchoolsPage />} />
					<Route path={`/cohorts/*`} element={<CohortsPage />} />
					<Route path={`/organizations/*`} element={<OrganizationsPage />} />
					<Route path={`/tags/*`} element={<TagsPage />} />
					<Route path={`/resources/*`} element={<ResourcesPage userType="admin" />} />
					{/* <Route path={`/tasks/*`} element={<TasksPage userType="coachee" />} /> */}
					<Route path={`/sessions/*`} element={<SessionsPage />} />
					<Route path={`/users/*`} element={<UsersPage />} />
					<Route path={`/profile/:page`} element={<Profile />} />
					<Route path={`/other-profile/:id`} element={<OtherProfile />} />
					<Route path={`/messages/*`} element={<MessagePage />} />
					<Route path={`/connections/*`} element={<ConnectionsPage />} />
					<Route path={`/coupons/*`} element={<CouponsPage />} />
					<Route path={`/tasks`} element={<div>Tasks</div>} />
					{/* <Route path={`/resources`} element={<div>Resources</div>} /> */}
					<Route path={`/reports`} element={<div>Reports</div>} />
					<Route path={`/admin`} element={<Navigate to="/admin/home" />} />
				</Routes>
			</Layout>
			// </UserProvider>
		);
	} else {
		return <Navigate to="/unauthorized" />;
	}
};

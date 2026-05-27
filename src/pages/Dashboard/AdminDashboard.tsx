import React, { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { Text } from 'atoms';
import BodyContainer from 'molecules/BodyContainer';
import { Organization } from './AdminDashboardWidgets/Organization';
import { Coach } from './AdminDashboardWidgets/Coach';
import { Subscription } from './AdminDashboardWidgets/Subscription';
import { FeaturesTGC } from './AdminDashboardWidgets/FeaturesTGC';

import useDashboard, { DashboardProvider } from 'pages/Dashboard/context/dashboardContext';
import useAuth from 'pages/Auth/context/Authentication';

interface AdminDashboardProps {}

const Dashboard: FC<AdminDashboardProps> = () => {
	const {
		//actions: { fetchAllStats },
		state: { stats },
	} = useDashboard();

	const {
		state: { currentPortal, user },
	} = useAuth();

	return (
		<BodyContainer bg="transparent">
			<Text
				fontFamily="Archivo-Bold"
				fontSize="28.43px"
				lineHeight="110%"
				color="primary.50"
				mb="4rem"
			>
				Hi {user?.firstName || ''} {user?.lastName || ''}
			</Text>

			<Routes>
				<Route path={`/`} element={<Organization />} />
				<Route path={`/coach`} element={<Coach />} />
				<Route path={`/subscription`} element={<Subscription />} />
				<Route path={`/tgc`} element={<FeaturesTGC />} />
			</Routes>
		</BodyContainer>
	);
};

export const AdminDashboard: React.FC<AdminDashboardProps> = (_props: AdminDashboardProps) => {
	return (
		<DashboardProvider>
			<Dashboard />
		</DashboardProvider>
	);
};

import React, { FC } from 'react';

import { Text } from 'atoms';
import BodyContainer from 'molecules/BodyContainer';

import useAuth from 'pages/Auth/context/Authentication';
import { DashboardProvider } from 'pages/Dashboard/context/dashboardContext';

interface CoachDashboardProps {}

const Dashboard: FC<CoachDashboardProps> = () => {
	const {
		state: { user },
	} = useAuth();

	return (
		<BodyContainer bg="transparent">
			<Text fontFamily="Archivo-Bold" fontSize="28.43px" lineHeight="110%" color="primary.50">
				Hi {user?.firstName || ''} {user?.lastName || ''}
			</Text>
		</BodyContainer>
	);
};

export const CoachDashboard: React.FC<CoachDashboardProps> = (_props: CoachDashboardProps) => {
	return (
		<DashboardProvider>
			<Dashboard />
		</DashboardProvider>
	);
};

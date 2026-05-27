import {
	//Box, Grid,
	Text,
} from 'atoms';
import BodyContainer from 'molecules/BodyContainer';
import {
	//ClientTodoSection,
	//CoachingHoursStats,
	//MessagesSection,
	//MyTodoSection,
	// Supervision,
	// UpcomingSection,
	SessionsSection,
	//WelcomeSection,
	PaidCoaching,
	SupervisionRatio,
} from 'pages/Dashboard';
import useDashboard, { DashboardProvider } from 'pages/Dashboard/context/dashboardContext';
import useAuth from 'pages/Auth/context/Authentication';
import React, { FC, useEffect } from 'react';
//import tutorialHeader from '../../assets/images/tutorials/dashboard/header.png';
interface CoachDashboardProps {}

const Dashboard: FC<CoachDashboardProps> = () => {
	const {
		//actions: { fetchAllStats },
		//state: { stats },
	} = useDashboard();

	const {
		state: {
			//currentPortal,
			user,
		},
	} = useAuth();

	useEffect(() => {
		//fetchAllStats();
	}, []);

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

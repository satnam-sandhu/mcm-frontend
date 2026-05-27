import { Text } from 'atoms';
import BodyContainer from 'molecules/BodyContainer';
import // CoachingHoursStats,
// MessagesSection,
// MyTodoSection,
// SessionsSection,
//WelcomeSection,
// PaidCoaching,
// SupervisionRatio,
'pages/Coach';

import useAuth from 'pages/Auth/context/Authentication';

import React, { FC } from 'react';
interface ClientDashboardProps {}

const Dashboard: FC<ClientDashboardProps> = () => {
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

export const ClientDashboard: React.FC<ClientDashboardProps> = (_props: ClientDashboardProps) => {
	return <Dashboard />;
};

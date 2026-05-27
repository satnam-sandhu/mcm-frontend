import { Box, Grid, Text, Flex, Button } from 'atoms';
import { Link } from 'react-router-dom';
import BodyContainer from 'molecules/BodyContainer';
import {
	SupervisionStats,
	CoachingStats,
	MessagesSection,
	MyTodoSection,
	SessionsSection,
	WelcomeSection,
	FindSupervisor,
} from 'pages/Dashboard';
import useDashboard, { DashboardProvider } from 'pages/Dashboard/context/dashboardContext';
import { SessionProvider } from 'pages/Session/context/sessions';
import { TaskProvider } from 'pages/Tasks/context/tasks';
import { ConnectionProvider } from 'pages/Connections/context/connections';
import useConnections from 'pages/Connections/context/connections';
import { MessageProvider } from 'pages/Messages/context/messages';
import { findPercentage } from 'helpers/common';

import useAuth from 'pages/Auth/context/Authentication';
import React, { FC, useEffect, useState } from 'react';
interface CoachDashboardProps {
	userType?: string;
}

const Dashboard: FC<CoachDashboardProps> = ({ userType }) => {
	const [data, setData] = useState<any>();
	const [showSupervisor, setSupervisor] = useState<any>(false);
	const [fullProfilePercentage, setFullProfilePercentage] = useState<any>(0);
	const [isProfileCompleted, setProfileCompleted] = useState<any>(false);
	// const [showWelcomeSection, setWelcomeSection] = useState<any>(
	// 	localStorage.getItem('isFirstTime') === 'true'
	// );
	const [showWelcomeSection, setWelcomeSection] = useState<any>(false);

	const {
		actions: { fetchDashboardData, sendSupervisorRequest },
	} = useDashboard();

	const {
		state: { currentPortal, user, subscriptionCredits },
		actions: { getSubscriptionCredits, updateProfile, getProfile },
	} = useAuth();

	const {
		state: { list: connectionList },
	} = useConnections();

	useEffect(() => {
		getProfile(async (data: any) => {
			let total = findPercentage(currentPortal, data, true);
			setFullProfilePercentage(total);
			setProfileCompleted(data?.meta?.profileCompleted);
			if (!data?.meta?.profileCompleted)
				setTimeout(() => {
					setWelcomeSection(true);
				}, 2000);
		});
		if (currentPortal === 'coach') {
			fetchDashboardData(user?._id, (data: any) => {
				setData(data);
			});
			getSubscriptionCredits(user?._id);
		}
	}, []);

	const toggleSupervisor = () => {
		setSupervisor(!showSupervisor);
	};

	return (
		<BodyContainer bg="transparent">
			{showSupervisor ? (
				<FindSupervisor
					onClose={toggleSupervisor}
					onSubmit={(formvalues: any) => {
						sendSupervisorRequest(
							{
								...formvalues,
							},
							() => {
								setSupervisor(false);
							}
						);
					}}
					user={user}
				/>
			) : (
				<>
					<Text
						fontFamily="Archivo-Bold"
						fontSize="28.43px"
						lineHeight="110%"
						color="primary.50"
					>
						Hi {user?.firstName || ''} {user?.lastName || ''}
					</Text>
					{/* 
					{(!isProfileCompleted ||
						(showWelcomeSection && connectionList?.connections?.length === 0)) && (
						<WelcomeSection
							userType={currentPortal}
							user={user}
							closeWelcomeSection={() => {
								setWelcomeSection(!showWelcomeSection);
								localStorage.setItem('isFirstTime', 'false');
							}}
							isFullProfileCompleted={fullProfilePercentage === 100}
						/>
					)} */}

					{showWelcomeSection && user?.meta?.showWelcomesection && (
						<WelcomeSection
							userType={currentPortal}
							user={user}
							closeWelcomeSection={() => {
								setWelcomeSection(!showWelcomeSection);
								localStorage.setItem('isFirstTime', 'false');

								updateProfile(
									{
										hideMessage: true,
										meta: {
											showWelcomesection: false,
										},
									},
									() => {},
									``
								);
							}}
							isFullProfileCompleted={fullProfilePercentage === 100}
							connectionsCount={connectionList?.connections?.length}
						/>
					)}

					{currentPortal !== 'coachee' && (
						<>
							<Text
								mt="4rem"
								mb="2.4rem"
								fontFamily="Archivo-Bold"
								fontSize="22.62px"
							>
								Coaching stats
							</Text>
							<Grid gridAutoFlow="column" flex="1" gridColumnGap="2rem">
								<Grid
									gridTemplateColumns={{ xs: '1fr', md: '1.7fr 1fr' }}
									gridAutoFlow={{ xs: 'unset', md: 'column' }}
									gridColumnGap="3rem"
									gridRowGap="2rem"
									width="100%"
								>
									<CoachingStats
										stats={data}
										setIncludeSignup={() => {
											let value: any = {
												_id: user?._id,
												meta: {
													...user?.meta,
													showSignUpHours: !user?.meta?.showSignUpHours,
												},
											};

											updateProfile(
												{ ...value, hideMessage: true },
												() => {},
												`${
													user?.meta?.showSignUpHours
														? 'Unchecked hours logged in sign up'
														: 'Checked hours logged in sign up'
												}`
											);
										}}
										user={user}
									/>

									<SupervisionStats
										stats={data}
										toggleSupervisor={toggleSupervisor}
									/>
								</Grid>
							</Grid>
						</>
					)}
					<Grid
						gridAutoFlow={{ xs: 'unset', md: 'column' }}
						gridTemplateColumns={{ xs: '100%', md: '1.35fr 0.65fr' }}
						mb="2rem"
						flex="1"
						mt="4.4rem"
						gridColumnGap={{ xs: 'unset', md: '3rem' }}
					>
						<Box>
							<Box mb="3.8rem">
								<SessionsSection userType={currentPortal} />
							</Box>
							<Box>
								<MessagesSection userType={currentPortal} />
							</Box>
						</Box>
						<Box mt={{ xs: '2rem', md: '0' }}>
							<MyTodoSection todos={[]} />

							{currentPortal === 'coach' && (
								<Box mt="4rem">
									<Flex
										justifyContent={'space-between'}
										mb="2.4rem"
										display={{ xs: 'block!important', sm: 'flex!important' }}
									>
										<Text
											fontFamily="Archivo-Bold"
											fontSize="22.62px"
											mb="1rem"
										>
											Session credits
										</Text>
									</Flex>

									<Flex
										border="1px dashed #9CA3AF"
										borderRadius="5px"
										alignItems="center"
										justifyContent="center"
										flexDirection="column"
										height="200px"
										textAlign="center"
									>
										<Link to="/coach/profile/plans-and-payments">
											<Button
												variant="secondary"
												mt={{ xs: '1rem', sm: 'auto' }}
											>
												View Session credits
											</Button>
										</Link>

										{subscriptionCredits?.creditReport?.availableCredits <=
											2 && (
											<Link to="/coach/subscriptions">
												<Text mt="1rem">
													Your session credit balance is running low,
													click here to top up
												</Text>
											</Link>
										)}
									</Flex>
								</Box>
							)}
						</Box>
					</Grid>
				</>
			)}
		</BodyContainer>
	);
};

export const CommonDashboard: React.FC<CoachDashboardProps> = (_props: CoachDashboardProps) => {
	return (
		<DashboardProvider>
			<TaskProvider>
				<ConnectionProvider>
					<SessionProvider>
						<MessageProvider>
							<Dashboard />
						</MessageProvider>
					</SessionProvider>
				</ConnectionProvider>
			</TaskProvider>
		</DashboardProvider>
	);
};

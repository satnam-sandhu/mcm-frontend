import { Link } from 'react-router-dom';

import { Box, Flex, Icon, Button, Text } from 'atoms';
import { COACHEE_REGISTRATION_TYPE } from 'typings/enums/users';

import { FC } from 'react';
export type UpcomingProps = {
	userType?: string;
	user: any;
	closeWelcomeSection?: any;
	isFullProfileCompleted: boolean;
	connectionsCount?: number;
};

export const WelcomeSection: FC<UpcomingProps> = ({
	userType,
	user,
	closeWelcomeSection,
	isFullProfileCompleted,
	connectionsCount = 0,
}: UpcomingProps) => {
	console.log('isFullProfileCompleted', isFullProfileCompleted);
	if (
		(userType === 'coach' && isFullProfileCompleted && connectionsCount !== 0) ||
		(userType === 'coachee' &&
			user?.meta?.profileCompleted &&
			user?.organizationVerticalCodes?.length !== 0)
	) {
		return <></>;
	}

	return (
		<Box padding="3.2rem" bg="secondary.50" color="white.0" borderRadius="5px" mt="4.4rem">
			<Text fontFamily="bold" fontSize="22.62px" marginBottom="8px">
				Welcome to My Coaching Place
			</Text>
			<Box
				position={'absolute'}
				right="1rem"
				top="1rem"
				p="0.7rem"
				cursor="pointer"
				onClick={closeWelcomeSection}
			>
				X
			</Box>

			{userType === 'coachee' ? (
				<Text
					fontSize="16px"
					lineHeight="145.9%"
					mb="2.4rem"
					width={{ xs: '100%', md: '90%' }}
				>
					{user?.preference?.coachee?.registrationType ===
						COACHEE_REGISTRATION_TYPE.REPORT_INVITE ||
					user?.preference?.coachee?.registrationType ===
						COACHEE_REGISTRATION_TYPE.CONNECTION_INVITE
						? 'Thanks for registering. Your coach has been notified and you can see the connection by clicking on the ‘connections’ tab on the left. You can also add more details to your profile. Happy coaching!'
						: user?.preference?.coachee?.registrationType ===
						  COACHEE_REGISTRATION_TYPE.ORGANIZATION_CODE_INVITE
						? 'To get started, complete your profile and choose from a selection of coaches best matched to your requirements. Have a great journey.'
						: 'Thanks for registering, your coach will be notified. You can send a message with some suggested times for your first call. Have a great journey.'}
				</Text>
			) : (
				<Text
					fontSize="16px"
					lineHeight="145.9%"
					mb="2.4rem"
					width={{ xs: '100%', md: '80%' }}
				>
					{user?.meta?.schoolCodeVerified && user?.school?.matchingEligiblity !== 1
						? 'To get started, complete your full profile and start onboarding your coachees. Have a great journey'
						: user?.meta?.schoolCodeVerified && user?.school?.matchingEligiblity === 1
						? 'To get started, complete your profile and make yourself available to receive connection requests. Have a great journey.'
						: 'To get started, complete your full profile and start onboarding your coachees. Have a great journey'}
					{/* {user?.meta?.profileCompleted && !isFullProfileCompleted
						? `To get started, complete your full profile and start onboard your coachees. Have a great journey`
						: user?.meta?.schoolCodeVerified && user?.school?.matchingEligiblity === 1
						? 'To get started, complete your profile and make yourself available to receive connection requests. Have a great journey.'
						: `Let's start onboard your coachees. Have a great journey`} */}
				</Text>
			)}

			{/* {(userType === 'coach' &&
				user?.meta?.schoolCodeVerified &&
				!user?.meta?.profileCompleted &&
				user?.school?.matchingEligiblity === 1) ||
				(userType === 'coachee' &&
					!user?.meta?.profileCompleted &&
					user?.organizationVerticalCodes?.length !== 0)} */}

			<Flex alignItems="center" display={{ xs: 'block!important', sm: 'flex!important' }}>
				{((userType === 'coach' && !isFullProfileCompleted) ||
					(userType === 'coachee' &&
						!user?.meta?.profileCompleted &&
						user?.organizationVerticalCodes?.length !== 0)) && (
					<Link to={`/${userType}/profile/about`}>
						<Button
							variant="secondary"
							py="0.7rem"
							borderRadius="5px"
							width={{ xs: '100%', sm: 'auto' }}
							mr={{ xs: 'unset', sm: '1.6rem' }}
						>
							<Flex alignItems={'center'} fontFamily="semibold">
								<Icon
									name="docplus"
									width="20px"
									height="20px"
									cursor="pointer"
									fill="secondary.50"
									borderColor="secondary.50"
									mr="10px"
								/>
								Complete your profile
							</Flex>
						</Button>
					</Link>
				)}
				{userType === 'coach' && (
					<>
						<Link
							to={`/${userType}/connections/invite?previousPage=/coach/connections&previousText=Connections`}
						>
							<Button
								//ml={{ xs: 'unset', sm: '1.6rem' }}
								mt={{ xs: '1rem', sm: 'auto' }}
								variant="secondary"
								py="0.7rem"
								borderRadius="5px"
								width={{ xs: '100%', sm: 'auto' }}
							>
								<Flex alignItems={'center'} fontFamily="semibold">
									<Icon
										name="user"
										width="20px"
										height="20px"
										cursor="pointer"
										onClick={() => {}}
										title="Go to previous day"
										fill="secondary.50"
										borderColor="secondary.50"
										mr="10px"
									/>
									Add your coachees
								</Flex>
							</Button>
						</Link>
					</>
				)}
			</Flex>
		</Box>
	);
};

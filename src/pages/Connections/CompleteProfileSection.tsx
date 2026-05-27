import { Link } from 'react-router-dom';

import { Box, Button, Text } from 'atoms';

import { FC } from 'react';
export type UpcomingProps = { userType?: string; user: any; closeCompleteProfileSection?: any };

export const CompleteProfileSection: FC<UpcomingProps> = ({
	userType,
	user,
	closeCompleteProfileSection,
}: UpcomingProps) => {
	return (
		<>
			{((userType === 'coach' &&
				user?.meta?.schoolCodeVerified &&
				user?.meta?.matchingEligiblity === 1) ||
				(userType === 'coachee' && user?.organizationVerticalCodes?.length > 0)) &&
			!user?.meta?.profileCompleted ? (
				<Box
					bg="#FFF"
					p="1.5rem"
					alignItems={'center'}
					justifyContent={{ xs: 'start', sm: 'space-between' }}
					mb="2rem"
					boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
					borderRadius="5px"
					display={{ xs: 'block', sm: 'flex' }}
				>
					<Text fontSize={'1.6rem'} mb={{ xs: '2rem', sm: 0 }}>
						To get started, complete your profile and make yourself available to send
						connection requests
					</Text>
					<Link to={`/${userType}/profile/about`}>
						<Button>Complete your profile</Button>
					</Link>
				</Box>
			) : null}
		</>
	);
};

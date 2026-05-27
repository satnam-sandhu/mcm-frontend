import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';

import { Button, Flex, Text } from 'atoms';
import { SessionCard } from 'pages/Session/SessionCard';

import useAuth from 'pages/Auth/context/Authentication';
import useSessions from 'pages/Session/context/sessions';

export type SessionsSectionProps = {
	userType?: string;
};

export const SessionsSection: FC<SessionsSectionProps> = ({ userType }) => {
	const {
		state: { user },
	} = useAuth();

	const {
		state: { list: sessionList },
		actions: { getSessions, resetSession },
	} = useSessions();

	const { sessions } = sessionList;

	useEffect(() => {
		resetSession();
		getSessions({
			page: 1,
			limit: 1,
			startDate: moment().utc().format(),
			[userType === 'coach' ? `${userType}es` : `${userType}s`]: user?._id,
			sort: `startDateTime|ASC`,
			statuses: [2, 3, 6, 7],
		});
	}, []);

	return (
		<>
			<Flex
				justifyContent={'space-between'}
				mb="2.4rem"
				display={{ xs: 'block!important', sm: 'flex!important' }}
			>
				<Text fontFamily="Archivo-Bold" fontSize="22.62px">
					Your next session
				</Text>
				<Link to={`/${userType}/sessions`}>
					<Button
						variant="secondary"
						mt={{ xs: '1rem', sm: 'auto' }}
						width={{ xs: '100%', sm: 'unset' }}
					>
						View sessions
					</Button>
				</Link>
			</Flex>
			{sessions?.length > 0 ? (
				<SessionCard sessionData={sessions[0]} />
			) : (
				<Flex
					border="1px dashed #9CA3AF"
					borderRadius="5px"
					alignItems="center"
					justifyContent="center"
					flexDirection="column"
					height="237px"
					textAlign="center"
				>
					<Text
						color="primary.50"
						fontFamily="semibold"
						lineHeight="110%"
						width="100%"
						mb="1.6rem"
						fontSize="16px"
					>
						No sessions yet
					</Text>
					<Text width="100%">Your upcoming sessions will be shown here</Text>
				</Flex>
			)}
		</>
	);
};

import { Avatar } from 'antd';
import { Box, Button, Flex, Icon, Text } from 'atoms';
import { profilePlaceholder } from 'helpers/common';
import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useAuth from 'pages/Auth/context/Authentication';
import useConnections from 'pages/Connections/context/connections';
import useSessions from 'pages/Session/context/sessions';

export interface UsersProps {
	connection: any;
	sessionId: string;
}

export const ConnectionCard: FC<UsersProps> = ({ connection, sessionId }: UsersProps) => {
	const {
		state: { currentPortal: userType, user },
	} = useAuth();

	const {
		state: { list: sessionList },
		actions: { getSessions },
	} = useSessions();

	const {
		state: { currentConnection: connectionDetails },
		actions: { getOne },
	} = useConnections();

	const navigate = useNavigate();

	const [previousId, setPreviousId] = useState<string>();
	const [nextId, setNextId] = useState<string>();
	const [localUser, setLocalUser] = useState<any>({});
	const [currentSessionId, setCurrentSessionId] = useState<string>('');

	useEffect(() => {
		if (connection?._id) {
			getOne(connection?._id);
			getSessions({
				all: true,
				connection: connection?._id,
				sort: 'startDateTime|ASC',
			});
		}
		if (sessionId) {
			setCurrentSessionId(sessionId);
		}
	}, [connection?._id]);

	useEffect(() => {
		if (sessionId) {
			setCurrentSessionId(sessionId);
		}
	}, []);

	useEffect(() => {
		if (currentSessionId && connectionDetails && sessionList.sessions) {
			const currentId = sessionList.sessions?.findIndex(
				(obj: any) => obj._id === currentSessionId
			);
			if (currentId > -1 && currentId < sessionList.sessions?.length - 1) {
				setNextId(sessionList.sessions[currentId + 1]?._id);
			} else {
				setNextId('');
			}
			if (currentId > 0) {
				setPreviousId(sessionList.sessions[currentId - 1]?._id);
			} else {
				setPreviousId('');
			}
		}
	}, [connectionDetails, currentSessionId, sessionList.sessions]);

	useEffect(() => {
		const localUser1 =
			userType === 'coach' ? connectionDetails?.coachee : connectionDetails?.coach;
		setLocalUser(localUser1);
	}, [connectionDetails]);

	return (
		<Box p="32px" bg="#FFFFFF" width="100%" className="box-shadow">
			<Flex justifyContent="center">
				<Avatar
					size={96}
					src={profilePlaceholder({ profileImage: localUser?.images?.[0] }, true)}
				/>
			</Flex>
			{connectionDetails && (
				<Text
					textAlign="center"
					fontFamily="Archivo-Bold"
					fontSize="22px"
					lineHeight="110%"
					mt="16px"
				>
					{`${localUser?.firstName} ${localUser?.lastName}`}
				</Text>
			)}
			<Text textAlign="center" fontSize="16px">
				{connectionDetails?.coachee?.organizationVerticalCodes?.[0]?.organizationVertical
					?.organization?.name || ''}
			</Text>
			<Box height="1px" bg="grey.200" my="24px" />
			{connectionDetails?.sessionPackage && (
				<>
					<Text fontSize="14px">Session package</Text>
					<Text fontSize="14px" fontWeight="600" mb="16px">
						{connectionDetails?.sessionPackage?.label}
					</Text>
				</>
			)}

			<Text fontSize="14px">Completed sessions</Text>
			{connectionDetails?.organizationVerticalCode ? (
				<Text fontSize="14px" fontWeight="600" mb="24px">
					{`${
						connectionDetails?.meetingSessionsMeta?.find((x: any) => x?.type === 2)
							?.completed || 0
					} / ${
						connectionDetails?.meetingSessionsMeta?.find((x: any) => x?.type === 2)
							?.total || 0
					}`}
				</Text>
			) : (
				<Text fontSize="14px" fontWeight="600" mb="24px">
					{`${
						connectionDetails?.meetingSessionsMeta?.find((x: any) => x?.type === 2)
							?.completed || 0
					}`}
				</Text>
			)}

			<Button
				variant="secondary"
				mb="8px"
				px="20px"
				py="5px"
				width="100%"
				onClick={() => {
					navigate(
						`/${userType}/connections/view/${connection?._id}?previousPage=/${userType}/sessions/${sessionId}&previousText=Sessions`
					);
				}}
			>
				<Text fontSize="14px">View connection details</Text>
			</Button>
			<Flex justifyContent="space-between">
				<Button
					variant="secondary"
					px="20px"
					py="5px"
					width="49%"
					disabled={!previousId}
					onClick={() => {
						navigate(
							`/${userType}/sessions/${previousId}?previousPage=/${userType}/sessions&previousText=Sessions`
						);
						setCurrentSessionId(previousId);
					}}
				>
					<Flex justifyContent="center" alignItems={'center'}>
						<Icon
							name="headedArrow"
							mr="8px"
							height="12px"
							fill={!previousId && '#fff'}
						/>
						<Text fontSize="14px">Previous</Text>
					</Flex>
				</Button>
				<Button
					variant="secondary"
					px="20px"
					py="5px"
					width="49%"
					disabled={!nextId}
					onClick={() => {
						navigate(
							`/${userType}/sessions/${nextId}?previousPage=/${userType}/sessions&previousText=Sessions`
						);
						setCurrentSessionId(nextId);
					}}
				>
					<Text fontSize="14px">
						<Flex justifyContent="center" alignItems={'center'}>
							<Text fontSize="14px">Next</Text>
							<Icon
								name="headedArrow"
								ml="8px"
								height="12px"
								style={{ transform: 'rotate(180deg)' }}
								fill={!nextId && '#fff'}
							/>
						</Flex>
					</Text>
				</Button>
			</Flex>
		</Box>
	);
};

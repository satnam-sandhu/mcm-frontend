import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';

import { Box, Flex, Text, Button } from 'atoms';

import useTasks from 'pages/Tasks/context/tasks';
import { formatDate } from 'helpers/date-helpers';
import useAuth from 'pages/Auth/context/Authentication';

interface ConnectionLastMessageProps {
	connectionDetails: any;
}

export const TaskCard: React.FC<ConnectionLastMessageProps> = ({
	connectionDetails,
}: ConnectionLastMessageProps) => {
	const {
		state: { user, currentPortal: userType },
	} = useAuth();

	const {
		state: { list },
		actions: { fetchAllTasks },
	} = useTasks();

	useEffect(() => {
		fetchAllTasks({
			page: 1,
			limit: 1,
			sort: 'dueDate|ASC',
			...(userType === 'coachee' && {
				//assignee: user?._id
				assignor: connectionDetails?.coach?._id,
				assignee: connectionDetails?.coachee?._id,
			}),
			...(userType === 'coach' && {
				assignor: connectionDetails?.coach?._id,
				assignee: connectionDetails?.coachee?._id,
			}),
		});
	}, [connectionDetails?._id]);

	return (
		<>
			<Flex
				justifyContent={'space-between'}
				mb="2.4rem"
				display={{ xs: 'block!important', sm: 'flex!important' }}
			>
				<Text fontFamily="Archivo-Bold" fontSize="22.62px">
					Tasks
				</Text>
				{list?.tasks?.length > 0 && (
					<Flex>
						<Link
							to={
								userType === 'coach'
									? `/${userType}/tasks/assigned-tasks`
									: `/${userType}/tasks`
							}
						>
							<Button variant="secondary" mt={{ xs: '1rem', sm: 'auto' }}>
								View all tasks
							</Button>
						</Link>
					</Flex>
				)}
			</Flex>
			{list?.tasks?.length > 0 ? (
				<>
					<Box color="primary.50" cursor="pointer" bg="#ffffff" p="24px" mb="24px">
						{list?.tasks?.map((task: any, i: any) => (
							<Flex key={i?._id} padding="8px 0" cursor="pointer">
								<Link to={`/${userType}/tasks/view/${task?._id}`}>
									<Box pl="7px">
										<Text
											color="primary.50"
											textAlign="left"
											width="250px"
											whiteSpace="nowrap"
											overflow="hidden"
											textOverflow="ellipsis"
											fontSize="16px"
											fontFamily="semibold"
										>
											{task?.resource?.template?.title || task?.title}
										</Text>

										<Text color="primary.150" fontSize="16px">
											{task?.dueDate ? formatDate(task?.dueDate) : '-'}
										</Text>
									</Box>
								</Link>
							</Flex>
						))}
					</Box>
				</>
			) : (
				<Flex
					alignItems="center"
					justifyContent="center"
					flexDirection={'column'}
					minHeight="200px"
					border="1px dashed #9CA3AF"
					mb="2rem"
				>
					<>
						<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
							No task yet
						</Text>
					</>
				</Flex>
			)}
		</>
	);
};

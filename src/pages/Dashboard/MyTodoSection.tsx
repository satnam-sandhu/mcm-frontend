import { Box, Button, Flex, Text, Icon } from 'atoms';
import useAuth from 'pages/Auth/context/Authentication';
import { Link } from 'react-router-dom';
import { FC, useEffect } from 'react';
import useTasks from 'pages/Tasks/context/tasks';
import { TASK_STATUS } from 'typings/enums/users';
import { formatDate } from 'helpers/date-helpers';

export type MyTodoSectionProps = {
	todos: any;
};

export const MyTodoSection: FC<MyTodoSectionProps> = () => {
	const {
		state: { user, currentPortal },
	} = useAuth();

	const {
		state: { list },
		actions: { fetchAllTasks },
	} = useTasks();

	useEffect(() => {
		fetchAllTasks({
			page: 1,
			limit: 3,
			statuses: [TASK_STATUS.TO_DO, TASK_STATUS.IN_PROGRESS],
			sort: 'dueDate|ASC',
			assignee: user?._id,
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
					Your tasks
				</Text>
				<Flex justifyContent={{ xs: 'space-between', sm: 'unset' }}>
					<Link to={`/${currentPortal}/tasks`}>
						<Button
							variant="secondary"
							mt={{ xs: '1rem', sm: 'auto' }}
							width={{ xs: '100%', sm: 'unset' }}
							minWidth={{ xs: '100%', sm: 'unset' }}
						>
							View tasks
						</Button>
					</Link>{' '}
					{currentPortal === 'coach' && (
						<Box ml="1rem">
							<Link to={`/${currentPortal}/tasks/add`}>
								<Button
									mt={{ xs: '1rem', sm: 'auto' }}
									width={'41px'}
									borderRadius={'100%'}
									px="1.3rem!important"
								>
									<Icon name="plus" width={'1.5rem'} />
								</Button>
							</Link>
						</Box>
					)}
				</Flex>
			</Flex>
			{list?.tasks?.length > 0 ? (
				<Box
					padding="24px 28px"
					bg="white.0"
					minHeight="237px"
					maxHeight="511px"
					overflowY={'scroll'}
					className="box-shadow"
				>
					<>
						{' '}
						{list?.tasks?.map((task: any, i: any) => (
							<Flex key={i?._id} padding="8px 0" cursor="pointer">
								<Link to={`/${currentPortal}/tasks/view/${task?._id}`}>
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

										{}
										<Text color="primary.150" fontSize="16px">
											{task?.dueDate ? formatDate(task?.dueDate) : '-'}
										</Text>
									</Box>
								</Link>
							</Flex>
						))}
					</>
				</Box>
			) : (
				<Flex
					border="1px dashed #9CA3AF"
					borderRadius="5px"
					alignItems="center"
					justifyContent="center"
					flexDirection="column"
					height="200px"
					minHeight="237px"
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
						No tasks yet
					</Text>
					<Text width="100%">Your assigned tasks will be shown here</Text>
				</Flex>
			)}
		</>
	);
};

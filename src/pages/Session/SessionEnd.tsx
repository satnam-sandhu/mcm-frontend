import ReflectionIcon from 'assets/icons/png/reflectionIcon.png';
import TaskIcon from 'assets/icons/png/taskIcon.png';
import UpdateIcon from 'assets/icons/png/updateIcon.png';
import { Box, Button, Flex, Image, Text } from 'atoms';
import useSessions from 'pages/Session/context/sessions';
import { FC, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export interface UsersProps {}

export const SessionEndPage: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();
	const { id }: any = useParams();
	const {
		state: { currentSession },
		actions: { getSessionById },
	} = useSessions();

	useEffect(() => {
		getSessionById(id);
	}, []);
	return (
		<Box>
			<Flex justifyContent="center" mt="96px">
				<Text as="label" fontSize={{ xs: 'h4', md: 'h3' }} fontWeight="bold">
					Session completed!
				</Text>
			</Flex>
			<Flex justifyContent="center" mb="46px">
				<Text as="span">
					Round off your session by completing your post-session activities
				</Text>
			</Flex>
			<Flex
				flexDirection={{ md: 'row', xs: 'column' }}
				mx="auto"
				width={{ lg: '1120px', xs: '100%' }}
			>
				<Box
					bg="#fff"
					borderRadius="5px"
					m="16px"
					p="32px"
					mx="auto"
					width={{ lg: '30%', xs: '90%' }}
				>
					<Flex justifyContent="center" mt="24px">
						<Image src={UpdateIcon} />
					</Flex>
					<Flex justifyContent="center" mt="24px">
						<Text as="label" fontSize="h4" fontWeight="bold" textAlign="center">
							Update report
						</Text>
					</Flex>
					<Flex justifyContent="center" mb="24px">
						<Text as="span" textAlign="center">
							The session has been logged but you can add more info or remove it.
						</Text>
					</Flex>
					<Flex justifyContent="center" mb="24px">
						{currentSession?.reportCoachingId && (
							<Button
								variant="primary"
								px="17px"
								py="9px"
								mr="16px"
								onClick={() => {
									navigate(
										`/coach/reports/coaching/edit/${currentSession?.reportCoachingId}?previousPage=/coach/sessions/sessionEnd/${currentSession?._id}&sessionPage=true`
									);
								}}
							>
								Edit entry
							</Button>
						)}
						{/* <Button
						variant="secondary"
						px="17px" py="9px"
					>
						Delete entry
					</Button> */}
					</Flex>
				</Box>
				<Box
					bg="#fff"
					borderRadius="5px"
					m="16px"
					p="32px"
					mx="auto"
					width={{ lg: '30%', xs: '90%' }}
				>
					<Flex justifyContent="center" mt="24px">
						<Image src={ReflectionIcon} />
					</Flex>
					<Flex justifyContent="center" mt="24px">
						<Text as="label" fontSize="h4" fontWeight="bold" textAlign="center">
							Write a reflection
						</Text>
					</Flex>
					<Flex justifyContent="center" mb="24px">
						<Text as="span" textAlign="center">
							Write a short reflection about how the session went.
						</Text>
					</Flex>
					<Flex justifyContent="center" mb="24px">
						<Button
							variant="primary"
							px="17px"
							py="9px"
							mr="16px"
							onClick={() => {
								navigate(
									`/coach/sessions/editReflection/${id}?previousPage=/coach/sessions/sessionEnd/${id}`
								);
							}}
						>
							Write reflection
						</Button>
					</Flex>
				</Box>
				<Box
					bg="#fff"
					borderRadius="5px"
					m="16px"
					p="32px"
					mx="auto"
					width={{ lg: '30%', xs: '90%' }}
				>
					<Flex justifyContent="center" mt="24px">
						<Image src={TaskIcon} />
					</Flex>
					<Flex justifyContent="center" mt="24px">
						<Text as="label" fontSize="h4" fontWeight="bold" textAlign="center">
							Assign tasks
						</Text>
					</Flex>
					<Flex justifyContent="center" mb="24px">
						<Text as="span" textAlign="center">
							Set any relevant tasks for the coachee or for yourself.
						</Text>
					</Flex>
					<Flex justifyContent="center" mb="24px">
						<Button
							variant="primary"
							px="17px"
							py="9px"
							mr="16px"
							onClick={() => {
								navigate(
									`/coach/tasks/add?previousPage=/coach/sessions/sessionEnd/${id}&assignee=${currentSession?.coachee?._id}`
								);
							}}
						>
							Set tasks
						</Button>
					</Flex>
				</Box>
			</Flex>
			<Flex justifyContent="center" mt="28px">
				<Button
					variant="transparent"
					fontFamily="semibold"
					fontSize="16px"
					py="8px"
					onClick={() => {
						navigate('/coach/sessions');
					}}
				>
					Return to sessions
				</Button>
			</Flex>
		</Box>
	);
};

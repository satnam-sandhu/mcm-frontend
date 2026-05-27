import { FC, useState, useEffect } from 'react';
import { Box, Button, Flex, Text, Icon } from 'atoms';
import { Input } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';

import useSessions from 'pages/Session/context/sessions';

import useAuth from 'pages/Auth/context/Authentication';

const { TextArea } = Input;

export interface UsersProps {}

export const FeedbackPage: FC<UsersProps> = (_props: UsersProps) => {
	const {
		state: { currentPortal: userType },
	} = useAuth();

	const {
		state: { currentSession, feedbackOption, feedback },
		actions: {
			getSessionById,
			getFeedback,
			getFeedbackQuestions,
			createFeedback,
			updateFeedback,
		},
	} = useSessions();

	const navigate = useNavigate();
	const { id }: any = useParams();
	const [stepper, setStepper] = useState<number>(1);
	const [rating, setRating] = useState<number>(0);
	const [learning, setLearning] = useState<string>('');
	const [improvement, setImprovement] = useState<string>('');
	const [suggestions, setSuggestions] = useState<any>({});
	const options = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

	// const ansOptions = [
	// 	{
	// 		id: 1,
	// 		title: 'Met all of my needs',
	// 		value: 4,
	// 	},
	// 	{
	// 		id: 2,
	// 		title: 'Met most of my needs',
	// 		value: 3,
	// 	},
	// 	{
	// 		id: 3,
	// 		title: 'Met some of my needs',
	// 		value: 2,
	// 	},
	// 	{
	// 		id: 4,
	// 		title: "Didn't meet my needs",
	// 		value: 1,
	// 	},
	// ];
	// const questions = [
	// 	{
	// 		id: 1,
	// 		title: 'Being in the moment',
	// 		slug: 'moment',
	// 	},
	// 	{
	// 		id: 2,
	// 		title: 'Uninterrupted space to think and speak',
	// 		slug: 'uninterrupted',
	// 	},
	// 	{
	// 		id: 3,
	// 		title: 'Feeling safe to explore my thinking without holding back',
	// 		slug: 'feeling',
	// 	},
	// 	{
	// 		id: 4,
	// 		title: 'Ways to develop my awareness (learning more about myself)',
	// 		slug: 'awareness',
	// 	},
	// 	{
	// 		id: 5,
	// 		title: 'Learning',
	// 		slug: 'learning',
	// 	},
	// 	{
	// 		id: 6,
	// 		title: 'Open ended questions that helps me increase my awareness',
	// 		slug: 'question',
	// 	},
	// 	{
	// 		id: 7,
	// 		title: 'Challenge',
	// 		slug: 'challenge',
	// 	},
	// 	{
	// 		id: 8,
	// 		title: 'Support',
	// 		slug: 'support',
	// 	},
	// ];
	// const user = JSON.parse(localStorage.getItem('user') || '');
	// const userType = user?.user ? user?.user?.roles[0]?.name : user?.role?.name;

	const handleSkip = () => {
		navigate(`/${userType}/sessions/${id}`);
	};

	const sendFeedback = () => {
		const suggestion = Object.entries(suggestions)?.map((suggestion) => {
			return {
				question: suggestion[0],
				answer: suggestion[1],
			};
		});
		if (stepper == 2) {
			const payload = {
				rating: rating,
				feedback: {
					suggestion,
					learning: '',
					improvement: '',
				},
				coach: currentSession?.coach?._id,
				connection: currentSession?.connection?._id,
			};
			updateFeedback(id, payload);
		} else {
			const payload = {
				rating: rating,
				feedback: {
					suggestion,
					learning: learning,
					improvement: improvement,
				},
				coach: currentSession?.coach?._id,
				connection: currentSession?.connection?._id,
			};
			updateFeedback(id, payload);
			navigate('/coachee/sessions');
		}
	};

	useEffect(() => {
		getFeedbackQuestions();
		getSessionById(id);
		getFeedback(id);
	}, []);

	useEffect(() => {
		if (feedbackOption) {
			console.log(feedbackOption);
		}
	}, [feedbackOption]);

	useEffect(() => {
		if (suggestions) {
			console.log(suggestions);
		}
	}, [suggestions]);

	// Set initial rating from existing feedback data
	useEffect(() => {
		if (feedback && feedback.length > 0 && feedback[0]?.rating !== undefined) {
			setRating(feedback[0].rating);
		}
	}, [feedback]);

	return (
		<Box>
			<Flex justifyContent="center" mb="46px">
				<Text as="label" fontSize={{ xs: 'h5', md: 'h3' }} fontWeight="bold">
					{stepper == 1 && `Overall, how would you rate today’s session?`}
					{stepper == 2 && `What would you like more or less of?`}
					{stepper == 3 && `Any final thoughts about the session?`}
				</Text>
			</Flex>
			{stepper == 1 && (
				<Box p="32px" bg="#ffffff">
					<Box display={{ xs: 'flex', md: 'none' }}>
						<Text as="label" mb={{ xs: '1rem', sm: '4px' }}>
							There was something missing today
						</Text>
					</Box>
					<Flex justifyContent="center" mb="24px" flexWrap="wrap">
						{options?.map((value: number) => {
							const isSelected = rating === value;
							return (
								<Button
									variant="secondary"
									width={{
										xs: '100%',
										md: '80px',
									}}
									height={{
										xs: 'unset',
										md: '80px!important',
									}}
									display="flex"
									justifyContent="center"
									alignItems="center"
									margin="4px"
									mb={{ xs: '1rem', sm: '4px' }}
									backgroundColor={isSelected ? 'secondary.50' : 'white.0'}
									color={isSelected ? 'white.0' : 'secondary.50'}
									borderColor="secondary.50"
									onClick={() => {
										setRating(value);
										if (feedback?.length === 0) {
											createFeedback(
												{
													rating: value,
													meetingSession: id,
													coach: currentSession?.coach?._id,
													connection: currentSession?.connection?._id,
												},
												() => {
													setStepper((lastState) => lastState + 1);
												}
											);
										} else {
											const payload = {
												rating: value,
												coach: currentSession?.coach?._id,
												connection: currentSession?.connection?._id,
											};
											updateFeedback(id, payload, () => {
												setStepper((lastState) => lastState + 1);
											});
										}
									}}
									key={value}
								>
									{value}
								</Button>
							);
						})}
					</Flex>
					<Flex justifyContent="space-between">
						<Box display={{ xs: 'none', md: 'flex' }}>
							<Icon name="headedArrow" mr="8px" width="1.2rem" />
							<Text as="label">There was something missing today</Text>
						</Box>
						<Flex>
							<Text as="label">Today’s session was right for me</Text>
							<Icon
								display={{ xs: 'none', md: 'flex' }}
								name="headedArrow"
								ml="8px"
								width="1.2rem"
								style={{ transform: 'rotate(180deg)' }}
							/>
						</Flex>
					</Flex>
				</Box>
			)}
			{stepper == 2 && (
				<>
					<Box p="32px" bg="#ffffff" mb="48px">
						{feedbackOption?.questions?.map((question: any) => (
							<Box
								key={question._id}
								display={{ xs: 'block', md: 'flex' }}
								justifyContent="space-between"
								alignItems="center"
								mb="32px"
							>
								<Text as="label" fontSize="16px">
									{question.content}
								</Text>
								<Box
									display={{ xs: 'block', md: 'flex' }}
									mt={{ xs: '1rem', sm: 'unset' }}
								>
									{feedbackOption?.answers?.map((option: any, key: number) => (
										<Button
											key={`${option?._id}-${key}`}
											variant="secondary"
											width={{
												xs: '100%',
												md: '140px',
											}}
											height={{
												xs: 'unset',
												md: '62px!important',
											}}
											justifyContent="center"
											alignItems="center"
											padding="20px 8px"
											margin="4px"
											mb={{ xs: '1rem', sm: '4px' }}
											border={
												suggestions[question._id] &&
												suggestions[question._id] === option._id
													? '2px solid #0000ff'
													: ''
											}
											onClick={() => {
												setSuggestions((last: any) => {
													last[question._id] = option._id;
													return {
														...last,
													};
												});
											}}
										>
											<Box style={{ whiteSpace: 'break-spaces' }}>{option.content}</Box>
										</Button>
									))}
								</Box>
							</Box>
						))}
					</Box>
					<Flex justifyContent="center">
						<Button
							onClick={() => {
								setStepper((lastState) => lastState + 1);
								sendFeedback();
							}}
						>
							Submit Feedback
						</Button>
					</Flex>
					<Flex justifyContent="center">
						<Button variant="transparent" onClick={handleSkip}>
							Skip
						</Button>
					</Flex>
				</>
			)}
			{stepper == 3 && (
				<>
					<Box
						p="32px"
						bg="#ffffff"
						width={{ xs: '100%', md: '736px' }}
						margin="0 auto 48px auto"
					>
						<Text as="label" fontWeight="semi-bold" fontSize="16px">
							What did you find most useful in today’s session?
						</Text>
						<TextArea
							rows={6}
							// value={privateNotes}
							onChange={(e: any) => {
								setLearning(e.target.value);
							}}
						/>
						<Box mt="32px"></Box>
						<Text as="label" fontWeight="semi-bold" fontSize="16px">
							What one aspect could we do differently next time to make this an even
							better session?
						</Text>
						<TextArea
							rows={6}
							// value={privateNotes}
							onChange={(e: any) => {
								setImprovement(e.target.value);
							}}
						/>
					</Box>
					<Flex justifyContent="center">
						<Button onClick={sendFeedback}>Submit Feedback</Button>
					</Flex>
					<Flex justifyContent="center">
						<Button variant="transparent" onClick={handleSkip}>
							Skip
						</Button>
					</Flex>
				</>
			)}
		</Box>
	);
};

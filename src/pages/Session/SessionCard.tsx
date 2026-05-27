import { FC, useState } from 'react';
import { CheckCircleFilled, QuestionCircleFilled, CloseCircleFilled } from '@ant-design/icons';
import { Box, Flex, Text, Button, Icon } from 'atoms';
import { profilePlaceholder } from 'helpers/common';
import { Avatar, Modal, Input, Tooltip } from 'antd';
import moment from 'moment';
import { MemoVideo } from 'assets/icons/Conference';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import useAuth from 'pages/Auth/context/Authentication';
import useSessions from 'pages/Session/context/sessions';

const { TextArea } = Input;
export interface UsersProps {
	sessionData: any;
	disableJoin?: boolean;
	sessionStatusUpdate?: any;
}

const SESSION_STATUS = {
	1: 'In Progress',
	2: 'Accepted',
	3: 'Declined',
	4: 'Cancelled',
	5: 'Completed',
	6: 'Scheduled',
	7: 'Re-Scheduled',
};

export const SessionCard: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();

	const {
		actions: { updateSession },
	} = useSessions();

	const {
		state: { currentPortal: userType },
	} = useAuth();

	const props = _props.sessionData;
	const otherUser = userType == 'coach' ? 'coachee' : 'coach';
	const startTime = moment(props?.startDateTime);
	const endTime = moment(props?.endDateTime);
	const duration = moment.duration(endTime.diff(startTime));
	const hours = parseInt(duration.asHours().toString());
	const minutes = parseInt((duration.asMinutes() % 60).toString());
	const disableJoin = _props.disableJoin || false;

	const [open, setOpen] = useState<boolean>(false);
	const [join, setJoin] = useState<boolean>(false);
	const [reason, setReason] = useState<string>('');

	const sendResponse = async (status: number) => {
		const payload = {
			meta: {
				...props.meta,
				declinedReason: status == 3 ? reason : '',
			},
			status: status,
		};
		setReason('');
		await updateSession(props._id, payload);
		_props.sessionStatusUpdate();
	};
	const showModal = () => {
		setOpen(true);
	};
	const hideModal = () => {
		setOpen(false);
	};
	const showJoinSession = () => {
		setJoin(true);
	};
	const hideJoinSession = () => {
		setJoin(false);
	};
	return (
		<>
			<Box padding="2.4rem" className="box-shadow" mb="16px">
				<Box
					display={{ xs: 'block', md: 'flex' }}
					alignItems="center"
					justifyContent="space-between"
				>
					<Box lineHeight="145.9%" mb="8px">
						<Text fontWeight="semibold" fontSize="16px" color="primary.50" mb="4px">
							{props.title}
						</Text>
						<Text fontSize="14px" color="primary.150">
							{`${moment(props.startDateTime).format('MMM DD YYYY [at] h:mm a')}`}
						</Text>
					</Box>
					<Flex>
						{props?.meetingSessionLocation &&
							props?.meetingSessionLocation?.name !== 'Face to Face' && (
								<Button
									variant="primary"
									px="20px"
									py="5px"
									disabled={
										disableJoin || props.status === 4 || props.status === 10
									}
									onClick={() => {
										if (userType === 'coach') {
											if (props?.meta?.isExternal) {
												window.open(props.meetingUrl, '_blank');
												// navigate(
												// 	`/coach/sessions/sessionEnd/${props._id}?previousPage=/${userType}/sessions/${props._id}&previousText=Sessions`
												// );
											} else {
												// navigate(props.meetingUrl);
												// navigate(`/meeting/preview/${props?._id}`, {
												// 	state: {
												// 		sessionId: props?._id,
												// 		userType: userType,
												// 		topic: props?.meta?.zoomSessionId,
												// 		showFeedback: false,
												// 		target: 'preview',
												// 	},
												// });
												window.open(
													`/meeting/preview/${props?._id}`,
													'_blank'
												);
												//navigate(0);
											}
										} else {
											if (
												props?.meetingSessionType?.name !==
													'Coaching Session' &&
												!props?.meta?.isExternal
											) {
												// navigate(props.meetingUrl);
												// navigate(`/meeting/preview/${props?._id}`, {
												// 	state: {
												// 		sessionId: props?._id,
												// 		userType: userType,
												// 		topic: props?.meta?.zoomSessionId,
												// 		showFeedback: false,
												// 		target: 'preview',
												// 	},
												// });
												window.open(
													`/meeting/preview/${props?._id}`,
													'_blank'
												);
												//navigate(0);
											} else if (
												props?.meetingSessionType?.name !==
													'Coaching Session' &&
												props?.meta?.isExternal
											) {
												window.open(props.meetingUrl, '_blank');
											} else {
												showJoinSession();
											}
										}
									}}
								>
									<Flex alignItems="center">
										<MemoVideo
											enabled
											width="24px"
											height="24px"
											stroke="#ffffff"
										/>
										<Text pl="10px" fontSize="14px">
											Join Session
										</Text>
									</Flex>
								</Button>
							)}
						<Link
							to={
								props._id
									? `/${userType}/sessions/${props._id}?previousPage=/${userType}/sessions&previousText=Sessions`
									: `#`
							}
						>
							<Button
								variant="secondary"
								ml="16px"
								width="38px"
								height="38px"
								display="flex"
								justifyContent="center"
								alignItems="center"
							>
								<Icon name="headedArrow" type="right" width="1.5rem" />
							</Button>
						</Link>
					</Flex>
				</Box>
				<Box bg="#E5E7EB" height="1px" my="16px" />
				<Flex
					flexDirection={{ xs: 'column', md: 'row' }}
					justifyContent="flex-start"
					alignItems={{ xs: 'start', md: 'center' }}
					lineHeight="145.9%"
				>
					<Box
						display={{ xs: 'none', md: 'flex' }}
						mb={{ xs: '1rem', md: '0px' }}
						alignItems={'center'}
					>
						<Box display={{ xs: 'none', md: 'flex' }}>
							<Avatar
								size={48}
								src={profilePlaceholder(
									{ profileImage: props[otherUser]?.images?.[0] },
									true
								)}
							/>
							{props.status === 2 && (
								<Tooltip placement="top" title={`${SESSION_STATUS[props.status]}`}>
									<CheckCircleFilled
										style={{
											background: '#fff',
											borderRadius: '50%',
											fontSize: '24px',
											alignSelf: 'end',
											marginLeft: '-20px',
											zIndex: '10',
											color: 'green',
										}}
									/>
								</Tooltip>
							)}
							{props.status === 6 && (
								<Tooltip placement="top" title={`${SESSION_STATUS[props.status]}`}>
									<QuestionCircleFilled
										style={{
											background: '#fff',
											borderRadius: '50%',
											fontSize: '24px',
											alignSelf: 'end',
											marginLeft: '-20px',
											zIndex: '10',
										}}
									/>
								</Tooltip>
							)}
							{(props.status === 3 || props.status === 4) && (
								<Tooltip placement="top" title={`${SESSION_STATUS[props.status]}`}>
									<CloseCircleFilled
										style={{
											background: '#fff',
											borderRadius: '50%',
											fontSize: '24px',
											alignSelf: 'end',
											marginLeft: '-20px',
											zIndex: '10',
											color: 'red',
										}}
									/>
								</Tooltip>
							)}
						</Box>
						<Box paddingLeft={{ xs: '0px', md: '12px' }}>
							<Text color="primary.150">
								{userType == 'coach' ? 'Coachee' : 'Coach'}
							</Text>
							<Text fontSize="14px" fontFamily="semibold">
								{userType == 'coach'
									? `${props?.coachee?.firstName} ${props?.coachee?.lastName}`
									: `${props?.coach?.firstName} ${props?.coach?.lastName}`}
							</Text>
						</Box>
					</Box>
					<Box paddingLeft={{ xs: '0px', md: '24px' }} mb={{ xs: '1rem', md: '0px' }}>
						<Text color="primary.150">Duration</Text>
						<Text fontSize="14px" fontFamily="semibold">
							{`${hours} h ${minutes} m`}
						</Text>
					</Box>
					<Box paddingLeft={{ xs: '0px', md: '24px' }} mb={{ xs: '1rem', md: '0px' }}>
						<Text color="primary.150">Session type</Text>
						<Text fontSize="14px" fontFamily="semibold">
							{props.meetingSessionType?.name}
						</Text>
					</Box>
				</Flex>
				{(props.status === 3 || props.status === 4) && props?.meta?.declinedReason && (
					<Text fontSize="12px" mt="5px">
						{props?.meta?.declinedReason}
					</Text>
				)}

				{userType === 'coachee' && !!_props.sessionStatusUpdate && (
					<>
						{(props.status === 6 || props.status === 7) && (
							<>
								<Box bg="#E5E7EB" height="1px" my="16px" />
								<Flex
									justifyContent="start"
									alignItems="center"
									lineHeight="145.9%"
								>
									<Text fontSize="14px">Are you attending this meeting?</Text>
									<Button
										variant="transparent"
										fontSize="14px"
										onClick={() => {
											sendResponse(2);
										}}
									>
										Accept
									</Button>
									<Box bg="#E5E7EB" width="1px" height="14px" />
									<Button
										variant="transparent"
										fontSize="14px"
										color="#6B7280"
										onClick={showModal}
									>
										Decline
									</Button>
								</Flex>
							</>
						)}
					</>
				)}
			</Box>
			<Modal onCancel={hideModal} centered open={open} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Are you sure you want to decline this session?
				</Text>
				<Text mb="8px">Please let us know the reason for declining this session.</Text>
				<Text mb="4px">Reason</Text>
				<TextArea rows="4" onInput={(e: any) => setReason(e.target.value)} value={reason} />
				{/* <Text as="span" mt="8px">
					Write a few sentences why.
				</Text> */}

				<Flex alignItems="center" mt="16px">
					<Button
						onClick={() => {
							hideModal();
							sendResponse(3);
						}}
						className="sm"
						mr="5px"
					>
						Decline
					</Button>
					<Button onClick={hideModal} variant="secondary" className="sm">
						Cancel
					</Button>
				</Flex>
			</Modal>
			<Modal onCancel={hideJoinSession} centered open={join} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Join the session
				</Text>
				<Text mb="8px">
					Coaches really value feedback. At the end of your session, you'll see a feedback
					form where you can rate the session. You'll also be able to give your coach some
					additional feedback to help them improve.
				</Text>
				<Button
					onClick={() => {
						if (props.meta.isExternal) {
							window.open(props.meetingUrl, '_blank');
							navigate(
								`/coachee/sessions/feedback/${props._id}?previousPage=/${userType}/sessions/${props._id}&previousText=Sessions`
							);
						} else {
							// navigate(props.meetingUrl);
							// navigate(`/meeting/preview/${props?._id}`, {
							// 	state: {
							// 		sessionId: props?._id,
							// 		userType: userType,
							// 		topic: props?.meta?.zoomSessionId,
							// 		showFeedback: true,
							// 		target: 'preview',
							// 	},
							// });
							window.open(`/meeting/preview/${props?._id}`, '_blank');
							hideJoinSession();
							//navigate(0);
						}
					}}
					className="sm"
					mr="5px"
				>
					<Flex alignItems="center">
						<MemoVideo enabled width="24px" height="24px" stroke="#ffffff" />
						<Text pl="10px" fontSize="14px">
							Continue to session
						</Text>
					</Flex>
				</Button>
			</Modal>
		</>
	);
};

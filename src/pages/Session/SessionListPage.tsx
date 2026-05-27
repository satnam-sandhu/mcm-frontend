import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from 'antd';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';
import moment from 'moment';
import { LoadingOutlined } from '@ant-design/icons';

import { Box, Button, Flex, Icon, Text } from 'atoms';
import { SessionFilter } from './SessionFilter';
import { SessionCard } from './SessionCard';

import { urlQueryToObj } from 'utils/buildQuery';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';

import useAuth from 'pages/Auth/context/Authentication';
import useSessions from 'pages/Session/context/sessions';
import useVisibleState from 'hooks/useVisibleStates';

const { Content, Sider } = Layout;

export interface SessionsListProps {}

export const SessionListPage: FC<SessionsListProps> = (_props: SessionsListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const { type = 'coaches', ...restParams } = useLocationQuery();
	const [appliedFilter, setAppliedFilters]: any = useState({
		//startDate: moment().startOf('month'),
		//endDate: moment().endOf('month'),
		//sort: 'startDateTime|ASC',
	});
	const { visible } = useVisibleState(false);

	const [collapsed, setCollapsed] = useState<boolean>(false);
	const [smallScreen, setSmallScreen] = useState<boolean>(false);
	const [monthName, setMonthName] = useState<string>(moment().format('MMMM'));
	const [viewAllUpcoming, setViewAllUpcoming] = useState<boolean>(true);
	const [viewAllPrevious, setViewAllPrevious] = useState<boolean>(false);
	const [sessionsToday, setSessionsToday] = useState<any[]>([]);
	const [sessionsUpcoming, setSessionsUpcoming] = useState<any[]>([]);
	const [sessionsPrevious, setSessionsPrevious] = useState<any[]>([]);

	const [allSessions, setAllSessions] = useState<any[]>([]);

	const [toggle, setToggle] = useState<boolean>(false);
	const [loading, setLoading] = useState<boolean>(true);

	const {
		state: { currentPortal: userType, user, notifications },
	} = useAuth();

	const {
		state: { list },
		actions: { getSessions, getSessionsAllforCalender },
	} = useSessions();

	const { sessions } = list;

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.all = true;
		if (userType == 'coach') {
			query.coaches = user?._id;
		} else if (userType == 'coachee') {
			query.coachees = user?._id;
		}
		setLoading(true);

		getSessions(query);

		getSessionsAllforCalender(
			{
				all: true,
				...(userType == 'coach'
					? {
							coaches: user?._id,
					  }
					: { coachees: user?._id }),
			},
			(data: any) => {
				setAllSessions(data?.meetingSessions || []);
			}
		);
	};

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		// searchParams['page'] = '1';
		if (key == 'startDate' || key == 'endDate') {
			searchParams[key] = typeof value == 'string' ? value : value?.utc()?.format();
		} else if (
			(key == 'meetingSessionType' || key == 'coachee' || key == 'connectionType') &&
			Array.isArray(value) &&
			value?.length > 0
		) {
			searchParams[key] = value;
		} else if (key == 'meetingSessionType' || key == 'coachee' || key == 'connectionType') {
			delete searchParams[key];
		} else if (key != '') {
			searchParams[key] = value;
		}
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) =>
			addOrRemoveFilterParam(true, key, appliedFilter[key])
		);
		fetchUsersWithParams();
	}, [appliedFilter, toggle]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	useEffect(() => {
		if (sessions?.length > 0) {
			const newSessionsToday: any[] = [];
			const newSessionsUpcoming: any[] = [];
			const newSessionsPrevious: any[] = [];

			sessions.forEach((session: any) => {
				if (moment(session.startDateTime).isSame(moment(), 'day')) {
					newSessionsToday.push(session);
				} else if (moment(session.startDateTime).isAfter(moment(), 'day')) {
					newSessionsUpcoming.push(session);
				} else if (moment(session.startDateTime).isBefore(moment(), 'day')) {
					newSessionsPrevious.push(session);
				}
			});
			setSessionsToday(newSessionsToday);
			setSessionsUpcoming(newSessionsUpcoming);
			setSessionsPrevious(newSessionsPrevious);
		} else {
			setSessionsToday([]);
			setSessionsUpcoming([]);
			setSessionsPrevious([]);
		}
		if (list?.meta?.page) {
			setLoading(false);
		}
	}, [sessions]);

	useEffect(() => {
		if (
			moment(appliedFilter?.endDate)?.startOf('day')?.format('yyyy-mm-dd') ===
			moment(appliedFilter?.startDate).format('yyyy-mm-dd')
		) {
			setViewAllUpcoming(true);
			setViewAllPrevious(true);
		} else {
			setViewAllUpcoming(sessionsUpcoming?.length > 0);
			setViewAllPrevious(false);
		}
	}, [appliedFilter]);

	useEffect(() => {
		if (notifications.sessionCount) {
			setToggle((lastState) => !lastState);
		}
	}, [notifications.sessionCount]);

	let scheduledDate: any = null;

	if (
		moment(appliedFilter?.startDate?.format()).utc().format('YYYY-MM-DD') ===
			moment(moment(appliedFilter?.endDate?.format())?.startOf('day'))
				.utc()
				.format('YYYY-MM-DD') &&
		moment(appliedFilter?.startDate?.format()).isAfter(moment())
	) {
		scheduledDate = appliedFilter.startDate.format();
	}

	return (
		<Layout
			id="SessionLayout"
			style={{ background: '#ffffff00', height: 'calc(100vh - 64px)', overflow: 'hidden' }}
		>
			<Content style={{ padding: '43px 32px 32px 48px', overflow: 'auto' }}>
				<Box
					display={{ xs: 'block', md: 'flex' }}
					mb={{ md: '0px', xs: '16px' }}
					justifyContent="space-between"
				>
					<Text fontFamily="Archivo-Bold" fontSize="28px" mb="40px">
						{/* {moment(appliedFilter.startDate.format()).utc().format('YYYY-MM-DD') ===
						moment(moment(appliedFilter.endDate.format())?.startOf('day'))
							.utc()
							.format('YYYY-MM-DD')
							? moment(appliedFilter.endDate.format()).format('MMM DD YYYY')
							: moment(appliedFilter.endDate.format()).isBefore(moment())
							? 'Previous Sessions'
							: 'Upcoming Sessions'} */}

						{moment(appliedFilter?.startDate?.format()).utc().format('YYYY-MM-DD') ===
						moment(moment(appliedFilter?.endDate?.format())?.startOf('day'))
							.utc()
							.format('YYYY-MM-DD')
							? moment(appliedFilter?.endDate?.format()).format('MMM DD YYYY')
							: moment(appliedFilter?.endDate?.format()).isBefore(moment())
							? 'Previous Sessions'
							: 'Upcoming Sessions'}
					</Text>
					<Flex>
						{searchParams?.startDate && (
							<Box mr="1rem">
								<Button
									className="md"
									onClick={() => {
										setAppliedFilters({});
										setQuery({});
									}}
								>
									<Flex>Back to all Sessions</Flex>
								</Button>
							</Box>
						)}
						{userType === 'coach' && (
							<Link
								to={`/coach/sessions/schedule?previousPage=/coach/sessions&previousText=Sessions${
									scheduledDate ? `&scheduledDate=${scheduledDate}` : ''
								}`}
							>
								<Button className="md" mr="1px">
									<Flex>
										<Icon name="sessions" width="1.3rem" mr="1.3rem" /> Schedule
										Session
									</Flex>
								</Button>
							</Link>
						)}
						<Button
							className="md"
							display={{ sm: 'block', md: 'none' }}
							onClick={() => {
								setCollapsed((lastState) => !lastState);
							}}
						>
							<MenuOutlined />
						</Button>
					</Flex>
				</Box>
				{!loading && sessions?.length === 0 && (
					<Box
						height="calc(100vh - 233px)"
						borderRadius="5px"
						border="2px dashed #9CA3AF"
						display="flex"
						alignItems="center"
						justifyContent="center"
					>
						<Box textAlign="center">
							<Text fontSize="22px" fontFamily="bold" marginBottom="12px">
								No sessions scheduled
							</Text>
							{/* {
									monthStartDate === moment().startOf('month').format('YYYY-MM-DD') && (
										<Button className="md" variant="secondary">
											Schedule Session
												<Flex>
													<Icon name="sessions" width="1.3rem" mr="1.3rem" stroke="#4B5563"/> Schedule Session
												</Flex> 
											</Button>
									)
								} */}
						</Box>
					</Box>
				)}
				{loading ? (
					<Box
						height="calc(100vh - 233px)"
						borderRadius="5px"
						border="2px dashed #9CA3AF"
						display="flex"
						alignItems="center"
						justifyContent="center"
					>
						<Box textAlign="center">
							<Box>
								<LoadingOutlined style={{ fontSize: 24 }} spin />
							</Box>
							<Text as="span" fontSize="20px" fontFamily="medium" marginTop="24px">
								Loading...
							</Text>
						</Box>
					</Box>
				) : (
					<Box>
						{/* Today */}
						{sessionsToday?.length > 0 && (
							<Flex justifyContent={'space-between'} mb="2.4rem" bg="transparent">
								<Text fontFamily="Archivo-Bold" fontSize="22.62px">
									{moment(appliedFilter?.endDate)
										?.startOf('day')
										?.utc()
										?.format('yyyy-mm-dd') ===
									moment(appliedFilter?.startDate).format('yyyy-mm-dd')
										? ''
										: 'Today'}
								</Text>
								{/* <Button variant="secondary">View sessions</Button> */}
							</Flex>
						)}
						{sessionsToday?.length > 0 &&
							sessionsToday?.map((session) => (
								<SessionCard
									sessionData={session}
									key={session._id}
									sessionStatusUpdate={() => {
										setToggle((lastState) => !lastState);
									}}
								/>
							))}

						{/* Upcoming Session */}
						{sessionsUpcoming?.length > 0 && (
							<>
								<Box
									display={{ xs: 'block', md: 'flex' }}
									justifyContent={'space-between'}
									mb="2.4rem"
								>
									<Text fontFamily="Archivo-Bold" fontSize="22.62px">
										{moment(appliedFilter?.endDate)
											?.startOf('day')
											?.utc()
											?.format('yyyy-mm-dd') ===
										moment(appliedFilter?.startDate).format('yyyy-mm-dd')
											? ''
											: `Upcoming Sessions`}
									</Text>
									{sessionsUpcoming?.length > 1 && (
										<Button
											variant="transparent"
											onClick={() => {
												if (!viewAllUpcoming) {
													let query: any = urlQueryToObj(
														window.location.search
													);
													query.all = true;
													if (userType == 'coach') {
														query.coaches = user?._id;
													} else if (userType == 'coachee') {
														query.coachees = user?._id;
													}
													setLoading(true);

													delete query.startDate;
													delete query.endDate;

													getSessions(query);
												}

												setViewAllUpcoming((lastState) => !lastState);
											}}
										>
											View {viewAllUpcoming ? ' Latest' : ' All'}
										</Button>
									)}
								</Box>
								{viewAllUpcoming ? (
									sessionsUpcoming.map((session) => (
										<SessionCard
											sessionData={session}
											key={session._id}
											sessionStatusUpdate={() => {
												setToggle((lastState) => !lastState);
											}}
										/>
									))
								) : (
									<SessionCard
										sessionData={sessionsUpcoming[0]}
										sessionStatusUpdate={() => {
											setToggle((lastState) => !lastState);
										}}
									/>
								)}
							</>
						)}

						{/* Previous Sessions */}
						{sessionsPrevious?.length > 0 && (
							<>
								<Box
									display={{ xs: 'block', md: 'flex' }}
									justifyContent={'space-between'}
									mb="2.4rem"
								>
									<Text fontFamily="Archivo-Bold" fontSize="22.62px">
										{moment(appliedFilter.endDate)
											?.startOf('day')
											?.utc()
											?.format('yyyy-mm-dd') ===
										moment(appliedFilter.startDate).format('yyyy-mm-dd')
											? ''
											: `Previous Sessions`}
									</Text>
									{sessionsPrevious?.length > 1 && (
										<Button
											variant="transparent"
											onClick={() =>
												setViewAllPrevious((lastState) => !lastState)
											}
										>
											View {viewAllPrevious ? ' Latest' : ' All'}
										</Button>
									)}
								</Box>
								{viewAllPrevious ? (
									sessionsPrevious?.map((session) => (
										<SessionCard
											sessionData={session}
											key={session._id}
											disableJoin
											sessionStatusUpdate={() => {
												setToggle((lastState) => !lastState);
											}}
										/>
									))
								) : (
									<SessionCard
										sessionData={sessionsPrevious[0]}
										disableJoin
										sessionStatusUpdate={() => {
											setToggle((lastState) => !lastState);
										}}
									/>
								)}
							</>
						)}
					</Box>
				)}
			</Content>
			<Sider
				breakpoint="lg"
				collapsedWidth="0"
				collapsible
				collapsed={collapsed}
				onBreakpoint={(broken) => {
					setCollapsed(broken);
					setSmallScreen(broken);
				}}
				width="min(100vw, 400px)"
				style={{
					position: 'relative',
					zIndex: '1 !important',
					background: '#ffffff',
					overflow: 'auto',
				}}
				className={`box-shadow sessionSider ${smallScreen ? 'sessionSiderAbs' : ''}`}
			>
				<Flex justifyContent="end">
					<Button
						className="md"
						variant="transparent"
						display={{ sm: 'block', md: 'none' }}
						onClick={() => {
							setCollapsed((lastState) => !lastState);
						}}
					>
						<CloseOutlined />
					</Button>
				</Flex>
				<SessionFilter
					initialValues={appliedFilter}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
					markedDates={allSessions?.reduce((acc: any, item: any) => {
						acc[moment(item.startDateTime).format('YYYY-MM-DD')] = true;
						return acc;
					}, {})}
				/>
			</Sider>
		</Layout>
	);
};

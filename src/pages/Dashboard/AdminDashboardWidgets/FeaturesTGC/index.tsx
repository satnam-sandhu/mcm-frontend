import { FC, useEffect, useState } from 'react';

import { Grid } from 'atoms';

import { InvitedCoachees } from './InvitedCoachees';
import { TotalResources } from './TotalResources';
import { TotalMessages } from './TotalMessages';
import { TotalTasks } from './TotalTasks';
import { TotalSessionsScheduled } from './TotalSessionsScheduled';
import { TotalUserLogin } from './TotalUserLogin';
//import { TotalSharedNotes } from './TotalSharedNotes';

import { TotalEngagements } from './TotalEngagements';
import { TotalCoachingHours } from './TotalCoachingHours';
import { TotalSessions } from './TotalSessions';

import useDashboard from 'pages/Dashboard/context/dashboardContext';

interface FeaturesTGCProps {
	stats?: any;
}

export const FeaturesTGC: FC<FeaturesTGCProps> = ({ stats }) => {
	const [invitedCoachees, setInvitedCoachees] = useState();
	const [resources, setResources] = useState();
	const [messages, setMessages] = useState();
	const [tasks, setTasks] = useState();
	const [sessionsScheduled, setSessionsScheduled] = useState();
	const [userLogin, setUserLogin] = useState();
	//const [notes, setNotes] = useState();
	const [engagements, setEngagements] = useState();
	const [coachingHours, setCoachingHours] = useState();
	const [sessions, setSessions] = useState();

	const {
		actions: { fetchChartData },
	} = useDashboard();

	useEffect(() => {
		fetchChartData('fInvitedCoachees', (data) => {
			setInvitedCoachees(data);
		});
		fetchChartData('resources', (data) => {
			setResources(data);
		});
		fetchChartData('messages', (data) => {
			setMessages(data);
		});
		fetchChartData('tasks', (data) => {
			setTasks(data);
		});
		fetchChartData('sessionsScheduled', (data) => {
			setSessionsScheduled(data);
		});
		fetchChartData('userLogin', (data) => {
			setUserLogin(data);
		});
		// fetchChartData('notes', (data) => {
		// 	setNotes(data);
		// });
		fetchChartData('engagements', (data) => {
			setEngagements(data);
		});
		fetchChartData('coachingHours', (data) => {
			setCoachingHours(data);
		});
		fetchChartData('sessions', (data) => {
			setSessions(data);
		});
	}, []);

	return (
		<Grid
			mb="4.4rem"
			flex="1"
			gridColumnGap="2rem"
			minHeight={'100vh'}
			gridRowGap={'4rem'}
			overflowX={{ md: 'scroll' }}
		>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 60%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<InvitedCoachees data={invitedCoachees} />
				<TotalResources data={resources} />
			</Grid>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 30% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalMessages data={messages} />
				<TotalTasks data={tasks} />
				<TotalSessionsScheduled data={sessionsScheduled} />
			</Grid>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '60% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalUserLogin data={userLogin} />
				{/* <TotalSharedNotes data={notes} /> */}
			</Grid>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 30% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalEngagements data={engagements} />
				<TotalCoachingHours data={coachingHours} />
				<TotalSessions data={sessions} />
			</Grid>
		</Grid>
	);
};

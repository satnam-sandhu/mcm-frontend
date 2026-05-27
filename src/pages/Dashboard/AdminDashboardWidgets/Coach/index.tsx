import { FC, useEffect, useState } from 'react';

import { Box, Grid, Text } from 'atoms';

import { TotalCoaches } from './TotalCoaches';
import { TotalEngagements } from './TotalEngagements';

import { TotalTGCCoaches } from './TotalTGCCoaches';
//import { TotalProfileCompletedCoaches } from './TotalProfileCompletedCoaches';
import { TotalCoachCapacity } from './TotalCoachCapacity';
import { TotalTGCInvitedCoachees } from './TotalTGCInvitedCoachees';

import { TotalEHuddleCoaches } from './TotalEHuddleCoaches';
import { TotalEHuddleCoachees } from './TotalEHuddleCoachees';

import useDashboard from 'pages/Dashboard/context/dashboardContext';

interface CoachProps {
	stats?: any;
}

export const Coach: FC<CoachProps> = ({ stats }) => {
	const [totalCoaches, setTotalCoaches] = useState();
	const [totalEngagements, setTotalEngagements] = useState();
	const [totalTGCCoaches, setTotalTGCCoaches] = useState();
	//const [totalProfileCompletedCoaches, setTotalProfileCompletedCoaches] = useState();
	const [totalCoachCapacity, setTotalCoachCapacity] = useState();
	const [totalTGCInvitedCoachees, setTotalTGCInvitedCoachees] = useState();

	const [totalEHuddleCoaches, setTotalEHuddleCoaches] = useState();
	const [totalEHuddleCoachees, setTotalEHuddleCoachees] = useState();

	const {
		actions: {
			fetchTotalCoaches,
			fetchTotalEngagements,
			fetchTotalTGCCoaches,
			fetchProfileCompletedCoaches,
			fetchTotalCoachCapacity,
			fetchTotalTGCInvitedCoachees,
			fetchEhuddleCoaches,
			fetchEhuddleCoachees,
		},
	} = useDashboard();

	useEffect(() => {
		fetchTotalCoaches((data) => {
			setTotalCoaches(data);
		});

		fetchTotalEngagements((data) => {
			setTotalEngagements(data);
		});

		fetchTotalTGCCoaches((data) => {
			setTotalTGCCoaches(data);
		});

		// fetchProfileCompletedCoaches((data) => {
		// 	setTotalProfileCompletedCoaches(data);
		// });

		fetchTotalCoachCapacity((data) => {
			setTotalCoachCapacity(data);
		});

		fetchTotalTGCInvitedCoachees((data) => {
			setTotalTGCInvitedCoachees(data);
		});

		fetchEhuddleCoaches((data) => {
			setTotalEHuddleCoaches(data);
		});

		fetchEhuddleCoachees((data) => {
			setTotalEHuddleCoachees(data);
		});
	}, []);

	return (
		<Grid
			mb="4.4rem"
			flex="1"
			gridColumnGap="2rem"
			minHeight={'100vh'}
			overflowX={{ md: 'scroll' }}
		>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 30% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalCoaches data={totalCoaches} />

				<TotalEngagements data={totalEngagements} />
			</Grid>

			<Text my="4rem" fontFamily={'Archivo-Bold'} fontSize={'h4'}>
				Matching
			</Text>

			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 30% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalTGCCoaches data={totalTGCCoaches} />

				{/* <Box bg="white.0" borderRadius="1rem">
					<TotalProfileCompletedCoaches data={totalProfileCompletedCoaches} />
				</Box> */}
				<Box bg="white.0" borderRadius="1rem">
					<TotalCoachCapacity data={totalCoachCapacity} />
				</Box>
				<Box bg="white.0" borderRadius="1rem">
					<TotalTGCInvitedCoachees data={totalTGCInvitedCoachees} />
				</Box>
			</Grid>

			<Text my="4rem" fontFamily={'Archivo-Bold'} fontSize={'h4'}>
				Personal
			</Text>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 30% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<Box bg="white.0" borderRadius="1rem">
					<TotalEHuddleCoaches data={totalEHuddleCoaches} />
				</Box>
				<Box bg="white.0" borderRadius="1rem">
					<TotalEHuddleCoachees data={totalEHuddleCoachees} />
				</Box>
			</Grid>
		</Grid>
	);
};

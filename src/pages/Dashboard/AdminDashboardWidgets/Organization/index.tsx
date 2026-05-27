import { FC, useEffect, useState } from 'react';
import { Box, Grid } from 'atoms';

import { TotalCodes } from './TotalCodes';
import { TotalConnectionRequests } from './TotalConnectionRequests';
import { TotalTGCCoachees } from './TotalTCGCoachees';
import { TotalCoachingHours } from './TotalCoachingHours';

import useDashboard from 'pages/Dashboard/context/dashboardContext';

interface OrganizationProps {
	stats?: any;
}

export const Organization: FC<OrganizationProps> = ({ stats }) => {
	const [totalCodes, setTotalCodes] = useState();
	const [totalConnectionRequests, setTotalConnectionRequests] = useState();
	const [totalTGCCoachees, setTotalTGCCoachees] = useState();
	const [totalCoachingHours, setTotalCoachingHours] = useState();

	const {
		actions: {
			fetchTotalCodes,
			fetchTotalConnectionRequests,
			fetchTotalTGCCoachees,
			fetchTotalCoachingHours,
		},
	} = useDashboard();

	useEffect(() => {
		fetchTotalCodes((data) => {
			setTotalCodes(data);
		});

		fetchTotalConnectionRequests((data) => {
			setTotalConnectionRequests(data);
		});

		fetchTotalTGCCoachees((data) => {
			setTotalTGCCoachees(data);
		});

		fetchTotalCoachingHours((data) => {
			setTotalCoachingHours(data);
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
				<TotalCodes data={totalCodes ? totalCodes : {}} />
				<TotalConnectionRequests data={totalConnectionRequests} />
				<TotalTGCCoachees data={totalTGCCoachees} />
				<TotalCoachingHours data={totalCoachingHours} />
			</Grid>
		</Grid>
	);
};

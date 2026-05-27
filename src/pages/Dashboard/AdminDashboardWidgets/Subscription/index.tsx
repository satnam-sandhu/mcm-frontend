import { FC, useEffect, useState } from 'react';

import { Grid } from 'atoms';

import { TotalRevenue } from './TotalRevenue';
import { TotalCoaches } from './TotalCoaches';
import { TotalCredits } from './TotalCredits';
import { TotalFreeCredits } from './TotalFreeCredits';
import { TotalSubscribers } from './TotalSubscribers';
import { UsersSignup } from './UsersSignup';
import { TotalPurchases } from './TotalPurchases';

import useDashboard from 'pages/Dashboard/context/dashboardContext';

interface SubscriptionProps {
	stats?: any;
}

export const Subscription: FC<SubscriptionProps> = ({ stats }) => {
	const [revenues, setRevenues] = useState();
	const [coaches, setCoaches] = useState();
	const [credits, setCredits] = useState();
	const [freeCredits, setFreeCredits] = useState();
	const [subscribers, setSubscribers] = useState();
	const [usersSignup, setUsersSignup] = useState();
	const [purchases, setPurchases] = useState();

	const {
		actions: {
			fetchRevenues,
			fetchCoaches,
			fetchCredits,
			fetchFreeCredits,
			fetchSubscribers,
			fetchUsersSignup,
			fetchPurchases,
		},
	} = useDashboard();

	useEffect(() => {
		fetchRevenues((data) => {
			setRevenues(data);
		});
		fetchCoaches((data) => {
			setCoaches(data);
		});
		fetchCredits((data) => {
			setCredits(data);
		});
		fetchFreeCredits((data) => {
			setFreeCredits(data);
		});
		fetchSubscribers((data) => {
			setSubscribers(data);
		});
		fetchUsersSignup((data) => {
			setUsersSignup(data);
		});
		fetchPurchases((data) => {
			setPurchases(data);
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
				gridTemplateColumns={{ xs: '1fr', md: '60% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalRevenue data={revenues ? revenues : {}} />
				<TotalCoaches data={coaches} />
			</Grid>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '60% 30%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalSubscribers data={subscribers} />
				<TotalCredits data={credits} />
			</Grid>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '30% 60%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalFreeCredits data={freeCredits} />
				<UsersSignup data={usersSignup} />
			</Grid>
			<Grid
				gridTemplateColumns={{ xs: '1fr', md: '60%' }}
				gridColumnGap="3rem"
				gridRowGap="3.2rem"
				height="100%"
				width="100%"
			>
				<TotalPurchases data={purchases} />
			</Grid>
		</Grid>
	);
};

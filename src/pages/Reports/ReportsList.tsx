import { Box } from 'atoms';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
//import BodyContainer from 'molecules/BodyContainer';
import React from 'react';
import { useParams } from 'react-router';
//import tutorialHeader from '../../assets/images/tutorials/reports/header.png';
// import { ImportExcel } from '../Reports';
import { CoachingList } from './Coaching';
import { SupervisionList } from './Supervision';

export interface ListProps {}

export const ReportsList: React.FC<ListProps> = ({}: ListProps) => {
	const { type = 'coaching', ...restParams } = useLocationQuery();
	//const [currentTab, setCurrentTab] = React.useState<any>(type);
	const params = useParams();
	const setQuery = useLocationQuerySet();

	React.useEffect(() => {
		if (type !== '') {
			//setCurrentTab(type);
			setQuery({ ...restParams });
		}
	}, [useLocationQuery]);

	return (
		<Box>
			{params?.page === 'supervision' ? <SupervisionList key={'superlist'} /> : ''}
			{params?.page !== 'supervision' ? <CoachingList key={'coachlist'} /> : ''}
		</Box>
	);
};

import { FC } from 'react';
import { Routes, Route } from 'react-router-dom';

import { CoachesList } from './Coaches';
import { NotMatchingCoachesList } from './NotMatchingCoaches';
import { CoacheesList } from './Coachees';
import { PoolCoachesList } from './PoolCoaches';
import { UsersDetail } from './UsersDetail';
import { CreatePool } from './PoolCoaches/CreatePool';
import { PoolDetail } from './PoolCoaches/PoolDetail';

import { UserProvider } from './context/users';
import { SchoolProvider } from '../Schools/context/schools';
import { OrganizationProvider } from '../Organizations/context/organizations';
import { TagProvider } from 'pages/Tags/context/tags';
import { ConnectionProvider } from 'pages/Connections/context/connections';

export interface UsersProps {}

export const UsersPage: FC<UsersProps> = (_props: UsersProps) => {
	return (
		<UserProvider>
			<SchoolProvider>
				<OrganizationProvider>
					<ConnectionProvider>
					<TagProvider>
						<Routes>
							<Route path={`/`} element={<CoachesList />} />
							<Route path={`/not-matching-coaches`} element={<NotMatchingCoachesList />} />
							<Route path={`/coachees`} element={<CoacheesList />} />
							<Route path={`/:mode/:listType/:id`} element={<UsersDetail />} />

							<Route path={`/pool-of-coaches`} element={<PoolCoachesList />} />
							<Route path={`/pool-of-coaches/add`} element={<CreatePool/>} />
							<Route path={`/pool-of-coaches/edit/:id`} element={<CreatePool/>} />
							<Route path={`/pool-of-coaches/view/:id`} element={<PoolDetail/>} />
						</Routes>
					</TagProvider>
				</ConnectionProvider>
				</OrganizationProvider>
			</SchoolProvider>
		</UserProvider>
	);
};

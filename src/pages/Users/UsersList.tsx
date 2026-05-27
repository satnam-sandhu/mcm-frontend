import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Tabs } from 'antd';

import { Box, Button, Flex, Icon, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { UsersFilters } from './UsersFilters';

import { urlQueryToObj } from 'utils/buildQuery';
import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import useVisibleState from 'hooks/useVisibleStates';

import { CoachesList } from './Coaches';
import { CoacheesList } from './Coachees';
//import { SupervisorsList } from './Supervisors';
import { PoolCoachesList } from './PoolCoaches';

import useUsers from './context/users';

export interface UsersListProps {}

export const UsersList: FC<UsersListProps> = (_props: UsersListProps) => {
	const searchParams = useLocationQuery();
	const setQuery = useLocationQuerySet();

	const { type = 'coaches', ...restParams } = useLocationQuery();
	const [currentTab, setCurrentTab] = useState<any>(type || 'coaches');

	const [appliedFilter, setAppliedFilters]: any = useState({});
	const [selectedRow]: [any[], any] = useState([]);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [userDetails, setUserDetails]: any = useState();
	const { visible } = useVisibleState(false);

	const {
		actions: { deleteUser, fetchUsers },
	} = useUsers();

	const fetchUsersWithParams = () => {
		let query: any = urlQueryToObj(window.location.search);
		query.list = true;
		fetchUsers(query);
	};

	const addOrRemoveFilterParam = (isAdd: boolean, key: string, value?: any) => {
		searchParams['page'] = '1';
		setQuery(searchParams);
	};

	useEffect(() => {
		Object.keys(appliedFilter).forEach((key: string) =>
			addOrRemoveFilterParam(appliedFilter[key], key, appliedFilter[key])
		);
		fetchUsersWithParams();
	}, [appliedFilter]);

	useEffect(() => {
		if (visible) {
			setAppliedFilters({});
			setQuery({});
		}
	}, [visible, setQuery]);

	const items = [
		{ label: 'Coaches', key: 'coaches', children: <CoachesList /> },
		{ label: 'Coachees', key: 'coachees', children: <CoacheesList /> },
		{ label: 'Pool of coaches', key: 'pool-of-coaches', children: <PoolCoachesList /> },
	];

	return (
		<>
			<PageHeader title="Users" pl="10px">
				<Box display="flex">
					{selectedRow?.length > 0 && (
						<Button
							mr="1.6rem"
							onClick={() => {
								setAskDeleteConfirmation(true);
							}}
						>
							<Flex>
								<Icon name="deleteIcon" width="1.3rem" mr="1.5rem" /> Delete
							</Flex>
						</Button>
					)}
					<Link to={`/admin/users/add?type=${type}`}>
						<Button disabled={selectedRow?.length !== 0}>
							<Flex>
								<Icon name="plus" width="1.3rem" mr="1.3rem" /> Add User
							</Flex>
						</Button>
					</Link>
				</Box>
			</PageHeader>
			<BodyContainer bg="white.25">
				<Tabs
					activeKey={currentTab}
					defaultActiveKey="coaches"
					className="custom-tabs"
					onTabClick={(tab) => {
						setCurrentTab(tab);
						searchParams['type'] = tab;
						setQuery({ ...restParams, ...searchParams });
					}}
					items={items}
				/>

				<AskConfirmation
					title={'Delete School?'}
					message={
						<Text>
							Are you sure you wish to delete this school? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
						setUserDetails('');
					}}
					onOk={() => {
						deleteUser(userDetails?._id, true, fetchUsersWithParams);
						setAskDeleteConfirmation(false);
						setUserDetails('');
					}}
					onOkText={'Delete'}
				/>

				<UsersFilters
					initialValues={appliedFilter}
					onFilter={(values: any) => {
						setAppliedFilters({ ...appliedFilter, ...values });
					}}
				/>
			</BodyContainer>
		</>
	);
};

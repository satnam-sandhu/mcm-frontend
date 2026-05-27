import { FC, useEffect } from 'react';
import { useParams } from 'react-router';

import { Box } from 'atoms';
import PageHeader from 'molecules/PageHeader';
import BodyContainer from 'molecules/BodyContainer';

//import useAuth from 'pages/Auth/context/Authentication';
import useUsers from 'pages/Users/context/users';
//import useConnections from 'pages/Connections/context/connections';

export interface SessionsDetailProps {}

export const SessionDetail: FC<SessionsDetailProps> = (_props: SessionsDetailProps) => {
	const { page }: any = useParams();

	// const {
	// 	state: { currentTask },
	// 	actions: { createOne, sendInvite },
	// } = useConnections();

	const {
		//state: { list: usersList },
		actions: { fetchUsers },
	} = useUsers();

	// const {
	// 	state: {
	// 		user,
	// 		currentPortal,
	// 	},
	// 	actions: { getOne, createOne, updateOne, deleteResource },
	// } = useAuth();

	useEffect(() => {
		fetchUsers({ all: true });
	}, []);

	return (
		<>
			<PageHeader
				title={page === 'invite' ? 'Invite new person' : 'Create Connection'}
				pl="10px"
			/>

			<>
				<BodyContainer bg="transparent" width={{ xs: '100%', md: '50%' }}>
					<Box
						background="white.0"
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						mb="8rem"
					>
						{/* {page === 'invite' && (
							<CoacheeInviteForm
								onSubmit={(values) => {
									sendInvite(values, () => {
										navigate('/coach/connections');
									});
								}}
								defaultValue={null}
							/>
						)}{' '} */}
						{/* {page === 'create-connection' && (
							<CreateConnectionForm
								onSubmit={(values) => {
									createOne(values, () => {
										navigate('/admin/connections');
									});
								}}
								defaultValue={null}
								usersList={usersList?.users || []}
							/>
						)} */}
					</Box>
				</BodyContainer>
			</>
		</>
	);
};

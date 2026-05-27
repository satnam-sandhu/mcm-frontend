import { FC, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box } from 'atoms';
import { BodyContainer, PageHeader } from 'molecules';
import useAuth from 'pages/Auth/context/Authentication';
import { CoacheeInviteForm } from './CoacheeInviteForm';
import { CreateConnectionForm } from './CreateConnectionForm';

import useUsers from 'pages/Users/context/users';
import useConnections from 'pages/Connections/context/connections';

export interface ConnectionDetailProps {}

export const ConnectionAddEditDetail: FC<ConnectionDetailProps> = (
	_props: ConnectionDetailProps
) => {
	const { page }: any = useParams();
	const navigate = useNavigate();

	const {
		//state: { currentTask },
		actions: { createOne, sendInvite },
	} = useConnections();

	const {
		state: { list: usersList },
		actions: { fetchUsers },
	} = useUsers();

	const {
		state: { user },
	} = useAuth();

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
						{page === 'invite' && (
							<CoacheeInviteForm
								// onSubmit={(values) => {
								// 	sendInvite(
								// 		{ ...values, coach: user?._id, createdBy: user?._id },
								// 		(data, error) => {
								// 			if (data) navigate('/coach/connections');
								// 			else if (
								// 				error === 'No enough credits to add connections'
								// 			)
								// 				setCreditLimitError(true);
								// 		}
								// 	);
								// }}
								defaultValue={null}
								//setCreditLimitError={() => setCreditLimitError(!creditLimitError)}
								//creditLimitError={creditLimitError}
							/>
						)}{' '}
						{page === 'create-connection' && (
							<CreateConnectionForm
								onSubmit={(values) => {
									createOne(values, () => {
										navigate('/admin/connections');
									});
								}}
								defaultValue={null}
								usersList={usersList?.users || []}
							/>
						)}
					</Box>
				</BodyContainer>
			</>
		</>
	);
};

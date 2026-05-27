import { FC, useEffect } from 'react';
import { useParams } from 'react-router';

import { Box, Grid } from 'atoms';
import { PageHeader } from 'molecules';
import { ContactDetails } from './ContactDetails';
import { Attachments } from './Attachments';
import { GroupList } from './GroupList';

import useUsers from './context/organizations';

import { EnumKeyFromValue, ORGANIZATION_TYPES } from 'typings/enums/users';

export interface OrganizationsDetailProps {}

export const ViewDetail: FC<OrganizationsDetailProps> = (_props: OrganizationsDetailProps) => {
	const { id }: any = useParams();

	const {
		state: { currentOrganization, currentGroup, contacts },
		actions: { getOne },
	} = useUsers();

	useEffect(() => {
		if (id) {
			getOne(id);
			//getOrganizationContacts(id, { all: true });
		}
	}, []);

	return (
		<>
			<PageHeader
				title={id ? currentOrganization?.name : ''}
				pl="10px"
				mb="1rem"
			></PageHeader>
			<Box textTransform="capitalize">
				{/* {currentOrganization?.type} */}
				{currentOrganization?.type
					? EnumKeyFromValue(ORGANIZATION_TYPES, currentOrganization?.type).toLowerCase()
					: ''}
			</Box>

			<Grid
				gridTemplateColumns={{ xs: 'unset', md: '70% 25%' }}
				gridTemplateRows="auto auto"
				gridRowGap="10px"
				gridColumnGap="21px"
			>
				<Box>
					<GroupList organizationId={id} />
				</Box>

				<Box>
					<ContactDetails contacts={currentOrganization?.contacts} />
					{currentGroup?.attachments?.length > 0 && (
						<Attachments attachments={currentGroup?.attachments || []} />
					)}
				</Box>
			</Grid>
		</>
	);
};

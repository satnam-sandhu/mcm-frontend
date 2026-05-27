import React from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box } from 'atoms';
import { PageHeader } from 'molecules';
import { CodeForm } from './CodeForm';
import { OrganizationForm } from './OrganizationForm';
import { useLocationQuery } from 'hooks/useLocationQuery';

import useOrganizations from './context/organizations';

export interface OrganizationsDetailsProps {}

export const OrganizationsDetail: React.FC<OrganizationsDetailsProps> = (
	_props: OrganizationsDetailsProps
) => {
	const { id, page, groupId }: any = useParams();

	const navigate = useNavigate();
	const {
		state: { currentOrganization, currentGroup, contacts, codes },
		actions: {
			getOne,
			createOne,
			updateOne,
			createGroup,
			updateGroup,
			getGroup,
			getOrganizationGroupCodes,
			resetGroupCodes,
		},
	} = useOrganizations();

	React.useEffect(() => {
		resetGroupCodes();

		if (id) {
			getOne(id);
			//getOrganizationContacts(id, { all: true });
		}
		if (groupId) {
			getOrganizationGroupCodes({ all: true, organizationVertical: groupId });
			getGroup(groupId);
		}
	}, []);

	return (
		<>
			{page === 'codes' ? (
				<>
					<Box
						p="1rem"
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					>
						<CodeForm
							onSubmit={(data) => {
								let newData = {
									organization: id,
									...data,
								};
								if (groupId && page === 'codes')
									updateGroup(groupId, newData, () => {
										if (window.history.length > 1) {
											navigate(-1);
										} else window.location.href = `/admin/organizations`;
									});
								else {
									createGroup(newData, (group) => {
										window.location.href = `/admin/organizations/${id}/codes/edit/${group?._id}`;
									});
								}
							}}
							defaultValue={groupId ? currentGroup : {}}
							//codes={codes}
						/>
					</Box>
				</>
			) : (
				<>
					<PageHeader
						title={id ? 'Edit Organisation' : 'Information'}
						pl="10px"
					></PageHeader>
					<Box
						p="1rem"
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					>
						<OrganizationForm
							onSubmit={(data) => {
								delete data?.meta;
								if (id)
									updateOne(id, data, () => {
										// navigate({
										// 	pathname: `/admin/organizations`,
										// 	search: createSearchParams(searchParams)?.toString(),
										// });
										//navigate(-1);
										if (window.history.length > 1) {
											navigate(-1);
										} else navigate(`/admin/organizations`);
									});
								else
									createOne(data, (data) => {
										navigate(`/admin/organizations/${data}/codes/add`);
									});
							}}
							defaultValue={
								id ? { ...currentOrganization, organizationContacts: contacts } : {}
							}
						/>
					</Box>
				</>
			)}
		</>
	);
};

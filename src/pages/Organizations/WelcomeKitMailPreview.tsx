import React from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box, Button } from 'atoms';
import { PageHeader } from 'molecules';
import { toJSON } from 'utils/helpers';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { WELCOME_KIT_TEMPLATE } from '../../assets/welcomekit/welcome2';
import '../../assets/welcomekit/style.css';

import useOrganizations from './context/organizations';

export interface WelcomeKitMailPreviewProps {}

export const WelcomeKitMailPreview: React.FC<WelcomeKitMailPreviewProps> = (
	_props: WelcomeKitMailPreviewProps
) => {
	const { id, groupId }: any = useParams();
	const searchParams: any = useLocationQuery();

	//let parsedData: any = toJSON(base64?.decode(searchParams?.data));
	let parsedData: any = toJSON(searchParams?.data);

	const navigate = useNavigate();
	const {
		actions: { getOne, getGroup, getOrganizationGroupCodes, resetGroupCodes },
	} = useOrganizations();

	React.useEffect(() => {
		if (id) {
			getOne(id);
		}
		if (groupId) {
			resetGroupCodes();
			getOrganizationGroupCodes({ all: true, organizationVertical: groupId });
			getGroup(groupId);
		}
	}, []);

	let params = parsedData;

	let newData: any = {
		organization: params?.organization,
		organizationGroup: params?.groupId,
		organizationGroupCode: params?._id,
	};

	if (params?.coachee?._id) {
		newData = {
			...newData,
			coacheeId: params?.coachee?._id,
			email: params?.coachee?.email,
			firstName: params?.coachee?.firstName,
			lastName: params?.coachee?.lastName,
		};
	}

	const coacheeRegisterUrl =
		process.env.REACT_APP_ENV_HOST + '/register/coachee?' + new URLSearchParams(newData);

	let welcomeKitHtml = WELCOME_KIT_TEMPLATE.replaceAll(
		'COACHEE_NAME_1',
		parsedData?.coachee?.firstName || 'Firstname'
	)
		.replaceAll('ORGANIZATION_VERTICAL_CODE_2', parsedData?.code || '-')
		.replaceAll('COACHEE_REGISTER_URL_3', coacheeRegisterUrl || '-')
		.replaceAll('SESSIONS_COUNT_4', parsedData?.sessionPackage?.count || '-')
		.replaceAll('SESSION_PACKAGE_MINUTES_5', parsedData?.sessionPackage?.minutes || '-')
		.replaceAll('CONDITIONAL_SESSIONS_6', `${parsedData?.sessionPackage?.count / 2 || '-'}`);

	return (
		<>
			<Box>
				<PageHeader title={'Welcome kit preview'} pl="10px">
					{' '}
					<Box>
						<Button
							id="view"
							variant="primary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => {
								window.close();
							}}
						>
							Close Preview
						</Button>
					</Box>
				</PageHeader>
			</Box>

			<Box mb={{ xs: '4rem', md: '4rem' }} wordBreak="break-word">
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					///p="32px"
					fontSize={'h5'}
				>
					<Box mb="2.4rem" fontFamily={'Inter-Regular!important'}>
						<div
							className="vieweditorcontent1"
							style={{
								width: '100%',
								transform: 'scale(1)',
								transformOrigin: '50px 50px',
								minWidth: '1200px',
							}}
							dangerouslySetInnerHTML={{ __html: welcomeKitHtml }}
						></div>
					</Box>
				</Box>
			</Box>
		</>
	);
};

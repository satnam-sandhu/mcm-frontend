import { FC, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { Box, Flex, Text, ProgressBar } from 'atoms';
import { UserType } from 'typings/enums/users';
import { About } from './About';
import { BioExperience } from './../Users/ViewBioExperience';

import useAuth from 'pages/Auth/context/Authentication';
import { SchoolProvider } from 'pages/Schools/context/schools';
import { CohortProvider } from 'pages/Cohorts/context/cohorts';
import { TagProvider } from 'pages/Tags/context/tags';

import { findPercentage } from 'helpers/common';

export type OtherProfileProps = {
	userType?: UserType;
};

export const OtherProfile: FC<OtherProfileProps> = ({ userType = 2, ...rest }) => {
	const { id }: any = useParams();
	const [profileInfo, setProfileInfo] = useState<any>({});
	const [profileCompletedPercentage, setProfileCompletedPercentage] = useState<any>(0);

	const {
		state: { currentPortal },
		actions: { getOtherProfile },
	} = useAuth();

	useEffect(() => {
		if (id)
			getOtherProfile(id, async (data) => {
				setProfileInfo(data);

				let val = await findPercentage(currentPortal, data, true);
				setProfileCompletedPercentage(val);
			});
	}, []);

	return (
		<>
			<Flex
				justifyContent="space-between"
				alignItems="baseline"
				display={{ xs: 'block!important', md: 'flex!important' }}
			>
				<Text
					fontFamily="Archivo-Bold"
					fontSize="28.43px"
					lineHeight="110%"
					color="primary.50"
					mb={{ xs: '2.4rem', md: '4.4rem' }}
				>
					Profile
				</Text>

				{/* {currentPortal === 'coach' && (
					<Flex alignItems="center" mb={{ xs: '2rem', md: '0' }}>
						<Text mr="1.6rem" color="#4B5563">
							Profile completion
						</Text>
						<Box width={{ xs: '190px', md: '250px' }}>
							<ProgressBar
								text={'Profile completion'}
								percentage={profileCompletedPercentage}
								type={1}
							/>
						</Box>
					</Flex>
				)} */}
			</Flex>

			<TagProvider>
				<SchoolProvider>
					<CohortProvider>
						<Box
							background="white.0"
							mb="4rem"
							p="1rem"
							borderRadius="5px"
							width={{ xs: '100%', md: '65%' }}
						>
							<About
								initialValues={profileInfo}
								userType={currentPortal}
								onSubmit={(res) => {}}
								isViewMode={true}
							/>
						</Box>

						{((currentPortal === 'coachee' &&
							(profileInfo?.organizationVerticalCodes?.length > 0 ||
								profileInfo?.meta?.codeVerifiedForOrganization ||
								profileInfo?.preference?.coach?.bio)) ||
							(currentPortal === 'coach' &&
								profileInfo?.preference?.coachee?.bio)) && (
							<Box width={{ xs: '100%', md: '65%' }}>
								<BioExperience
									defaultValue={profileInfo || {}}
									listType={currentPortal === 'coach' ? 'coachees' : 'coache'}
								/>
							</Box>
						)}
					</CohortProvider>
				</SchoolProvider>
			</TagProvider>
		</>
	);
};

import { FC, useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { message, Modal } from 'antd';
import * as Sentry from '@sentry/react';
import { toast as messagetoast } from 'react-toastify';

import { Box, Flex, Text, Button, ProgressBar, Grid } from 'atoms';
import { UserType } from 'typings/enums/users';

import { About } from './About';
import { Experience } from './Experience';
import { Matching } from './Matching';
import { Security } from './Security';
import { PricingPlanPurchaseHistory } from '../Subscription/PricingPlanPurchaseHistory';

import { PricingPlanDetails } from '../Subscription/PricingPlanDetails';

import { findPercentage, checkprofileCompleted } from 'helpers/common';

import useAuth from 'pages/Auth/context/Authentication';
import { SchoolProvider } from 'pages/Schools/context/schools';
import { CohortProvider } from 'pages/Cohorts/context/cohorts';
import { TagProvider } from 'pages/Tags/context/tags';

export type ProfileProps = {
	userType?: UserType;
};

export const Profile: FC<ProfileProps> = ({ userType = 2, ...rest }) => {
	const { page } = useParams();
	const [profileInfo, setProfileInfo] = useState<any>({});
	const [profileCompletedPercentage, setProfileCompletedPercentage] = useState<any>(0);
	const [fullProfilePercentage, setFullProfilePercentage] = useState<any>(0);

	const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

	const location = useLocation();
	const navigate = useNavigate();

	const {
		state: { user, currentPortal, languages },
		actions: {
			changePassword,
			updateProfile,
			getProfile,
			updateProfileManagement,
			getLanguages,
		},
	} = useAuth();

	useEffect(() => {
		getProfile(async (data) => {
			setProfileInfo(data);

			let total = await findPercentage(currentPortal, data, true);
			setFullProfilePercentage(total);

			let val = await findPercentage(currentPortal, data);
			setProfileCompletedPercentage(val);
		});
	}, [location.pathname]);

	useEffect(() => {
		getLanguages();
	}, []);

	let preferenceData = profileInfo?.preference?.[`${currentPortal}`];

	let eng = languages?.find((obj: any) => obj.label === 'English');
	let languagesOption = languages?.filter((obj: any) => obj?.label !== 'English');
	languagesOption = languagesOption?.sort((a: any, b: any) => a?.label?.localeCompare(b.label));
	languagesOption = [eng, ...languagesOption];

	const returnProfileStatus = async (newVal: any) => {
		let profileCompleteStatus = await checkprofileCompleted(currentPortal, newVal);

		// Coach side double check all the required fields should be filled & school status also need check
		if (profileCompleteStatus && currentPortal === 'coach') {
			if (
				profileInfo?.school &&
				//profileInfo?.school?.matchingEligiblity === 1 && removing this logic of school and making this user level eligibility
				profileInfo?.meta?.schoolCodeVerified &&
				profileInfo?.cohort
			) {
				return true;
			} else {
				return false;
			}
		} else {
			return profileCompleteStatus;
		}
	};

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
					{page === 'about' && 'About you'}
					{page === 'experience' && 'Experience'}
					{page === 'matching' && 'Matching'}
					{page === 'security' && 'Security'}
					{page === 'payments-history' && 'Session Credit History'}
					{page === 'pricing-details' && 'Pricing Plan Details'}
				</Text>

				{currentPortal !== 'admin' &&
					page !== 'payments-history' &&
					page !== 'pricing-details' && (
						<Box>
							<Flex
								alignItems="center"
								mb={{ xs: '2rem', md: '0' }}
								justifyContent={'space-between'}
							>
								<Text mr="1.6rem" color="#4B5563">
									Full profile completion
								</Text>
								<Box width={{ xs: '190px', md: '250px' }}>
									<ProgressBar
										text={'Profile completion'}
										percentage={fullProfilePercentage}
										type={1}
									/>
								</Box>
							</Flex>

							{currentPortal === 'coach' &&
								user?.meta?.schoolCodeVerified &&
								//user?.school?.matchingEligiblity === 1 && ( removing this logic of school and making this user level eligibility
								user?.preference?.coach?.matchingEligiblity === true && (
									<Flex
										alignItems="center"
										mb={{ xs: '2rem', md: '0' }}
										justifyContent={'space-between'}
										mt="1.2rem"
									>
										<Text mr="1.6rem" color="#4B5563">
											Ready for matching
										</Text>
										<Box width={{ xs: '190px', md: '250px' }}>
											<ProgressBar
												text={'Profile completion'}
												percentage={profileCompletedPercentage}
												type={1}
											/>
										</Box>
									</Flex>
								)}
						</Box>
					)}
			</Flex>

			<TagProvider>
				<SchoolProvider>
					<CohortProvider>
						<Box
							background={page === 'pricing-details' ? 'unset' : 'white.0'}
							//mb="10rem"
							p="1rem"
							borderRadius="5px"
							width={{ xs: '100%', md: page === 'pricing-details' ? '100%' : '65%' }}
						>
							{page === 'about' && (
								<About
									initialValues={user}
									userType={currentPortal}
									onSubmit={async (res: any) => {
										if(res?.meta?.schoolCodeVerified && !res?.cohort){
											messagetoast.error("Please select a cohort");
											return;
										}
										if (user?.email === res?.email) {
											if (res?.organization) {
												delete res.organization;
											}

											let data: any = res?.preference?.[currentPortal] || {};
											/* Preference keys sorting */
											data = Object.keys(data)
												.sort()
												.reduce(
													(acc, key) => ({
														...acc,
														[key]: data[key],
													}),
													{}
												);

											let newVal = {
												...res,
												email: user?.email,
												phone: res?.countryCode
													? res?.phone
															?.replace(res?.countryCode, '')
															?.trim()
													: '',
												preference: {
													...res?.preference,
													[currentPortal]: {
														...data,
													},
												},
											};

											/* Get all the fields filled status */
											let status = await returnProfileStatus({
												...profileInfo,
												...newVal,
											});

											newVal = {
												...newVal,
												meta: {
													...newVal.meta,
													profileCompleted: status || false,
												},
											};

											let oldData = user;

										updateProfile({ ...newVal, page: 'about' }, (data) => {
											if (
												!oldData?.meta?.profileCompleted &&
												data?.meta?.profileCompleted
											) {
												setShowSuccessModal(true);

												setTimeout(() => {
													setShowSuccessModal(false);
													if (
														(currentPortal === 'coach' &&
															user?.school &&
														//	user?.school?.matchingEligiblity && removing this logic of school and making this user level eligibility
															user?.preference?.coach?.matchingEligiblity === true &&
															user?.meta?.schoolCodeVerified) ||
														(currentPortal === 'coachee' &&
															user?.meta
																?.codeVerifiedForOrganization)
													) {
														navigate(
															`/${currentPortal}/profile/matching`
														);
													}
												}, 3000);
											} else {
												if (
													(currentPortal === 'coach' &&
														user?.school &&
														user?.school?.matchingEligiblity &&
														user?.meta?.schoolCodeVerified) ||
													(currentPortal === 'coachee' &&
														user?.meta?.codeVerifiedForOrganization)
												) {
													navigate(
														`/${currentPortal}/profile/matching`
													);
												}
											}
										});
										} else {
											//updateProfile({ ...res });
											// changeEmail({
											// 	...res,
											// 	email: 'sureshkk+010@wekancode.com',
											// });
										}
									}}
								/>
							)}
							{page === 'experience' && (
								<Experience
									userType={currentPortal}
									initialValues={{
										...preferenceData,
										...(preferenceData?.languages?.length === 0 && {
											languages: [languagesOption?.[0]],
										}),
									}}
									onSubmit={async (res) => {
										try {
											let newVal: any = {
												preference: {
													[`${currentPortal}`]: {
														userType: currentPortal,
														...res,
													},
												},
											};

											/* Get all the fields filled status */
											let status = await returnProfileStatus({
												...profileInfo,
												...newVal,
											});

											newVal = {
												...newVal,
												meta: {
													profileCompleted: status || false,
												},
											};

											let oldData = user;

											updateProfileManagement(newVal, () => {
												getProfile(async (data) => {
													setProfileInfo(data);
													let val = await findPercentage(
														currentPortal,
														data
													);
													setProfileCompletedPercentage(val);

													setTimeout(() => {}, 3000);
													let total = await findPercentage(
														currentPortal,
														data,
														true
													);
													setFullProfilePercentage(total);

												if (
													!oldData?.meta?.profileCompleted &&
													data?.meta?.profileCompleted
												) {
													setShowSuccessModal(true);
													setTimeout(() => {
														setShowSuccessModal(false);
														navigate(
															currentPortal === 'coach'
																? `/${currentPortal}/connections/requests`
																: `/${currentPortal}/connections`
														);
													}, 3000);
												} else
													navigate(`/${currentPortal}/connections`);
												});
											});
										} catch (error) {
											// Log the error to Sentry
											Sentry.captureException(error);

											// Handle the error as needed
											console.error('An error occurred:', error);
										}
									}}
									defualtValue={
										//profileInfo?.preference?.[`${currentPortal}`] || ''
										preferenceData || []
									}
								/>
							)}

							{page === 'matching' && (
								<Matching
									defualtValue={
										{
											...(!user?.meta?.profileCompleted && {
												matchingInterested: true,
											}),
											...preferenceData,
											...(preferenceData?.languages?.length === 0 && {
												languages: [languagesOption?.[0]],
											}),
										} || ''
									}
									userType={currentPortal}
									onSubmit={async (res) => {
										try {
											let newVal: any = {
												userType: currentPortal,
												...res,
											};

											newVal = {
												preference: {
													[`${currentPortal}`]: newVal,
												},
											};

											/* Get all the fields filled status */
											let status = await returnProfileStatus({
												...profileInfo,
												...newVal,
											});

											newVal = {
												...newVal,
												meta: {
													...newVal.meta,
													profileCompleted: status || false,
												},
											};

											let oldData = user;

											updateProfileManagement(newVal, () => {
												getProfile((data) => {
													setProfileInfo(data);

												if (
													!oldData?.meta?.profileCompleted &&
													data?.meta?.profileCompleted
												) {
													setShowSuccessModal(true);
													setTimeout(() => {
														setShowSuccessModal(false);
														navigate(
															currentPortal === 'coach'
																? `/${currentPortal}/connections/requests`
																: `/${currentPortal}/connections`
														);
													}, 3000);
												} else
													navigate(
														`/${currentPortal}/profile/experience`
													);
												});
											});
										} catch (error) {
											// Log the error to Sentry
											Sentry.captureException(error);

											// Handle the error as needed
											console.error('An error occurred:', error);
										}
									}}
									languages={languagesOption}
								/>
							)}
							{page === 'security' && (
								<Security
									onSubmit={(res) => {
										changePassword(
											{
												...res,
												email: user?.user?.email || user?.data?.email,
											},
											() => {
												message.success(
													'Password changed successfully, Please login again to continue'
												);
												setTimeout(() => {
													localStorage.clear();
													sessionStorage.clear();
													window.location.href = '/login';
												}, 3000);
											}
										);
									}}
								/>
							)}

							{page === 'payments-history' && <PricingPlanPurchaseHistory />}

							{page === 'pricing-details' && <PricingPlanDetails />}

							<Modal
								open={showSuccessModal}
								onCancel={() => {
									setShowSuccessModal(false);
								}}
								footer={false}
								width={650}
							>
								<Box p={'12px'}>
									<Text fontSize={'p1'} mb="1.5rem">
										{currentPortal === 'coach'
											? // 	`Congratulations, your matching profile is complete and you
											  // are ready to receive connection requests from relevant
											  // coachees.`
											  'Congratulations, your matching profile is complete and you are ready to receive connection requests from relevant coachees.'
											: `Congratulations, your matching profile is complete and you are ready to send connection requests to relevant coaches`}
									</Text>
								</Box>
							</Modal>
						</Box>
					</CohortProvider>
				</SchoolProvider>
			</TagProvider>
		</>
	);
};

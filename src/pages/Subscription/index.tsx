import { CheckCircleFilled } from '@ant-design/icons';
import { List, Modal, Radio, Tabs, message } from 'antd';
import { Box, Button, Flex, Icon, Image, Input, Text } from 'atoms';
import { FC, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Subscription1 from 'assets/images/Subscription1.png';
import Subscription2 from 'assets/images/Subscription2.png';
import Subscription3 from 'assets/images/Subscription3.png';
import SubscriptionMonthlyHeader from 'assets/images/plan-summary-monthly-right-monthly-header.png';
import SubscriptionYearlyHeader from 'assets/images/plan-summary-monthly-right-yearly-header.png';
import SubscriptionStep1 from 'assets/images/plan-summary-monthly-right-step1.png';
import SubscriptionStep2 from 'assets/images/plan-summary-monthly-right-step2.png';
import visa from 'assets/images/visa.png';

import { useLocationQuery } from 'hooks/useLocationQuery';

import { PriceFormat, findOriginalPrice, findDiscountPrice } from 'helpers/common';
import useAuth from 'pages/Auth/context/Authentication';
import { PLAN_TYPES, DEFAULT_FREE_CREDIT } from 'typings/enums/users';
import { PaymentSuccess } from './PaymentSuccess';

export interface UsersProps {}

export const Subscription: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();

	const searchParams: any = useLocationQuery();

	const [tenure, setTenure] = useState<number>(0);

	const [planType, setPlanType] = useState<string>('');

	const [page, setPage] = useState<string>('selectTenure');

	const [subscriptionTenureType, setSubscriptionTenureType] = useState<string>('2');

	const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<any>();

	const [selectedPlanId, setSelectedPlanId] = useState<any>(null);

	const [singlePlanData, setSinglePlanData] = useState<any>();

	const [couponApplied, setCouponApplied] = useState<any>();

	const [open, setOpen] = useState<boolean>(false);

	const [openSubscription, setOpenSubscription] = useState<boolean>(false);

	const [loading, setLoading] = useState<boolean>(false);

	const [showSuccess, setShowSuccess] = useState<boolean>(false);

	const [couponInput, setCouponInput] = useState<any>('');

	const {
		state: { user, plans, paymentMethods, subscriptionCredits },
		actions: {
			fetchPlans,
			getPlan,
			getPaymentMethods,
			getProfile,
			addPayment,
			applyCoupon,
			getSubscriptionCredits,
		},
	} = useAuth();

	useEffect(() => {
		getProfile();
		getSubscriptionCredits(user?._id);
	}, []);

	useEffect(() => {
		fetchPlans();
		getPaymentMethods(user?.stripeCustomerId);
	}, []);

	useEffect(() => {
		if (searchParams?.selectedplan) {
			setSelectedPlanId(searchParams?.selectedplan);
			getPlan(searchParams?.selectedplan, (data) => {
				setSinglePlanData(data);
				if (data?.type === PLAN_TYPES.BUNDLE_PACKAGE) {
					setPlanType('bundle');
				} else {
					setPlanType('subscription');
					setSubscriptionTenureType(
						data?.type === PLAN_TYPES.SUBSCRIPTION_MONTHLY ? '1' : '2'
					);
				}
			});
		}
	}, [searchParams?.selectedplan]);

	useEffect(() => {
		if (searchParams?.page) {
			setPage(searchParams?.page);
		} else {
			setPage('selectTenure');
		}
	}, [searchParams?.page]);

	useEffect(() => {
		if (paymentMethods?.length > 0) {
			setSelectedPaymentMethodId(paymentMethods?.find((x: any) => x?.default)?.id);
		}
	}, [paymentMethods]);

	useEffect(() => {
		const element = document.getElementById('plan');
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	}, [planType]);

	// useEffect(() => {
	// 	const plan1 = plans?.find((obj: any) => obj?.value === bundlePlan);
	// 	setPlan(plan1);
	// }, [bundlePlan]);

	// useEffect(() => {
	// 	const plan1 = plans?.find((obj: any) => obj.value === subscriptionPlan);
	// 	setPlan(plan1);
	// }, [subscriptionPlan]);

	const data = [
		{ title: 'Scheduling' },
		{ title: 'Client Management' },
		{ title: 'In-platform messaging' },
		{ title: 'Automated messaging' },
		{ title: 'File Sharing' },
		{ title: 'Contract Management' },
		{ title: 'Assigning Tasks' },
		{ title: 'Flexible session credit plans' },
		{ title: 'Integrated Zoom' },
		{ title: 'Diary integration' },
		{ title: 'Client feedback' },
		{ title: 'Automated coaching log Formatted to support credential application' },
	];
	const recommendationOptions = [
		{ label: '1 - 2 sessions in a month', value: 2 },
		{ label: '2 - 5 sessions in a month', value: 5 },
		{ label: '5 - 10 sessions in a month', value: 10 },
		{ label: '10+ sessions in a month', value: 11 },
		{ label: 'Not sure', value: -1 },
	];

	const showModal = () => {
		setOpen(true);
	};
	const hideModal = () => {
		setOpen(false);
	};

	// if (user?.subscription?.currentPlan?.plan) {
	// 	return <Navigate to="/coach/manage-plans" />;
	// }

	let alreadyActiveInSubscription =
		user?.subscription?.currentPlans?.filter(
			(x: any) => x?.plan?.type !== PLAN_TYPES.BUNDLE_PACKAGE
		)?.length > 0;

	return (
		<>
			<Box width="100%" height="100%" display={{ md: 'flex', xs: 'block' }} bg="#F9FAFB">
				{/* Subscription Plan Page start */}
				{page === 'selectTenure' && (
					<>
						<Box
							height="100%"
							width={{ md: '50%', xs: '100%' }}
							display="flex"
							justifyContent="center"
							bg="#ffffff"
							p={{ xs: '10px', sm: '90px' }}
						>
							<Box width={{ xs: '100%', sm: '440px' }}>
								<Flex
									as="button"
									alignItems="center"
									cursor="pointer"
									onClick={(e) => {
										//setPage(searchParams?.previousPage);
										//navigate(-1);
										navigate('/coach/profile/plans-and-payments');
									}}
								>
									<Icon name="headedArrow" height="1.4rem" width="1.4rem" />
									<Text
										fontFamily="semibold"
										fontSize="1.6rem"
										color="secondary.50"
										ml=".9rem"
									>
										<Text fontSize="14px">Back</Text>
									</Text>
								</Flex>

								<Link to="/coach/profile/plans-and-payments">
									<Flex justifyContent={'start'} mt="0.7rem" mb="4.5rem">
										<Icon name="logo" height="7rem" type={'text'} />
									</Flex>
								</Link>
								<Text
									fontSize="28px"
									lineHeight="31px"
									fontWeight="bold"
									fontFamily="Inter-Medium"
									mb="16px"
								>
									Select the right plan for you
								</Text>
								<Text mb="16px">
									Choose the session credit package that’s right for you.
									Subscription plans can be changed at any time as your coaching
									needs evolve.
								</Text>
								{/* {!planType && ( */}
								<Button
									variant="transparent"
									pl="0px !important"
									onClick={() => {
										setPlanType('options');
									}}
									//mb="16px"
									mb={{ xs: '2rem', sm: '16px' }}
									whiteSpace={'break-spaces'}
									height={{ xs: 'auto!important', sm: '41px' }}
								>
									Click here to see which option we’d suggest for you
								</Button>
								{/* )} */}
								<Box
									p="24px"
									borderRadius="5px"
									border={`1px solid ${
										planType == 'bundle' ? '#4BB7BA' : '#E5E7EB'
									}`}
									boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
									cursor="pointer"
									onClick={() => {
										setPlanType('bundle');
										if (planType !== 'bundle') setSelectedPlanId(undefined);
									}}
									mb="8px"
								>
									<Text
										fontSize="16px"
										lineHeight="23px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
										mb="8px"
									>
										PAY AS YOU GO
									</Text>
									<Text mb="8px">
										Not quite ready for a regular subscription? No worries -
										we’ve got you covered!
									</Text>
									<Text mb="8px">
										You can buy a bundle of session credits to use anytime over
										the next 6 months. Select from:
									</Text>
									<ul style={{ marginLeft: '24px', marginBottom: '8px' }}>
										{plans?.map((opt: any, key: number) => {
											return opt?.type === PLAN_TYPES.BUNDLE_PACKAGE ? (
												<li
													style={{ listStyleType: 'disc ' }}
													key={`key-bundle-${key}`}
												>
													{opt?.name} for{' '}
													{PriceFormat(opt?.currency, opt?.price)}
												</li>
											) : null;
										})}

										{/* <li style={{ listStyleType: 'disc ' }}>
											12 Session credits for £50
										</li> */}
									</ul>
								</Box>
								<Box
									p="24px"
									borderRadius="5px"
									//border="1px solid #E5E7EB"
									boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
									cursor="pointer"
									border={`1px solid ${
										planType == 'subscription' ? '#4BB7BA' : '#E5E7EB'
									}`}
									onClick={() => {
										setPlanType('subscription');
										if (planType !== 'subscription')
											setSelectedPlanId(undefined);
									}}
									mb="8px"
								>
									<Text
										fontSize="16px"
										lineHeight="23px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
										mb="8px"
									>
										SUBSCRIPTION
									</Text>
									<Text mb="8px">
										As you take on more coachees, you may find that a
										subscription plan offers even better value.
									</Text>
									<Text mb="8px">
										We offer monthly and annual plans to suit all needs:
									</Text>
									<ul style={{ marginLeft: '24px', marginBottom: '8px' }}>
										{plans?.map((opt: any, key: number) => {
											return opt?.type === PLAN_TYPES.SUBSCRIPTION_MONTHLY ? (
												<li
													style={{ listStyleType: 'disc ' }}
													key={`key-bundle-${key}`}
												>
													{opt?.name} from{' '}
													{PLAN_TYPES.SUBSCRIPTION_MONTHLY ===
													parseInt(subscriptionTenureType)
														? PriceFormat(opt?.currency, opt?.price)
														: PriceFormat(
																opt?.currency,
																findDiscountPrice(
																	opt?.orginalPriceDiscount,
																	opt?.price
																)
														  )}
													/month*
													{}
													{opt?.name?.includes('Unlimited') ? '^' : ''}
												</li>
											) : null;
										})}

										{/* <li style={{ listStyleType: 'disc ' }}>
											6 session credits from £25/month*
										</li>
										<li style={{ listStyleType: 'disc ' }}>
											12 session credits from £40/month*
										</li>
										<li style={{ listStyleType: 'disc ' }}>
											Unlimited session credits from £50/month*^
										</li> */}
									</ul>
									<Text>
										* when paid annually / includes 15% discount on monthly
										plan.
									</Text>
									<Text>
										^ with unlimited credits you can also create session details
										for all of your previous sessions and add these to the
										platform. Click{' '}
										<Box
											as="span"
											onClick={(e: any) => {
												e.stopPropagation();

												setPage('selectTenure');
												setPlanType('options');
											}}
											color={'secondary.50'}
										>
											here
										</Box>{' '}
										to see how this works.
									</Text>
								</Box>
							</Box>
						</Box>
						<Box
							id="plan"
							height="100%"
							width={{ md: '50%', xs: '100%' }}
							p={{ xs: '10px', sm: '90px' }}
						>
							{!planType && (
								<>
									{/* <Flex mb="48px">
										<Text
											fontSize="38px"
											lineHeight="41px"
											fontWeight="bold"
											fontFamily="Inter-Medium"
										>
											How does it work and what’s included?
										</Text>
										<Image
											width="224px"
											src={Subscription1}
											alt="Subscription picture"
										/>
									</Flex> */}

									<Box mb="48px" display={{ xs: 'block', sm: 'flex' }}>
										<Text
											fontSize="38px"
											lineHeight="41px"
											fontWeight="bold"
											fontFamily="Inter-Medium"
										>
											How does it work and what’s included?
										</Text>
										<Flex
											justifyContent={'center'}
											mt={{ xs: '2rem', sm: 'unset' }}
										>
											<Image
												width="224px"
												src={Subscription1}
												alt="Subscription picture"
											/>
										</Flex>
									</Box>

									<Text
										fontSize="22px"
										lineHeight="24px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
										mb="16px"
									>
										My Coaching Place uses a session credit system.
									</Text>
									<Box
										p="24px 48px 24px 24px"
										borderRadius="5px"
										border="1px solid #E5E7EB"
										boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
										bg="#ffffff"
										mb="16px"
									>
										<Flex mb="16px" alignItems={'center'}>
											<Box mr="24px">
												<Image src={Subscription3} alt="Form picture" />
											</Box>
											<Text width="80%">
												<Text as="span" color="#4BB7BA">
													1 Session Credit
												</Text>{' '}
												enables users to onboard a new client and have 1
												session with them, held virtually via the My
												Coaching Place platform.
											</Text>
										</Flex>
										<Flex alignItems={'center'}>
											<Box mr="24px">
												<Image src={Subscription2} alt="Desktop picture" />
											</Box>
											<Text width="80%">
												Each subsequent session with the same client
												requires{' '}
												<Text as="span" color="#4BB7BA">
													1 Session Credit
												</Text>
											</Text>
										</Flex>
									</Box>
									<Text mb="16px">
										To get you up and running we’ve gifted you{' '}
										{subscriptionCredits?.creditReport?.freeCredits || 0}{' '}
										session credits on us! That’s{' '}
										{subscriptionCredits?.creditReport?.freeCredits || 0}{' '}
										sessions at no cost to you so you can try us out and see if
										My Coaching Place works for you.
									</Text>
									<Text mb="16px">
										Once you've got to grips with the platform and are feeling
										the benefits, you can buy session credits in bundles or, if
										you're having more regular client sessions, you can
										subscribe to a monthly or annual plan that matches your
										needs.
									</Text>
									<Text
										fontSize="22px"
										lineHeight="24px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
										mb="16px"
									>
										Our features include
									</Text>
									<List
										grid={{
											gutter: 16,
											xs: 1,
											sm: 2,
											md: 2,
											lg: 2,
											xl: 2,
											xxl: 2,
										}}
										dataSource={data}
										renderItem={(item) => (
											<List.Item>
												<Flex alignItems="center">
													<CheckCircleFilled
														style={{ color: '#4BB7BA' }}
													/>
													<Text ml="16px">{item.title}</Text>
												</Flex>
											</List.Item>
										)}
									/>
								</>
							)}

							{/* Right Side section start */}
							{planType === 'options' && (
								<Box>
									<Text
										fontSize="28px"
										lineHeight="31px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
										mb="16px"
									>
										Suggested plans most suited to your coaching needs
									</Text>
									<Text mb="24px">
										How many sessions are you likely to have in an average
										month?
									</Text>
									<Radio.Group
										name="tenure"
										defaultValue={1}
										style={{ width: '100%' }}
										value={tenure}
										onChange={(e) => {
											setTenure(e.target.value);
											if (e.target.value === -1 || e.target.value === 2) {
												setPlanType('bundle');
											} else {
												setPlanType('subscription');
											}
										}}
									>
										{recommendationOptions?.map((opt: any) => (
											<Box key={opt.value} bg="#ffffff" p="24px" mb="8px">
												<Radio value={opt.value}>{opt.label}</Radio>
											</Box>
										))}
									</Radio.Group>
								</Box>
							)}
							{planType == 'bundle' && (
								<Box>
									<Text
										fontSize="28px"
										lineHeight="31px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
									>
										Pay as you Go Bundles
									</Text>
									{(tenure === -1 || tenure === 5) && (
										<Box mb="1rem" mt="1rem">
											<Text
												as="label"
												bg="#4BB7BA"
												p="4px 16px"
												borderRadius="5px"
												color="#fff"
												fontFamily="Inter-Medium"
												fontSize="14px"
											>
												Suggested for you
											</Text>
										</Box>
									)}
									<Text mt="16px">
										Select a bundle of credits as a one off purchase.
									</Text>

									<Text fontWeight="bold" mt="1rem" mb="24px">
										Session credits are added to your account and are available
										immediately post purchase. These credits are valid for use
										for a period of 6 months from date of purchase.
									</Text>
									<Radio.Group
										name="bundlePlan"
										defaultValue={1}
										style={{ width: '100%' }}
										value={selectedPlanId}
										onChange={(e) => {
											setSelectedPlanId(e.target.value);
										}}
									>
										{plans?.map((opt: any, key: number) => {
											return opt?.type === PLAN_TYPES.BUNDLE_PACKAGE ? (
												<Box key={opt?.key} bg="#ffffff" p="24px" mb="8px">
													<Radio
														value={opt?._id}
														className="align-center"
													>
														<Text fontWeight="bold" mb="8px">
															{opt?.name}
														</Text>
														{/* <Text mb="8px">{opt?.description}</Text> */}
														<Text>
															Price{' '}
															<Text
																as="span"
																fontWeight="bold"
																color="#059669"
																mb="8px"
															>
																{PriceFormat(
																	opt?.currency,
																	opt?.price
																)}
															</Text>
														</Text>
													</Radio>
												</Box>
											) : null;
										})}
									</Radio.Group>
								</Box>
							)}
							{planType == 'subscription' && (
								<Box>
									<Text
										fontSize="28px"
										lineHeight="31px"
										fontWeight="bold"
										fontFamily="Inter-Medium"
									>
										Flexible subscription plans
									</Text>
									{(tenure === 5 || tenure === 10 || tenure === 11) && (
										<Box mb="1rem" mt="1rem">
											<Text
												as="label"
												bg="#4BB7BA"
												p="4px 16px"
												borderRadius="5px"
												color="#fff"
												fontFamily="Inter-Medium"
												fontSize="14px"
											>
												Suggested for you
											</Text>
										</Box>
									)}
									<Text mt="16px">
										Select a subscription plan this is use as text with how this
										bundles work
									</Text>
									<Text fontWeight="bold" mb="24px">
										What to know how credits work?
									</Text>

									<Tabs
										//defaultActiveKey={subscriptionTenureType}
										activeKey={subscriptionTenureType}
										items={[
											{
												key: '1',
												label: 'Monthly',
												children: (
													<Radio.Group
														name="subscriptionPlan"
														defaultValue={1}
														style={{ width: '100%' }}
														value={selectedPlanId}
														onChange={(e) => {
															setSelectedPlanId(e.target.value);
															setSubscriptionTenureType('1');
														}}
													>
														{plans
															?.filter(
																(opt: any) =>
																	opt?.type ==
																	PLAN_TYPES.SUBSCRIPTION_MONTHLY
															)
															?.map((opt: any) => (
																<Box
																	key={opt?._id}
																	bg="#ffffff"
																	p="24px"
																	mb="8px"
																>
																	<Radio
																		value={opt?._id}
																		className="align-center"
																		disabled={
																			alreadyActiveInSubscription
																		}
																	>
																		<Text
																			fontWeight="bold"
																			mb="8px"
																		>
																			{opt.name}
																		</Text>
																		<Text
																			fontSize="12px"
																			mb="8px"
																		>
																			{opt.description}
																		</Text>
																		<Text mb="8px">
																			Price
																			<Text
																				as="span"
																				fontWeight="bold"
																				color="#059669"
																				ml="4px"
																			>
																				{PriceFormat(
																					opt?.currency,
																					opt?.price
																				)}
																			</Text>
																			<Text as="span">
																				/ month
																			</Text>
																		</Text>
																	</Radio>
																</Box>
															))}
													</Radio.Group>
												),
											},
											{
												key: '2',
												label: 'Annual',
												children: (
													<Radio.Group
														name="subscriptionPlan"
														defaultValue={1}
														style={{ width: '100%' }}
														value={selectedPlanId}
														onChange={(e) => {
															setSelectedPlanId(e.target.value);
															setSubscriptionTenureType('2');
														}}
													>
														{plans
															?.filter(
																(opt: any) =>
																	opt.type ===
																	PLAN_TYPES.SUBSCRIPTION_ANNUALLY
															)
															?.map((opt: any) => (
																<Box
																	key={opt?._id}
																	bg="#ffffff"
																	p="24px"
																	mb="8px"
																>
																	<Radio
																		value={opt._id}
																		className="align-center"
																		disabled={
																			alreadyActiveInSubscription
																		}
																	>
																		<Text
																			fontWeight="bold"
																			mb="8px"
																		>
																			{opt?.name}
																		</Text>
																		<Text
																			fontSize="12px"
																			mb="8px"
																		>
																			{opt?.description}
																		</Text>
																		<Text>
																			Price
																			<Text
																				as="span"
																				ml="4px"
																				mr="4px"
																			>
																				<s>
																					{PriceFormat(
																						opt?.currency,
																						findOriginalPrice(
																							opt?.orginalPriceDiscount,
																							opt?.price
																						)
																					)}
																				</s>
																			</Text>
																			<Text
																				as="span"
																				fontWeight="bold"
																				color="#059669"
																				mb="8px"
																				ml="4px"
																				mr="4px"
																			>
																				{PriceFormat(
																					opt?.currency,
																					opt?.price
																				)}
																			</Text>
																			<Text
																				as="span"
																				fontSize="12px"
																				color="#9CA3AF"
																			>{`( £${(
																				opt?.price / 12
																			).toFixed(
																				2
																			)} / monthly equivalent ) ${
																				opt?.orginalPriceDiscount
																			}% discount from monthly plan.`}</Text>
																		</Text>
																	</Radio>
																</Box>
															))}
													</Radio.Group>
												),
											},
										]}
										onChange={(val: any) => {
											setSubscriptionTenureType(val);
										}}
									/>

									{subscriptionTenureType === '1' ? (
										<Box mt="3rem">
											<Text mb="1rem">
												Session credits are added to your balance on the
												same date each month upon successful payment.
											</Text>
											<Text mb="1rem">
												Session credits are valid for 2 months from the date
												they are issued.
											</Text>
											<Text mb="1rem">
												Unlimited session credit plans means no session
												credits are required to use the platform features.
												Unlimited clients and sessions can be onboarded and
												booked.
											</Text>
											<Text mb="1rem">
												Plans can be changed, upgraded or cancelled at
												anytime.
											</Text>
										</Box>
									) : (
										<Box mt="3rem">
											<Text mb="1rem">
												Session credits are added to your balance upon
												successful payment.
											</Text>
											<Text mb="1rem">
												Session credits are valid for 15 months from the
												date they are issued.
											</Text>
											<Text mb="1rem">
												Unlimited session credit plans means no session
												credits are required to use the platform features.
												Unlimited clients and sessions can be onboarded and
												booked.
											</Text>
											<Text mb="1rem">
												Annual plans renew on the same date each year unless
												cancelled.
											</Text>
											<Text mb="1rem">
												Plans can be changed, upgraded or cancelled at
												anytime.
											</Text>
										</Box>
									)}
								</Box>
							)}
							{/* Right Side section start */}

							{((planType == 'bundle' && selectedPlanId) ||
								(planType == 'subscription' && selectedPlanId)) && (
								<Button
									width="100%"
									mt="32px"
									onClick={() => {
										if (
											planType === 'subscription' &&
											subscriptionTenureType === '1'
										) {
											setOpenSubscription(true);
										} else
											navigate(
												`/coach/subscriptions?page=plan-summary&selectedplan=${selectedPlanId}&previousPage=${page}`
											);
									}}
								>
									Continue
								</Button>
							)}
						</Box>
					</>
				)}
				{/* Subscription Plan Page end */}

				{/* Subscription Plan Summary Page start */}
				{page === 'plan-summary' && (
					<>
						<Box
							height="100%"
							width={{ md: '50%', xs: '100%' }}
							display="flex"
							justifyContent="center"
							bg="#ffffff"
							p={{ xs: '10px', sm: '90px' }}
						>
							<Box width="440px">
								{/* <Link to="/coach/profile/plans-and-payments"> */}
								<Flex
									as="button"
									alignItems="center"
									cursor="pointer"
									onClick={(e) => {
										setCouponApplied('');
										setCouponInput('');
										setPage(searchParams?.previousPage);
										if (searchParams?.page === 'plan-summary') {
											navigate('/coach/subscriptions');
										} else {
											navigate(-1);
										}
									}}
								>
									<Icon name="headedArrow" height="1.4rem" />
									<Text
										fontFamily="semibold"
										fontSize="1.6rem"
										color="secondary.50"
										ml=".9rem"
									>
										<Text fontSize="14px">Back</Text>
									</Text>
								</Flex>
								{/* </Link> */}
								<Link to="/coach/profile/plans-and-payments">
									<Flex justifyContent={'start'} mt="0.7rem" mb="4.5rem">
										<Icon name="logo" height="7rem" type={'text'} />
									</Flex>
								</Link>
								<Text
									fontSize="28px"
									lineHeight="31px"
									fontWeight="bold"
									fontFamily="Inter-Medium"
									mb="16px"
								>
									{planType == 'subscription' ? 'Subscription' : 'Pricing'} plan
									summary
								</Text>
								{/* <Text mb="16px">
									This is an explanation on how bundles work and how you can
									update it afterwords.
								</Text> */}
								<Text mb="8px" fontWeight="bold">{`Your ${
									planType == 'bundle' ? 'bundle' : 'subscription'
								}`}</Text>
								<Box
									p="24px"
									borderRadius="5px"
									border="1px solid #E5E7EB"
									boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
									cursor="pointer"
									onClick={() => {
										setPlanType('subscription');
									}}
									mb="8px"
								>
									<Flex alignItems="center" justifyContent="space-between">
										<Box>
											<Text fontWeight="bold" mb="8px">
												{singlePlanData?.name}
											</Text>
											{!couponApplied ? (
												<Text>
													<Text
														as="span"
														fontWeight="bold"
														color="#059669"
														mb="8px"
													>
														£{singlePlanData?.price?.toFixed(2)}{' '}
														{singlePlanData?.type ===
														PLAN_TYPES.SUBSCRIPTION_MONTHLY
															? 'per month'
															: singlePlanData?.type ===
															  PLAN_TYPES.SUBSCRIPTION_ANNUALLY
															? 'per year'
															: ''}
													</Text>
												</Text>
											) : (
												<>
													<Text>
														Original Price{' '}
														<Text
															as="span"
															mb="8px"
															textDecoration="line-through"
														>
															£{singlePlanData?.price?.toFixed(2)}
														</Text>
													</Text>
													<Text>
														Discounted Price{' '}
														<Text
															as="span"
															fontWeight="bold"
															color="#059669"
															mb="8px"
														>
															£{(couponApplied?.price).toFixed(2)}
														</Text>
													</Text>
												</>
											)}
										</Box>
										<Icon
											name="edit"
											type="img"
											width="2.2rem"
											fill="#6B7280"
											onClick={() => {
												setCouponApplied('');
												setCouponInput('');
												navigate(
													`/coach/subscriptions?page=selectTenure&selectedplan=${searchParams?.selectedplan}`
												);
											}}
										/>
									</Flex>
								</Box>
								<Text mb="16px">
									Do you have a Discount code? Enter the code below
								</Text>
								<Input
									placeholder="Input Discount Code"
									onChange={(e) => {
										setCouponInput(e?.target?.value);
									}}
									fontFamily={'Inter-Regular'}
								/>
								{couponInput !== '' && (
									<Flex justifyContent="end">
										<Button
											variant="transparent"
											className="sm"
											pr="0px !important"
											bg="#FFF"
											disabled={!couponInput}
											onClick={() => {
												applyCoupon(
													{
														couponCode: couponInput,
														planId: selectedPlanId,
														userId: user?._id,
													},
													(data) => {
														setCouponApplied(data);
													}
												);
											}}
										>
											Apply Coupon
										</Button>
									</Flex>
								)}
								{paymentMethods?.length > 0 && (
									<>
										<Box mt="32px" mb="32px" borderBottom="1px solid #E5E7EB" />
										<Text mb="8px" fontWeight="bold">
											Billing Information
										</Text>

										<Box>
											<Radio.Group
												name="paymentMethodId"
												defaultValue={1}
												style={{ width: '100%' }}
												value={selectedPaymentMethodId}
												onChange={(e) => {
													setSelectedPaymentMethodId(e?.target?.value);
												}}
											>
												{paymentMethods?.map((opt: any) => (
													<Box
														key={opt.value}
														bg="#ffffff"
														p="24px"
														mb="8px"
														borderRadius="5px"
														border="1px solid #E5E7EB"
														boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
														cursor="pointer"
													>
														<Flex
															alignItems="center"
															justifyContent="space-between"
														>
															<Flex alignItems="center">
																<Image
																	width="48px"
																	height="16px"
																	//src={visa}
																	src={require(`../../assets/images/payment/${opt?.card?.brand}.png`)}
																	alt="Visa"
																/>
																<Text
																	as="span"
																	fontSize="14px"
																	fontWeight="bold"
																	ml="8px"
																>{` ending in **** ${opt?.card?.last4}`}</Text>
															</Flex>
															<Radio value={opt?.id}>
																{opt.name}
															</Radio>
														</Flex>
													</Box>
												))}
											</Radio.Group>
										</Box>
										<Flex justifyContent="end">
											<Button
												variant="transparent"
												className="sm"
												pr="0px !important"
												onClick={() => {
													navigate(
														`/coach/add-payment-method?page=plan-summary&selectedplan=${selectedPlanId}`
													);
												}}
											>
												Add New Payment method
											</Button>
										</Flex>
									</>
								)}
								<Button
									width="100%"
									mt="32px"
									onClick={() => {
										if (
											couponApplied !== undefined &&
											couponApplied !== null &&
											couponApplied !== '' &&
											couponApplied?.price === 0
										) {
											let newData: any = {
												userId: user?._id,
												planId: selectedPlanId,
												stripeCustomerId: user?.stripeCustomerId,
											};
											if (couponApplied)
												newData.couponId = couponApplied.couponId;
											setLoading(true);
											addPayment(newData, (data) => {
												if (data) {
													setLoading(false);
													setShowSuccess(true);
													getProfile();
													setTimeout(() => {
														navigate(
															'/coach/profile/plans-and-payments'
														);
													}, 1000);
													hideModal();
												} else {
													hideModal();
													setLoading(false);
												}
											});
										} else if (
											paymentMethods?.length > 0 &&
											selectedPaymentMethodId
										)
											showModal();
										else if (paymentMethods?.length === 0) {
											navigate(
												`/coach/add-payment-method?selectedPlanId=${selectedPlanId}${
													couponApplied?.couponId
														? `&couponId=${couponApplied?.couponId}`
														: ''
												}&previousPage=${page}`
											);
										} else message.error('Select payment method');
									}}
									disabled={
										(alreadyActiveInSubscription &&
											singlePlanData?.type != PLAN_TYPES.BUNDLE_PACKAGE) ||
										loading
									}
									mb="2rem"
								>
									Continue
								</Button>
							</Box>
						</Box>
						{planType === 'subscription' && (
							<Box
								id="plan1"
								height="100%"
								width={{ md: '50%', xs: '100%' }}
								p={{ xs: '10px', sm: '90px' }}
							>
								<Flex
									mb="31px"
									justifyContent={'space-between'}
									alignItems={'center'}
								>
									<Box>
										<Text
											fontFamily="Archivo-Bold"
											lineHeight="41px"
											fontSize="22.62px"
											color="#6B7280"
										>
											Recurring Payment
										</Text>
										<Text
											lineHeight="41px"
											fontFamily="Archivo-Bold"
											fontSize="37.9px"
											color="#0E305C"
										>
											{PLAN_TYPES.SUBSCRIPTION_MONTHLY ===
											parseInt(subscriptionTenureType)
												? 'Monthly'
												: 'Yearly'}{' '}
											Plan
										</Text>
									</Box>
									<Image
										width="246px"
										src={
											PLAN_TYPES.SUBSCRIPTION_MONTHLY ===
											parseInt(subscriptionTenureType)
												? SubscriptionMonthlyHeader
												: SubscriptionYearlyHeader
										}
										alt="Subscription header"
									/>
								</Flex>
								<Flex mb="31px" alignItems={'center'}>
									<Box width="130px" height="142px">
										<Image
											width="130px"
											height="auto"
											src={SubscriptionStep1}
											alt="Subscription step 1"
										/>
									</Box>

									<Text fontSize="16px" ml="3rem">
										{PLAN_TYPES.SUBSCRIPTION_MONTHLY ===
										parseInt(subscriptionTenureType)
											? `If you select a monthly plan, we'll take the payment on the same
									date each month. You'll then receive xx session credits on the
									same day that payment is taken successfully.`
											: `If you select a yearly plan, we'll take the payment on the same date each year. You'll then receive xx session credits on the same day that payment is taken successfully.`}
									</Text>
								</Flex>

								<Flex mb="31px" alignItems={'center'}>
									<Box width="130px" height="142px">
										<Image
											width="130px"
											height="auto"
											src={SubscriptionStep2}
											alt="Subscription step 2"
										/>
									</Box>

									<Text fontSize="16px" ml="3rem">
										These session credits are valid for{' '}
										{PLAN_TYPES.SUBSCRIPTION_MONTHLY ===
										parseInt(subscriptionTenureType)
											? '2'
											: '15'}{' '}
										months from the issue date. They can be used to book future
										sessions due to take place beyond the{' '}
										{PLAN_TYPES.SUBSCRIPTION_MONTHLY ===
										parseInt(subscriptionTenureType)
											? '2'
											: '15'}{' '}
										months validity period. <br />
										<br />
										You can cancel your subscription at any time.
									</Text>
								</Flex>
							</Box>
						)}
					</>
				)}
				{/* Subscription Plan Summary Page start */}
			</Box>

			<Modal onCancel={hideModal} centered open={open} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Confirm Payment!
				</Text>
				<Text mb="8px">Thanks for choosing our platform</Text>
				<Flex alignItems="center" mt="16px">
					<Button
						onClick={() => {
							if (selectedPaymentMethodId) {
								setLoading(true);
								let newData: any = {
									userId: user?._id,
									//couponId: '64998a5a1c687bc454915be1',
									planId: selectedPlanId,
									stripeCustomerId: user?.stripeCustomerId,
									paymentMethodId: selectedPaymentMethodId,
								};
								if (couponApplied) newData.couponId = couponApplied.couponId;
								addPayment(newData, (data) => {
									if (data) {
										setLoading(false);
										setShowSuccess(true);
										getProfile();
										setTimeout(() => {
											navigate('/coach/profile/plans-and-payments');
										}, 1000);
										hideModal();
									} else {
										hideModal();
										setLoading(false);
									}
								});
							}
						}}
						disabled={loading}
						className="sm"
						mr="5px"
					>
						Continue to payment
					</Button>
				</Flex>
			</Modal>

			{/* Subscription Monthly Plan Confirmation popup - Start */}
			<Modal
				onCancel={() => {
					setOpenSubscription(false);
				}}
				centered
				open={openSubscription}
				footer={false}
			>
				{/* <Text as="h2" fontWeight="semibold">
					Payment confirm!
				</Text> */}
				<Text mt="2rem" mb="8px">
					You will save 15% when you choose the annual plan. Would you like to go with
					Annual plan?
				</Text>
				<Flex alignItems="center" mt="16px">
					<Button
						onClick={() => {
							setOpenSubscription(false);
							setSelectedPlanId(null);
							setPlanType('subscription');
							setSubscriptionTenureType('2');
						}}
						disabled={loading}
						className="sm"
						mr="1rem"
					>
						Go to Annual Plan
					</Button>

					<Button
						onClick={() => {
							setOpenSubscription(false);
							navigate(
								`/coach/subscriptions?page=plan-summary&selectedplan=${selectedPlanId}&previousPage=${page}`
							);
						}}
						disabled={loading}
						className="sm"
						mr="5px"
					>
						Continue with Monthly plan
					</Button>
				</Flex>
			</Modal>
			{/* Subscription Monthly Plan Confirmation popup - End */}

			<PaymentSuccess visible={showSuccess} onClose={() => setShowSuccess(false)} />
		</>
	);
};

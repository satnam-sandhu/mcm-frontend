import { FC, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Tooltip } from 'antd';

import { Box, Button, Flex, Grid, Icon, Image, Text } from 'atoms';
import { BodyContainer, PageHeader } from 'molecules';
import { CreditBalanceTable } from './CreditBalanceTable';
import { MyPlanCard } from './MyPlanCard';

import useAuth from 'pages/Auth/context/Authentication';

export interface UsersProps {}

export const PlansPayments: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();
	const [userCredits, setUserCredits] = useState<any>();

	const {
		state: { user, paymentMethods, subscriptionCredits },
		actions: {
			getCreditsOfUser,
			getPaymentMethods,
			getSubscriptionCredits,
			applyExtraCoupon,
			getProfile,
		},
	} = useAuth();

	useEffect(() => {
		getProfile(async (data) => {
			//setProfileInfo(data);
		});
	}, []);

	useEffect(() => {
		getCreditsOfUser((userCreditsResponse: any) => {
			setUserCredits(userCreditsResponse);
		});
	}, []);

	useEffect(() => {
		getPaymentMethods(user?.stripeCustomerId);
		getSubscriptionCredits(user?._id);
	}, []);

	let findDefaultCard = paymentMethods?.find((x: any) => x?.default);

	const TooltipData = ({ position, width, maxWidth }: any) => {
		return (
			<Tooltip
				placement={position}
				overlayStyle={{ maxWidth: maxWidth || '380px' }}
				title={
					<Box p="2rem" minWidth={width || '300px'}>
						<Box mb="1rem">
							<Icon name="info" width="1.6rem" cursor="pointer" fill="#FFF" />
						</Box>
						<Text fontSize={'1.6rem'} fontFamily={'semibold'} mb="1rem">
							How session credits work
						</Text>
						<Grid
							border="1px solid #D1D5DB"
							p="2rem"
							gridTemplateColumns={{ xs: '60% 40%', sm: ' 1fr 1fr' }}
						>
							<Box>
								<Text fontFamily={'semibold'}>Feature</Text>
								<Text my="1.6rem">Onboarding a client +1 session *</Text>
								<Text>Scheduling a session *</Text>
							</Box>

							<Box>
								<Text fontFamily={'semibold'}>Session Credits Needed</Text>
								<Text my="1.6rem">1 session credit</Text>
								<Text>1 session credit</Text>
							</Box>
						</Grid>
						<Text fontSize={'p1'} my="1.5rem">
							Includes: Integrated video call, session booking, session summary and
							feedback, capturing reflections, on platform messaging, file sharing,
							sharing templates (inc coaching agreement), automated session log.
						</Text>
					</Box>
				}
			>
				{' '}
				<Icon name="info" width="1.6rem" cursor="pointer" fill="secondary.50" />
			</Tooltip>
		);
	};

	return (
		<>
			<PageHeader title="Plans & Payments" pl="10px" mb="2rem" />
			<BodyContainer bg="transparent">
				<Box
					display={{ xs: 'block', md: 'flex' }}
					width={{ xs: '100%', md: '90%', lg: '70%' }}
					mb="120px"
					p="2rem"
				>
					<Box width={{ xs: '100%', md: '90%', lg: '90%' }}>
						<Text mb="32px">
							Update your payment information or change your plan according to your
							needs.
						</Text>
						<Flex justifyContent={'space-between'} alignItems={'center'} mb="32px">
							<Text fontSize="22px" lineHeight="24px" fontWeight="bold">
								Credit Balance
							</Text>
							<Box display={{ xs: 'block', md: 'none' }}>
								<TooltipData />
							</Box>
						</Flex>

						<CreditBalanceTable userCredits={userCredits} />

						<Box
							display={{ xs: 'block', md: 'flex' }}
							alignItems="center"
							justifyContent="space-between"
							mt="2rem"
							mb="32px"
						>
							<Box>
								<Text fontSize="22px" lineHeight="24px" fontWeight="bold">
									My Current Plan
								</Text>
								<Link to="/coach/profile/payments-history?previousPage=/coach/profile/plans-and-payments&previousText=Plans and Payments">
									<Button variant="transparent" pl="0px !important">
										Session Credit History
									</Button>
								</Link>
							</Box>
							<Button
								onClick={() => {
									navigate('/coach/subscriptions');
								}}
								width={{ xs: '100%', md: 'unset' }}
							>
								Explore plans
							</Button>
						</Box>

						{subscriptionCredits?.subscription?.currentPlans?.length > 0 && (
							<>
								{subscriptionCredits?.subscription?.currentPlans?.map(
									(x: any, key: number) => (
										<MyPlanCard
											key={`${key}${x?._id}`}
											defaultValue={x}
											applyExtraCoupon={(values: any) => {
												applyExtraCoupon(
													{
														...values,
														user: user?._id,
														planId: x?.plan?._id,
													},
													() => {
														getSubscriptionCredits(user?._id);
													}
												);
											}}
										/>
									)
								)}
							</>
						)}

						{subscriptionCredits?.subscription?.currentPlans?.length === 0 && (
							<Flex
								alignItems="center"
								justifyContent="center"
								flexDirection={'column'}
								minHeight="170px"
								border="1px dashed #9CA3AF"
								mb="2rem"
							>
								<>
									<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
										No payment plan yet.
									</Text>
									<Link to="/coach/subscriptions">
										<Button variant="secondary">Purchase plan</Button>
									</Link>
								</>
							</Flex>
						)}

						<Flex
							alignItems="center"
							justifyContent="space-between"
							mt="2rem"
							mb="32px"
						>
							<Flex
								fontSize="22px"
								lineHeight="24px"
								fontWeight="bold"
								alignItems={'center'}
							>
								Payment Method{' '}
								{paymentMethods?.length === 0 && (
									<Text as="span" ml={'1rem'}>
										<Tooltip title={'Create new card'}>
											<Icon name="info" width="1.6rem" />
										</Tooltip>
									</Text>
								)}
							</Flex>
							{paymentMethods?.length > 0 && (
								<Link to="/coach/add-payment-method">
									<Button variant="secondary">Change</Button>
								</Link>
							)}
						</Flex>
						{findDefaultCard ? (
							<Box
								p="24px"
								borderRadius="5px"
								border="1px solid #E5E7EB"
								boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
								cursor="pointer"
								bg="#FFF"
							>
								<Flex alignItems="center" justifyContent="space-between">
									{paymentMethods?.map((x: any, key: number) =>
										x?.default ? (
											<Flex alignItems="center" key={`method-${key}`}>
												<Image
													width="48px"
													height="16px"
													src={require(`../../assets/images/payment/${x?.card?.brand}.png`)}
													alt={x?.card?.brand}
												/>
												<Box>
													<Text
														fontSize="14px"
														fontWeight="bold"
														ml="8px"
														mb="8px"
													>{` ending in **** ${x?.card?.last4}`}</Text>
													<Text
														fontSize="12px"
														ml="8px"
													>{` Expires ${x?.card?.exp_month}/${x?.card?.exp_year}`}</Text>
												</Box>
											</Flex>
										) : null
									)}
								</Flex>
							</Box>
						) : (
							<Box>
								<Link to="/coach/add-payment-method">
									<Button variant="secondary">Add Card</Button>
								</Link>
							</Box>
						)}
					</Box>

					<Box display={{ xs: 'none', md: 'block' }} width={'20px'}>
						<TooltipData position="rightBottom" width="400px" maxWidth="480px" />
					</Box>
				</Box>
			</BodyContainer>
		</>
	);
};

import { FC, useEffect, useState } from 'react';
import { Box, Button, Flex, Text, Icon } from 'atoms';
import { useNavigate } from 'react-router-dom';
import { Radio, Tabs, Modal } from 'antd';

import { PriceFormat } from 'helpers/common';

import { useLocationQuery } from 'hooks/useLocationQuery';
import { PLAN_TYPES, PURCHASE_TYPES } from 'typings/enums/users';
import { PaymentSuccess } from './PaymentSuccess';
import { NoCardsErrorMessage } from './NoCardsErrorMessage';

import useAuth from 'pages/Auth/context/Authentication';

export interface UsersProps {}

export const ManagePlan: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();

	const searchParams: any = useLocationQuery();

	const [tenure, setTenure] = useState<number>(0);

	const [planType, setPlanType] = useState<string>('');

	const [page, setPage] = useState<string>('selectTenure');

	const [subscriptionTenureType, setSubscriptionTenureType] = useState<string>('1');

	const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<any>();

	const [selectedPlanId, setSelectedPlanId] = useState<any>(null);

	const [alreadySelectedPlanData, setAlreadySelectedPlanData] = useState<any>();

	const [currentSelectedPlanData, setCurrentSelectedPlanData] = useState<any>();

	const [isUpgrade, setCheckUpgrade] = useState<boolean>(true);

	const [open, setOpen] = useState<boolean>(false);

	const [loading, setLoading] = useState<boolean>(false);

	const [showSuccess, setShowSuccess] = useState<boolean>(false);

	const [showErrorMessage, setShowErrorMessage] = useState<boolean>(false);

	const [askUnsubscribe, setAskUnsubscribe] = useState<boolean>(false);

	const {
		state: { user, plans, paymentMethods },
		actions: {
			fetchPlans,
			getPlan,
			getPaymentMethods,
			getProfile,
			unSubscribePlan,
			upgradePlanPayment,
		},
	} = useAuth();

	useEffect(() => {
		fetchPlans();
		getPaymentMethods(user?.stripeCustomerId);
	}, []);

	useEffect(() => {
		getProfile();
	}, []);

	useEffect(() => {
		let id = user?.subscription?.currentPlans?.find(
			(x: any) => x?.plan?.active && x?.plan?.type !== PLAN_TYPES.BUNDLE_PACKAGE
		)?.plan?._id;

		if (id)
			getPlan(id, (data) => {
				setAlreadySelectedPlanData(data);
				setCurrentSelectedPlanData(data);
				if (data?.type === PLAN_TYPES.BUNDLE_PACKAGE) {
					setPlanType('bundle');
					setSelectedPlanId(data?._id);
				} else {
					setPlanType('subscription');
					setSelectedPlanId(data?._id);
					setSubscriptionTenureType(
						data?.type === PLAN_TYPES.SUBSCRIPTION_MONTHLY ? '1' : '2'
					);
				}
			});
	}, [user]);

	useEffect(() => {
		if (searchParams?.page) setPage(searchParams?.page);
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

	let currentActivePlan = user?.subscription?.currentPlans?.find(
		(x: any) => x?.plan?.active && x?.plan?.type !== PLAN_TYPES.BUNDLE_PACKAGE
	)?.plan?._id;

	let existingPlanId = user?.subscription?.currentPlans?.find(
		(x: any) => x?.plan?.active && x?.plan?.type !== PLAN_TYPES.BUNDLE_PACKAGE
	)?.plan?._id;

	const checkUpgradeOrDowngrade = (val: any) => {
		let currentObj = plans?.find((x: any) => x?._id === val);
		setCurrentSelectedPlanData(currentObj);

		setCheckUpgrade(alreadySelectedPlanData?.credits <= currentObj?.credits);
	};

	return (
		<>
			<Box width="100%" height="100%" display={{ md: 'flex', xs: 'block' }} bg="#F9FAFB">
				<>
					<Box
						height="100%"
						display="flex"
						justifyContent="center"
						bg="#ffffff"
						p="50px 50px"
					>
						<Box>
							<Flex justifyContent={'start'} mt="0.7rem" mb="4.5rem">
								<Icon name="logo" height="7rem" type={'text'} />
							</Flex>
							<Text
								fontSize="28px"
								lineHeight="31px"
								fontWeight="bold"
								fontFamily="Inter-Medium"
								mb="16px"
							>
								Manage your plan
							</Text>
							<Text mb="16px">
								To get started please select one of the pricing plans offered. You
								can change or upgrade at any time.
							</Text>
							<Box id="plan" height="100%" padding="50px 0">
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
												<Box
													key={opt.value}
													bg="#ffffff"
													p="24px 0"
													mb="8px"
												>
													<Radio value={opt.value}>{opt.label}</Radio>
												</Box>
											))}
										</Radio.Group>
									</Box>
								)}
								{planType == 'bundle' && (
									<Box>
										{tenure != 0 && (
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

										<Radio.Group
											name="bundlePlan"
											defaultValue={1}
											style={{ width: '100%' }}
											value={selectedPlanId}
											onChange={(e) => {
												setSelectedPlanId(e.target.value);
												checkUpgradeOrDowngrade(e.target.value);
											}}
										>
											{plans?.map((opt: any, key: number) => {
												return opt?.type === PLAN_TYPES.BUNDLE_PACKAGE ? (
													<Box
														key={opt?.key}
														bg="#ffffff"
														p="24px"
														mb="8px"
														border="1px solid #E5E7EB"
													>
														<Radio
															value={opt?._id}
															className="align-center"
														>
															<Text fontWeight="bold" mb="8px">
																{opt?.name}
															</Text>
															<Text mb="8px">{opt?.description}</Text>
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
										<Tabs
											defaultActiveKey={subscriptionTenureType}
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
																checkUpgradeOrDowngrade(
																	e.target.value
																);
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
																					£
																					{opt?.price?.toFixed(
																						2
																					)}
																				</Text>
																			</Text>

																			{currentActivePlan ===
																				opt?._id && (
																				<Text
																					color="#DC2626"
																					fontFamily={
																						'semibold'
																					}
																					onClick={(
																						e
																					) => {
																						e.preventDefault();
																						setAskUnsubscribe(
																							true
																						);
																					}}
																				>
																					Unsubscribe
																				</Text>
																			)}
																		</Radio>
																	</Box>
																))}
														</Radio.Group>
													),
												},
												{
													key: '2',
													label: 'Annually',
													children: (
														<Radio.Group
															name="subscriptionPlan"
															defaultValue={1}
															style={{ width: '100%' }}
															value={selectedPlanId}
															onChange={(e) => {
																setSelectedPlanId(e.target.value);
																checkUpgradeOrDowngrade(
																	e.target.value
																);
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
																					fontWeight="bold"
																					color="#059669"
																					mb="8px"
																					ml="4px"
																					mr="4px"
																				>
																					£
																					{opt?.price?.toFixed(
																						2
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
																				)} /month ) 15% off from monthly plan`}</Text>
																			</Text>
																			{currentActivePlan ===
																				opt?._id && (
																				<Text
																					color="#DC2626"
																					fontFamily={
																						'semibold'
																					}
																					onClick={(
																						e
																					) => {
																						e.preventDefault();
																						setAskUnsubscribe(
																							true
																						);
																					}}
																				>
																					Unsubscribe
																				</Text>
																			)}
																		</Radio>
																	</Box>
																))}
														</Radio.Group>
													),
												},
											]}
										/>
									</Box>
								)}

								<Button
									width="100%"
									mt="32px"
									onClick={() => {
										showModal();
									}}
									disabled={
										currentSelectedPlanData?._id ===
										alreadySelectedPlanData?._id
									}
								>
									{isUpgrade ? 'Upgrade' : 'Downgrade'} plan
								</Button>

								<Button
									width="100%"
									mt="32px"
									variant="secondary"
									onClick={() => {
										navigate(`/coach/profile/plans-and-payments`);
									}}
								>
									Cancel
								</Button>
							</Box>
						</Box>
					</Box>
				</>
			</Box>
			<Modal
				onCancel={() => {
					setAskUnsubscribe(false);
				}}
				centered
				open={askUnsubscribe}
				footer={false}
			>
				<Text as="h2" fontWeight="semibold">
					Unsubscribe
				</Text>
				<Text mb="8px">Are you sure you want to unsubscribe from this plan</Text>
				<Flex alignItems="center" mt="16px">
					<Button
						onClick={() => {
							unSubscribePlan(
								user?._id,
								{
									planId: selectedPlanId,
								},
								() => {
									getProfile();
									setTimeout(() => {
										navigate('/coach/profile/plans-and-payments');
									}, 1000);
									hideModal();
								}
							);
						}}
						className="sm"
						mr="5px"
					>
						Unsubscribe
					</Button>

					<Button
						onClick={() => {
							setAskUnsubscribe(false);
						}}
						className="sm"
						mr="5px"
						variant="secondary"
					>
						Cancel
					</Button>
				</Flex>
			</Modal>

			<Modal onCancel={hideModal} centered open={open} footer={false}>
				<Text as="h2" fontWeight="semibold">
					{isUpgrade ? 'Upgrade' : 'Downgrade'} plan
				</Text>
				<Text mb="8px">
					{isUpgrade
						? 'Do you want to upgrade now or on the next billing cycle?'
						: 'Downgrade plan should be apply on your next billing cycle only'}
				</Text>
				<Flex alignItems="center" mt="16px">
					{isUpgrade && (
						<Button
							onClick={() => {
								if (selectedPaymentMethodId) {
									setLoading(true);
									upgradePlanPayment(
										{
											userId: user?._id,
											currentPlanId: selectedPlanId,
											existingPlanId: existingPlanId,
											stripeCustomerId: user?.stripeCustomerId,
											paymentMethodId: selectedPaymentMethodId,
											purchase: PURCHASE_TYPES.NOW,
										},
										() => {
											setLoading(false);
											setShowSuccess(true);
											getProfile();
											setTimeout(() => {
												setShowSuccess(false);
												navigate('/coach/profile/plans-and-payments');
											}, 3500);
											hideModal();
										}
									);
								} else {
									setShowErrorMessage(true);
								}
							}}
							className="sm"
							mr="5px"
							disabled={loading}
						>
							Upgrade plan now
						</Button>
					)}

					<Button
						onClick={() => {
							if (selectedPaymentMethodId)
								upgradePlanPayment(
									{
										userId: user?._id,
										currentPlanId: selectedPlanId,
										existingPlanId: existingPlanId,
										stripeCustomerId: user?.stripeCustomerId,
										paymentMethodId: selectedPaymentMethodId,
										purchase: PURCHASE_TYPES.LATER,
									},
									() => {
										getProfile();
										setTimeout(() => {
											navigate('/coach/profile/plans-and-payments');
										}, 3000);
										hideModal();
									}
								);
							else {
								setShowErrorMessage(true);
							}
						}}
						className="sm"
						mr="5px"
						variant="secondary"
					>
						{isUpgrade ? 'Upgrade later' : 'Downgrade Plan'}
					</Button>
				</Flex>
			</Modal>
			<PaymentSuccess visible={showSuccess} onClose={() => setShowSuccess(false)} />
			<NoCardsErrorMessage
				visible={showErrorMessage}
				onClose={() => setShowErrorMessage(false)}
			/>
		</>
	);
};

import { Box, Button, Flex, Text } from 'atoms';
import { PriceFormat } from 'helpers/common';
import { BodyContainer } from 'molecules';
import moment from 'moment';
import useAuth from 'pages/Auth/context/Authentication';
import { FC, useEffect, useState } from 'react';
import { CREDIT_TYPES } from 'typings/enums/users';
import _ from 'lodash';

export interface UsersProps {}

export const PricingPlanPurchaseHistory: FC<UsersProps> = (_props: UsersProps) => {
	const [expandedHistoryKey, setExpandedHistoryKey] = useState<any>();

	const {
		state: { user, credits },
		actions: { getCredits, getPaymentMethods },
	} = useAuth();

	useEffect(() => {
		getCredits({ page: 1, limit: 10, user: user?._id });
	}, []);

	useEffect(() => {
		getPaymentMethods(user?.stripeCustomerId);
	}, []);

	return (
		<>
			<BodyContainer>
				<Box
					//width={{ xs: '100%', md: '80%', lg: '60%' }}
					mb="120px"
				>
					{credits?.credits?.map((x: any, key: any) => (
						<Box
							p="24px"
							mb="32px"
							borderRadius="5px"
							borderBottom="1px solid #E5E7EB"
							boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
						>
							<Flex alignItems="center" justifyContent="space-between">
								<Text fontWeight="bold">
									{x?.plan?.name
										? x?.plan?.name
										: x?.type == 2
										? 'Earned Credits'
										: x.type == 1
										? 'Initial Privilege Credits'
										: 'Unknown Credit Type'}
								</Text>{' '}
								<Text color="#9CA3AF">
									{moment(x?.createdAt).format('DD MMM YYYY')}
								</Text>
							</Flex>
							<Flex alignItems="center" justifyContent="space-between" mb="16px">
								<Box>
									<Flex>
										{x?.type === CREDIT_TYPES.PURCHASED && (
											<>
												<Text>
													Amount paid{' '}
													<b>
														{PriceFormat(
															x?.plan?.currency,
															x?.payment?.amount
														)}
													</b>
												</Text>
												<Box width="1px" bg="#E5E7EB" mx="1rem" />
											</>
										)}
										<Text>
											{`${x?.usedCredits + x?.pendingCredits || 0}`} out of{' '}
											{`${x?.totalCredits || 0}`} session credits used
										</Text>{' '}
										{x?.payment?.coupon?.name && (
											<>
												<Box width="1px" bg="#E5E7EB" mx="1rem" />{' '}
												<Text>
													Coupon <b>{x?.payment?.coupon?.name}</b>
												</Text>
											</>
										)}
									</Flex>
								</Box>
								{x?.history?.length > 0 && (
									<Button
										variant="transparent"
										className="sm"
										pr="0px !important"
										onClick={() => {
											if (key === expandedHistoryKey)
												setExpandedHistoryKey(null);
											else setExpandedHistoryKey(key);
										}}
									>
										{key === expandedHistoryKey ? 'Hide' : 'Show'} Details
									</Button>
								)}
							</Flex>
							{key === expandedHistoryKey && (
								<Box>
									<Text
										fontFamily={'semibold'}
										fontSize={'1.6rem'}
										color="#6B7280"
									>
										Session credits breakdown
									</Text>
									{x?.history &&
										_.orderBy(x.history, ['date'], ['desc']).map(
											(y: any, key: number) => {
												/* Showing Completed Type = 1 */
												return y?.type === 1 ? (
													<Box
														borderBottom={
															x?.history?.length - 1 !== key
																? '1px solid #E5E7EB'
																: 'unset'
														}
														my="1rem"
														pb="1rem"
													>
														<Flex
															justifyContent="space-between"
															mb="1rem"
														>
															<Text
																fontFamily={'semibold'}
																fontSize={'1.6rem'}
																color="#6B7280"
															>
																{y?.purpose}
															</Text>
															<Text
																fontSize={'1.6rem'}
																color="#9CA3AF"
															>
																{moment(y?.date).format(
																	'DD MMM YYYY'
																)}
															</Text>
														</Flex>
														<Text>
															{y?.credits || 0} session credit(s) used
														</Text>
													</Box>
												) : null;
											}
										)}
								</Box>
							)}
						</Box>
					))}

					{credits?.credits?.length <
						(credits?.meta?.total?.total || credits?.meta?.total) && (
						<Flex justifyContent="center">
							<Button
								onClick={() => {
									getCredits({
										page: parseInt(credits?.meta?.page) + 1,
										holdOldData: true,
										limit: 10,
									});
								}}
							>
								Show More
							</Button>
						</Flex>
					)}
				</Box>
			</BodyContainer>
		</>
	);
};

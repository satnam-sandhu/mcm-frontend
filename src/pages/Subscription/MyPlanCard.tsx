import { FC, useState } from 'react';
import { Link } from 'react-router-dom';

import { Box, Button, Flex, Grid, Input, Text } from 'atoms';
import { PriceFormat } from 'helpers/common';
import moment from 'moment';
import { PLAN_TYPES } from 'typings/enums/users';

interface SchoolFormProps {
	defaultValue: any;
	isCurrentPlan?: boolean;
	applyExtraCoupon?: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

const COUPON_TYPES = {
	FIXED: 1,
	PERCENTAGE: 2,
};

function getDiscountedPrice(price: number, coupon: any) {
	if (coupon?.type == COUPON_TYPES.FIXED) {
		return parseFloat((price - coupon.price).toFixed(2));
	}
	if (coupon?.type == COUPON_TYPES.PERCENTAGE) {
		const discount = price - price * ((100 - coupon?.percent) / 100);
		return parseFloat((price - discount).toFixed(2));
	}
	return price;
}

export const MyPlanCard: FC<SchoolFormProps> = ({
	onSubmit,
	isCurrentPlan,
	defaultValue = null,
	applyExtraCoupon,
}: SchoolFormProps) => {
	const [couponInput, setCouponInput] = useState<any>('');
	return (
		<Box
			p="24px"
			mb="32px"
			borderRadius="5px"
			border="1px solid #E5E7EB"
			boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
			bg="#FFF"
		>
			<Box display={{ xs: 'block', sm: 'flex' }} justifyContent="space-between">
				{defaultValue?.plan?.type == PLAN_TYPES.BUNDLE_PACKAGE ? (
					<Box>
						<Flex alignItems="center" justifyContent="space-between" mb="16px">
							<Box alignItems="center" display={{ xs: 'block', sm: 'flex' }}>
								<Text fontWeight="bold" mb={{ xs: '1rem', sm: 'unset' }}>
									{defaultValue?.plan?.name || 'N/A'}
								</Text>
								<Text
									ml={{ xs: 'unset', sm: '8px' }}
									as="span"
									p="2px 10px"
									bg="#FEF3C7"
									color="#92400E"
									fontWeight="bold"
									borderRadius="5px"
									fontSize="14px"
								>
									One time payment
								</Text>
							</Box>
						</Flex>
						<Flex mt="1rem">
							{defaultValue?.coupon?.code && (
								<Text mr="1rem">Discount code: {defaultValue?.coupon?.code}</Text>
							)}
						</Flex>
					</Box>
				) : (
					<Box>
						<Flex alignItems="center" justifyContent="space-between" mb="16px">
							<Flex alignItems="center">
								<Text fontWeight="bold">{defaultValue?.plan?.name || 'NA'}</Text>
							</Flex>
						</Flex>
						<Flex>
							{defaultValue?.coupon?.code ? (
								<div>
									<span>
										{PriceFormat(
											defaultValue?.plan?.currency,
											getDiscountedPrice(
												defaultValue?.plan?.price,
												defaultValue?.coupon
											)
										)}
									</span>
									<span> With discount&nbsp;</span>
									<span>
										<b>
											<s>{`  ${PriceFormat(
												defaultValue?.plan?.currency,
												defaultValue?.plan?.price
											)}`}</s>
										</b>
									</span>
									<span>
										{` - Next payment
								due `}{' '}
									</span>{' '}
									<span>
										<b>
											{defaultValue?.couponAppliedCount === 0
												? PriceFormat(
														defaultValue?.plan?.currency,
														defaultValue?.plan?.price
												  )
												: PriceFormat(
														defaultValue?.plan?.currency,
														getDiscountedPrice(
															defaultValue?.plan?.price,
															defaultValue?.coupon
														)
												  )}
										</b>
									</span>
									<Text>
										{`(next billing ${moment(
											defaultValue.expiryDateTime
										).format('DD MMMM yyyy')}) `}
									</Text>
								</div>
							) : (
								<>
									Next payment due{' '}
									<Text as="span" px="1rem">
										<b>
											{`  ${
												defaultValue?.couponAppliedCount === 0
													? PriceFormat(
															defaultValue?.plan?.currency,
															defaultValue?.plan?.price
													  )
													: PriceFormat(
															defaultValue?.plan?.currency,
															getDiscountedPrice(
																defaultValue?.plan?.price,
																defaultValue?.coupon
															)
													  )
											}`}
										</b>
									</Text>
									<Text>
										{`
									(Next Billing ${moment(defaultValue.expiryDateTime).format('DD MMMM yyyy')})`}
									</Text>
								</>
							)}
						</Flex>
						<Flex mt="1rem">
							{defaultValue?.coupon?.code && (
								<div>
									<Text as="span" mr="1rem">
										Discount code:
									</Text>
									<span>
										<b>{defaultValue?.coupon?.code}</b>
									</span>
								</div>
							)}
							{!defaultValue?.nextCycleCoupon?._id &&
								defaultValue?.couponAppliedCount !== 0 && (
									<Text pl="5px">
										(
										{`${defaultValue?.couponAppliedCount}  billing cycles left`}
										)
									</Text>
								)}
						</Flex>
					</Box>
				)}

				<Grid>
					<Link
						to={`/coach/profile/pricing-details?creditId=${defaultValue?.credit}&previousPage=/coach/profile/plans-and-payments&previousText=Plans and Payments`}
					>
						<Button
							variant="transparent"
							className="md"
							p={{ xs: '0 !important', sm: 'unset' }}
							pr="0px !important"
						>
							View Details
						</Button>
					</Link>

					{defaultValue?.plan?.type !== PLAN_TYPES.BUNDLE_PACKAGE && (
						<Link to="/coach/manage-plans">
							<Button variant="secondary" className="sm">
								Manage Plans
							</Button>
						</Link>
					)}
				</Grid>
			</Box>

			{defaultValue?.nextCycleCoupon?._id && (
				<>
					<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
					<Text fontFamily={'bold'} mb="1rem">
						Next billing cycle
					</Text>
					{/* <Flex>
						{defaultValue?.nextCycleCoupon?.code ? (
							<div>
								<span>
									{PriceFormat(
										defaultValue?.plan?.currency,
										getDiscountedPrice(
											defaultValue?.plan?.price,
											defaultValue?.coupon
										)
									)}
								</span>
								<span> With discount&nbsp;</span>
								<span>
									<b>
										<s>{`  ${PriceFormat(
											defaultValue?.plan?.currency,
											defaultValue?.plan?.price
										)}`}</s>
									</b>
								</span>
								<span>
									{` - Next payment
								due `}{' '}
								</span>{' '}
								<span>
									<b>{`${PriceFormat(
										defaultValue?.plan?.currency,
										defaultValue?.plan?.price
									)} `}</b>
								</span>
								<Text>
									{`(next billing ${moment(defaultValue.expiryDateTime).format(
										'DD MMMM yyyy'
									)} `}
								</Text>
							</div>
						) : (
							<Text>{` - Next payment due 
									(Next Billing ${moment(defaultValue.expiryDateTime).format('DD MMMM yyyy')})`}</Text>
						)}
					</Flex> */}
					<Flex mt="1rem">
						{defaultValue?.nextCycleCoupon?.code && (
							<div>
								<Text as="span" mr="1rem">
									Discount code:{' '}
								</Text>
								<span>
									<b>{defaultValue?.nextCycleCoupon?.code}</b>
								</span>
							</div>
						)}

						{defaultValue?.couponAppliedCount !== 0 && (
							<Text pl="5px">
								({` ${defaultValue?.couponAppliedCount || 0} `} billing cycles left
								)
							</Text>
						)}
					</Flex>
				</>
			)}
			{defaultValue?.plan?.type !== PLAN_TYPES.BUNDLE_PACKAGE &&
				!defaultValue?.nextCycleCoupon?._id && (
					<>
						<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
						<Flex justifyContent="space-between" alignItems={'top'}>
							<Text width={{ xs: '100%', md: '50%' }} mt="1rem">
								If you have a Discount code, please enter it in the box{' '}
							</Text>
							<Box ml="2rem" width={{ xs: '100%', md: '50%' }}>
								<Input
									placeholder="Input Discount Code"
									width="100%"
									onChange={(e) => {
										setCouponInput(e?.target?.value);
									}}
									fontFamily={'Inter-Regular'}
								/>
								{couponInput !== '' && (
									<Flex justifyContent="end">
										<Button
											variant="transparent"
											bg="#FFF"
											className="sm"
											pr="0px !important"
											disabled={!couponInput}
											onClick={() => {
												applyExtraCoupon({
													couponCode: couponInput,
													planId: defaultValue?.plan?._id,
												});
											}}
										>
											Apply Coupon
										</Button>
									</Flex>
								)}
							</Box>
						</Flex>
					</>
				)}
		</Box>
	);
};

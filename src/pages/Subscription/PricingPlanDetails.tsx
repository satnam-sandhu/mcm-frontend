import { FC, useEffect, useState } from 'react';
import moment from 'moment';

import { Box, Flex, Grid, Text } from 'atoms';
import { BodyContainer } from 'molecules';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { CreditBalance } from './CreditBalance';

import useAuth from 'pages/Auth/context/Authentication';

export interface UsersProps {}

export const PricingPlanDetails: FC<UsersProps> = (_props: UsersProps) => {
	const searchParams = useLocationQuery();
	const [creditInfo, setCredit] = useState<any>();

	const {
		state: { user },
		actions: { getCredit, getPaymentMethods },
	} = useAuth();

	useEffect(() => {
		if (searchParams?.creditId)
			getCredit(searchParams?.creditId, (data: any) => {
				setCredit(data);
			});
	}, []);

	useEffect(() => {
		getPaymentMethods(user?.stripeCustomerId);
	}, []);

	return (
		<>
			<Grid gridTemplateColumns={{ xs: '1fr', md: '70% 23%' }} style={{ gap: '3.2rem' }}>
				<Box mb="120px">
					<Text fontSize={'22.62px'} fontFamily={'bold'} mb="3rem">
						History
					</Text>
					<BodyContainer>
						{creditInfo?.history?.length === 0 && (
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
										No data found.
									</Text>
								</>
							</Flex>
						)}
						{creditInfo?.history?.map(
							(x: any, key: any) =>
								x?.type == 1 && (
									<Box
										p="24px"
										mb="32px"
										borderRadius="5px"
										borderBottom="1px solid #E5E7EB"
										boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
									>
										<Flex alignItems="center" justifyContent="space-between">
											<Text fontWeight="bold">{x?.plan?.name}</Text>{' '}
											<Text color="#9CA3AF">
												{moment(x?.createdAt).format('DD MMM YYYY')}
											</Text>
										</Flex>
										<Flex
											alignItems="center"
											justifyContent="space-between"
											mb="16px"
										>
											<Box>
												<h2>
													<b>{x?.purpose ?? ''}</b>
												</h2>
												<br />
												<h3>{x?.credits || 0} credit(s) used</h3>{' '}
												<Box width="1px" bg="#E5E7EB" mx="1rem" />{' '}
											</Box>
										</Flex>
									</Box>
								)
						)}
					</BodyContainer>
				</Box>
				<Box>
					<Text fontSize={'22.62px'} fontFamily={'bold'} mb="3rem">
						Information
					</Text>
					<BodyContainer>
						<CreditBalance creditInfo={creditInfo} isPricingDetails={true} />
					</BodyContainer>
				</Box>
			</Grid>
		</>
	);
};

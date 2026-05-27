import { FC, useEffect, useState } from 'react';
import { Box, Flex, Icon, Text, Button, Image, Checkbox } from 'atoms';
import { useNavigate } from 'react-router-dom';
//import { AddNewCard } from './addNewCard';
import { CardForm } from './CardForm';
import useAuth from 'pages/Auth/context/Authentication';
import visa from 'assets/images/visa.png';
import { List, Radio, Tabs, Modal, message } from 'antd';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { PLAN_TYPES } from 'typings/enums/users';

export interface UsersProps {}

export const PaymentMethod: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();
	const query: any = useLocationQuery();

	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [editCard, setEditCard] = useState<any>(null);
	const [planType, setPlanType] = useState<string>('');
	const [singlePlanData, setSinglePlanData] = useState<any>();
	const [subscriptionTenureType, setSubscriptionTenureType] = useState<string>('2');

	const [agree, setAgree] = useState<any>(false);

	const [cardList, setCardList] = useState<any[]>([
		{
			name: 'Tanmoy Barash',
			cardNo: '444767878657676',
			cardExpiry: '12/23',
			cardCvc: '123',
			save: false,
		},
	]);

	const {
		state: { user, paymentMethods },
		actions: { getPaymentMethods, setAsDefault, deleteCard, getPlan },
	} = useAuth();

	useEffect(() => {
		getPaymentMethods(user?.stripeCustomerId);
		if (query?.selectedPlanId)
			getPlan(query?.selectedPlanId, (data) => {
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
	}, []);

	const handleNewCard = (value: any) => {
		setCardList([...cardList, value]);
	};

	return (
		<Box width="100%" height="100%" display={{ md: 'flex', xs: 'block' }} bg="#F9FAFB">
			<Box
				height="100%"
				width={{ md: '50%', xs: '100%' }}
				display="flex"
				justifyContent="center"
				bg="#ffffff"
				p={{ xs: '10px', sm: '90px' }}
			>
				<Box width="440px">
					<Flex justifyContent={'start'} mt="0.7rem" mb="4.5rem">
						<Icon name="logo" height="7rem" type={'text'} />
					</Flex>
					<Button
						variant="transparent"
						mb="16px"
						pl="0px !important"
						onClick={() => {
							navigate(
								query?.page || query?.previousPage
									? `/coach/subscriptions?page=${
											query?.page || query?.previousPage
									  }&selectedplan=${query?.selectedPlanId}`
									: '/coach/profile/plans-and-payments'
							);
						}}
					>
						<Flex alignItems="center">
							<Icon name="headedArrow" />
							<Text
								fontFamily="semibold"
								fontSize="1.6rem"
								color="secondary.50"
								ml=".9rem"
							>
								<Text fontSize="14px">Subscription plan summary</Text>
							</Text>
						</Flex>
					</Button>
					<Text
						fontSize="28px"
						lineHeight="31px"
						fontWeight="bold"
						fontFamily="Inter-Medium"
						mb="16px"
					>
						Payment method
					</Text>
					<Text mb="16px">Please add your card details in the boxes below</Text>

					<CardForm oldCard={editCard} planType={planType} />
				</Box>
			</Box>
			<Box
				id="plan"
				maxHeight="calc(100vh - 200px)"
				width={{ md: '50%', xs: '100%' }}
				p={{ xs: '10px', sm: '90px' }}
				overflowY={'scroll'}
			>
				{paymentMethods?.map((card: any, idx: number) => (
					<>
						<Box
							p="24px"
							mb="16px"
							key={idx}
							borderRadius="5px"
							border="1px solid #E5E7EB"
							boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
							cursor="pointer"
							//height={'200px'}
						>
							<Flex alignItems="center" justifyContent="space-between">
								<Flex alignItems="center">
									<Image
										width="70px"
										height="45px"
										//src={require(`/assets/images/payment/${card.brand}.png`)}
										//src={require(`../../../../../src/assets/images/payment/${x.brand}.png`)}
										src={require(`../../assets/images/payment/${card?.card?.brand}.png`)}
										alt="Visa"
									/>
									<Text
										as="span"
										fontSize="14px"
										fontWeight="bold"
										ml="8px"
									>{` ending in **** ${card?.card?.last4}`}</Text>
								</Flex>
								<Box>
									{/* <Button
										mr="1rem"
										variant="transparent"
										p="0"
										onClick={() => {
											setEditCard(card);
										}}
									>
										<Flex>
											<Icon name="edit" width="1.3rem" />
										</Flex>
									</Button> */}
									<Button
										variant="transparent"
										p="0"
										onClick={() => {
											// setDeleteMode(false);
											setAskDeleteConfirmation(true);
											setEditCard(card);
										}}
									>
										<Flex>
											<Icon name="deleteIcon" width="1.3rem" fill="#000" />{' '}
										</Flex>
									</Button>
								</Box>
							</Flex>
							{/* <Icon name="close"/> */}
						</Box>

						{/* <Flex justifyContent="end" alignItems="center" mb="16px">
							<Checkbox
								checked={agree}
								onChange={() => {
									setAgree(!agree);
								}}
							>
								I agree to the Subscription Terms and Conditions
							</Checkbox>
						</Flex> */}
						<Flex justifyContent="end" alignItems="center" mb="16px">
							<Checkbox
								checked={card?.default}
								onChange={() => {
									setAsDefault(
										user?.stripeCustomerId,
										{
											defaultSource: card?.id,
										},
										(data: any) => {
											if (data) getPaymentMethods(user?.stripeCustomerId);
										}
									);
								}}
							>
								Set as Default
							</Checkbox>
						</Flex>
					</>
				))}

				<Modal
					onCancel={() => {
						setAskDeleteConfirmation(false);
					}}
					centered
					open={askDeleteConfirmation}
					footer={false}
				>
					<Text as="h2" fontWeight="semibold">
						Delete
					</Text>
					<Text mb="8px">Are you sure you want to delete from this card?</Text>
					<Flex alignItems="center" mt="16px">
						<Button
							onClick={() => {
								deleteCard(editCard?.id, () => {
									getPaymentMethods(user?.stripeCustomerId);
									setAskDeleteConfirmation(false);
									setEditCard(null);
								});
							}}
							className="sm"
							mr="5px"
						>
							Delete card
						</Button>

						<Button
							onClick={() => {
								setAskDeleteConfirmation(false);
							}}
							className="sm"
							mr="5px"
							variant="secondary"
						>
							Cancel
						</Button>
					</Flex>
				</Modal>
			</Box>
		</Box>
	);
};

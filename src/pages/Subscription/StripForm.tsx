import {
	CardCvcElement,
	CardExpiryElement,
	CardNumberElement,
	useElements,
	useStripe,
} from '@stripe/react-stripe-js';
import { Modal } from 'antd';
import { Box, Button, Checkbox, Flex, Grid, Input, Text } from 'atoms';
import 'moment-timezone';
import { useEffect, useMemo, useState } from 'react';
//import { useHistory } from 'react-router';
import { userBlock } from 'helpers/user-block';
import { useLocationQuery } from 'hooks/useLocationQuery';
import useAuth from 'pages/Auth/context/Authentication';
import { toast as message } from 'react-toastify';
import { Link } from 'react-router-dom';

// https://codesandbox.io/s/react-stripe-official-q1loc?fontsize=14&hidenavigation=1&theme=dark&file=/src/components/demos/CardForm.js

function useResponsiveFontSize() {
	const getFontSize = () => (window.innerWidth < 450 ? '16px' : '18px');
	const [fontSize, setFontSize] = useState(getFontSize);

	useEffect(() => {
		const onResize = () => {
			setFontSize(getFontSize());
		};

		window.addEventListener('resize', onResize);

		return () => {
			window.removeEventListener('resize', onResize);
		};
	});

	return fontSize;
}

const useOptions = () => {
	const fontSize = useResponsiveFontSize();
	return useMemo(
		() => ({
			style: {
				base: {
					fontSize,
					color: '#424770',
					letterSpacing: '0.025em',
					// fontFamily: 'Poppins-Medium',
					'::placeholder': {
						color: '#aab7c4',
					},
				},
				invalid: {
					color: '#9e2146',
				},
			},
		}),
		[fontSize]
	);
};

type StripFormProps = {
	selectedPlan: any;
	type: string;
	oldCard?: any;
	close?: any;
};

export function StripForm({ selectedPlan, type, oldCard, planType, close }: StripFormProps) {
	const stripe = useStripe();
	const elements = useElements();
	const options = useOptions();
	const [error, setError] = useState(null);
	const [disabled, setDisabled] = useState(true);
	const [processing, setProcessing] = useState<boolean>(false);
	const [title, setTitle] = useState<string>('');
	const [AskConfirmation, setAskConfirmation] = useState<boolean>(false);
	const [isDefault, setDefault] = useState<boolean>(false);
	const [open, setOpen] = useState<boolean>(false);
	const [agree, setAgree] = useState<any>(false);
	const {
		state: { user, userId, userSubscription },
		actions: { fetchMe, addCard, addPayment, changeCard, getPaymentMethods, setAsDefault },
	} = useAuth();
	const searchParams: any = useLocationQuery();

	let isUserBlocked: any = userBlock(user);

	useEffect(() => {
		if (oldCard?.billing_details?.name) {
			setTitle(oldCard?.billing_details?.name);
			setDefault(oldCard?.default);
		}
	}, [oldCard]);

	//const history = useHistory();
	let currentUserId = user?._id || undefined;

	const handleChange = async (event: any) => {
		// Listen for changes in the CardElement
		// and display any errors as the customer types their card details
		setDisabled(event.empty);
		setError(event.error ? event.error.message : '');
	};

	const handleSubmit = async (event: any) => {
		event.preventDefault();
		setProcessing(true);

		if (!stripe || !elements) {
			// Stripe.js has not loaded yet. Make sure to disable
			// form submission until Stripe.js has loaded.
			return;
		}

		if (title) {
			const cardElement = elements.getElement(CardNumberElement);

			if (cardElement) {
				const data = await stripe.createToken(cardElement, {
					name: title,
				});

				if (data?.error?.message) {
					message.error(data?.error?.message);
				} else {
					if (currentUserId && !oldCard && selectedPlan) {
						addPayment(
							{
								userId: currentUserId,
								couponId: searchParams?.couponId,
								planId: selectedPlan,
								stripeCustomerId: user?.stripeCustomerId,
								token: data?.token?.id,
							},
							(data, error) => {
								if (data && !error) {
									fetchMe();
									getPaymentMethods(user?.stripeCustomerId);
									setTimeout(() => {
										localStorage.removeItem('selectedPlan');
										window.location.href = '/coach/profile/plans-and-payments';
									}, 1000);
								}
								setTimeout(() => {
									setProcessing(false);
								}, 300);
							}
						);
					} else if (currentUserId && !selectedPlan) {
						addCard(
							{
								token: data?.token?.id,
								userId: currentUserId,
								stripeCustomerId: user?.stripeCustomerId,
							},
							(data, error) => {
								if (data && isDefault) {
									setAsDefault(
										user?.stripeCustomerId,
										{ defaultSource: data?.id },
										(data1) => {
											if (data1) {
												elements.getElement(CardNumberElement).clear();
												elements.getElement(CardExpiryElement).clear();
												elements.getElement(CardCvcElement).clear();
												setDefault(false);
												setAgree(false);
												setTitle('');

												getPaymentMethods(user?.stripeCustomerId);
											}
										}
									);
								} else if (data) {
									elements.getElement(CardNumberElement).clear();
									elements.getElement(CardExpiryElement).clear();
									elements.getElement(CardCvcElement).clear();
									setDefault(false);
									setAgree(false);
									setTitle('');

									getPaymentMethods(user?.stripeCustomerId);
								} else if (error) getPaymentMethods(user?.stripeCustomerId);

								setTimeout(() => {
									setProcessing(false);
								}, 300);
							}
						);
					} else if (currentUserId && oldCard) {
						/* Edit card - not used now*/
						changeCard(
							{
								token: data?.token?.id,
								cardId: oldCard?.id,
								userId: currentUserId,
								userSubscriptionId: userSubscription?._id,
							},
							() => {
								elements.getElement(CardNumberElement).clear();
								elements.getElement(CardExpiryElement).clear();
								elements.getElement(CardCvcElement).clear();
								setDefault(false);
								setAgree(false);
								setTitle('');

								getPaymentMethods(user?.stripeCustomerId);
								setTimeout(() => {
									setProcessing(false);
								}, 300);
							}
						);
					} else {
						console.log('currentUserId not available', currentUserId);
					}
				}
				// setTimeout(() => {
				// 	setProcessing(false);
				// }, 1500);
			}
		} else {
			message.error('Name required');
		}
	};

	return (
		<form onSubmit={handleSubmit}>
			<Grid
				gridTemplateColumns="100%"
				gridTemplateRows="auto auto"
				gridRowGap="8px"
				gridColumnGap="10px"
			>
				<Text fontSize="h5" color="primary.50" fontFamily="semibold" mb="0.3rem">
					Card holder
				</Text>
				<Input
					fontSize="16px"
					name="title"
					border={'1px solid'}
					borderColor={'grey.100'}
					color="primary.600"
					value={title}
					padding="10px"
					onChange={(e) => setTitle(e.target.value)}
					fontFamily="Inter-Regular"
					placeholder={'Enter your Name'}
					mb="2rem"
				/>
				<label>
					<Text fontSize="h5" color="primary.50" fontFamily="semibold" mb="0.7rem">
						Card number
					</Text>
					<CardNumberElement
						options={options}
						className="card-element"
						onChange={handleChange}
					/>
				</label>
				<label>
					<Text fontSize="h5" color="primary.50" fontFamily="semibold" mb="0.7rem">
						Expiration date
					</Text>
					<CardExpiryElement className="card-element" options={options} />
				</label>
				<label>
					<Text fontSize="h5" color="primary.50" fontFamily="semibold" mb="0.7rem">
						CVC
					</Text>
					<CardCvcElement className="card-element" options={options} />
				</label>

				<Flex alignItems="center" mb="16px">
					<Checkbox
						checked={agree}
						onChange={() => {
							setAgree(!agree);
						}}
					/>
					I agree to the{' '}
					<a
						href="https://www.mycoachingplace.com/subscription-terms"
						target="_blank"
						style={{ paddingLeft: '5px' }}
					>
						Subscription Terms and Conditions
					</a>
				</Flex>

				<Checkbox
					checked={isDefault}
					onChange={(value) => {
						setDefault(!isDefault);
					}}
				>
					Set as default
				</Checkbox>

				{/* Show any error that happens when processing the payment */}
				{error && (
					<div className="card-error" role="alert">
						{error}
					</div>
				)}

				<Box textAlign="center">
					<Button
						width={type === 'signup' ? '100%' : 'auto'}
						my="1rem"
						bg="secondary.50"
						color="white.0"
						fontFamily="semibold"
						disabled={!agree || !stripe || disabled || processing || error !== ''}
						onClick={() => {
							setOpen(true);
						}}
					>
						{type === 'signup'
							? oldCard
								? 'Update'
								: planType === 3
								? 'Save'
								: 'Continue'
							: 'Use this Card'}
					</Button>
				</Box>
				<Modal
					onCancel={() => setAskConfirmation(false)}
					centered
					open={AskConfirmation}
					footer={false}
				>
					<Text as="h2" fontWeight="semibold">
						Confirm Payment!
					</Text>
					<Text mb="8px">Thanks for choosing our platform</Text>
					<Flex alignItems="center" mt="16px">
						<Button type="submit" className="sm" mr="5px">
							Continue to payment
						</Button>
					</Flex>
				</Modal>
			</Grid>
		</form>
	);
}

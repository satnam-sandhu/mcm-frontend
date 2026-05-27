import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useLocationQuery } from 'hooks/useLocationQuery';
import useAuth from 'pages/Auth/context/Authentication';
import React, { useEffect, useState } from 'react';
import { StripForm } from './StripForm';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '');

type CardFormProps = {
	type?: string;
	oldCard?: any;
	close?: any;
	planType?: any;
};
export function CardForm({ type, oldCard, planType, close }: CardFormProps) {
	const [selectedPlan, setSelectedPlan] = useState<any>();
	const {
		state: { scriptions },
	} = useAuth();
	const searchParams = useLocationQuery();

	useEffect(() => {
		if (scriptions?.length > 0 && searchParams?.plan !== '') {
			const selected = scriptions.find((item: any) => item?._id === searchParams?.plan);
		}
	}, [scriptions, searchParams]);

	return (
		<Elements stripe={stripePromise}>
			<StripForm
				selectedPlan={searchParams?.selectedPlanId || searchParams?.selectedplan}
				type={'signup'}
				oldCard={oldCard}
				close={close}
				planType={planType}
			/>
		</Elements>
	);
}

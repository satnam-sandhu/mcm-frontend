import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FormikHelpers } from 'formik';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

import { Box, Button, Text, Flex } from 'atoms';
import { FormInput } from 'molecules/FormInput';

import useAuth from 'pages/Auth/context/Authentication';

type formValuesType = {
	school?: string;
	cohort?: any;
	code?: string;
};

export type SignupFormProps = {
	onSubmit?: (
		values?: formValuesType,
		formikHelpers?: FormikHelpers<formValuesType>
	) => void | Promise<void>;
	userType?: string;
};

const Welcome: FC<SignupFormProps> = ({ onSubmit, userType = 'coach' }) => {
	const [registrationComplete, setRegistrationComplete] = useState(false);
	const [googleRegistrationComplete, setGoogleRegistrationComplete] = useState(false);

	const {
		state: { outsetaRef },
	} = useAuth();

	useEffect(() => {
		outsetaRef?.current?.on('signup', (data: any) => {
			setRegistrationComplete(true);

			if (data?.PersonAccount?.[0]?.Person?.OAuthGoogleProfileId) {
				setGoogleRegistrationComplete(true);
				setTimeout(() => {
					const button = document.querySelector(
						'.o--Button--btn.o--Button--borderWidth-2px.o--Button--buttonStyle-solid.o--Button--cornerShape-rounded.o--Button--displayMode-light'
					) as HTMLElement;

					if (button) {
						console.log('Button found, clicking...');
						button.click();
					} else {
						console.log('Button not found!');
					}
				}, 800);
			}
		});
	}, []);

	return (
		<Box mt="3rem">
			{!registrationComplete && (
				<>
					<Text
						fontSize="23px"
						color="primary.50"
						my="0.7rem"
						fontFamily="Archivo-Bold"
						mb="2rem"
					>
						Welcome
					</Text>

					{userType === 'coach' ? (
						<>
							<Text fontSize="16px" mb="1.2rem">
								Welcome to My Coaching Place: the platform for organising your
								practice and connecting with new clients.
							</Text>
						</>
					) : (
						<>
							{' '}
							<Text fontSize="16px" lineHeight="145.9%" color="#374151" mb="1.2rem">
								To get started please enter the signup code you recieved from your
								organisation.
							</Text>
							<Text fontSize="16px" lineHeight="145.9%" color="#374151" mb="2rem">
								If you don’t have a signup code yet please email{' '}
								<Text as="span" color="#4BB7BA" fontFamily="semibold">
									info@mycoachingplace.com
								</Text>{' '}
								to set up your organisation, or ask your coach to invite you.
							</Text>
							<FormInput
								name="code"
								placeholder="code"
								label="Code"
								autoComplete="off"
							/>
						</>
					)}
				</>
			)}

			{googleRegistrationComplete && (
				<Flex justifyContent="center">
					<Box justifyContent="center" display={'grid'}>
						<Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
						<Text fontSize="16px" mb="1.2rem" mt="3rem" fontWeight={600}>
							Do not refresh the page
						</Text>
					</Box>
				</Flex>
			)}
		
			<Box mt="3rem" style={{ display: googleRegistrationComplete ? "none": ''}}>
				<div id="coach-signup-embed"></div>
			</Box>

			{!registrationComplete && (
				<Flex justifyContent="center">
					<Link to="/login">
						<Button variant="transparent">Already have an account. Go to Login</Button>
					</Link>
				</Flex>
			)}
		</Box>
	);
};
export default Welcome;

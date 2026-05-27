import React from 'react';
import * as yup from 'yup';
import { Form, Formik, FormikHelpers } from 'formik';

import { Box, Button, Grid, Text } from 'atoms';
import { FormInput, PageFooter } from 'molecules';
import { UserType } from 'typings/enums/users';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

import Strings from '../../strings';

const { User: UserString } = Strings;

const generalValidationRules = {
	newPassword: yup
		.string()
		.required(UserString.password.required)
		.matches(
			/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,20}$/,
			UserString.password.strength
		),
	oldPassword: yup
		.string()
		.required(UserString.password.required)
		.matches(
			/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,20}$/,
			UserString.password.strength
		),
};

type formValuesType = {
	newPassword: string;
	oldPassword: string;
};

export type ProfileFormProps = {
	userType?: string | UserType;
	onSubmit?: (
		values?: formValuesType,
		formikHelpers?: FormikHelpers<formValuesType>
	) => void | Promise<void>;
};

export const Security: React.FC<ProfileFormProps> = ({ userType, onSubmit }) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={{
				newPassword: '',
				oldPassword: '',
			}}
			onSubmit={(values, actions) => {
				onSubmitHandler(values);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape({
				...generalValidationRules,
			})}
		>
			{({ values, isSubmitting }) => (
				<Form>
					<Grid p="2rem" minHeight="200px">
						<Box pr={{ xs: 'unset', sm: '4rem' }}>
							<FormInput
								label="Old Password"
								name="oldPassword"
								placeholder="Old password"
								defaultValue={values?.oldPassword}
								type="password"
							/>
							<FormInput
								label="New Password"
								name="newPassword"
								placeholder="New password"
								defaultValue={values?.newPassword}
								type="password"
							/>

							<Box mb="2rem">
								<Text>Minimum length of 8 characters.</Text>
								<Text>Maximum length of 20 characters.</Text>
								<Text>Include at least one uppercase letter (A-Z).</Text>
								<Text>Include at least one lowercase letter (a-z).</Text>
								<Text>Include at least one number (0-9).</Text>
								<Text>Include at least one special character (!@$%&*).</Text>
							</Box>
						</Box>
					</Grid>
					{/* <PageFooter> */}
					<Box p="2rem">
						<Button
							type="submit"
							variant="primary"
							fontFamily="semibold"
							fontSize="16px"
							py="8px"
							disabled={isSubmitting}
						>
							Save profile and continue
						</Button>
					</Box>
					{/* </PageFooter> */}
				</Form>
			)}
		</Formik>
	);
};

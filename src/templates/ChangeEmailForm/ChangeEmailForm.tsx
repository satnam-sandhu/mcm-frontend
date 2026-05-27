import { FC } from 'react';
import * as yup from 'yup';
import { Form, Formik, FormikHelpers } from 'formik';

import { Box, Button, Text, Flex } from 'atoms';
import { FormInput } from 'molecules/FormInput';

import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

import Strings from 'strings';
const { User: UserStrings } = Strings;

export const CodeVerifyValidationSchema = () => {
	return yup.object().shape({
		email: yup
			.string()
			.trim()
			.email(UserStrings.email.invalid)
			.required(UserStrings.email.required),
	});
};

type CompleteProfileFormValuesType = {
	email: string;
	skip?: boolean;
};

export type CompleteProfileFormProps = {
	onSubmit?: (
		values?: CompleteProfileFormValuesType,
		formikHelpers?: FormikHelpers<CompleteProfileFormValuesType>
	) => void | Promise<void>;
	oldEmail: string;
	userType: string;
	isAboutPage?: boolean;
	onCancel?: any;
};
// Used for school verify function in when coach signup & profile about page update
export const ChangeEmailForm: FC<CompleteProfileFormProps> = ({
	onSubmit,
	isAboutPage,
	onCancel,
	oldEmail,
}) => {
	const { onSubmitHandler, loading } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={{
				email: oldEmail,
			}}
			onSubmit={(formValues: any, actions) => {
				onSubmitHandler(formValues);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 2000);
			}}
			validationSchema={CodeVerifyValidationSchema()}
		>
			{({ values, isSubmitting }) => (
				<Form>
					<Box
						mt={isAboutPage ? '0' : '3rem'}
						minWidth={{ xs: '90%', sm: '45rem' }}
						maxWidth="90%"
						mx="auto"
					>
						<FormInput label={'Email'} name="email" autoComplete="off" />

						<Flex>
							{' '}
							<Button
								loading={loading}
								disabled={oldEmail === values?.email || isSubmitting}
							>
								Change Email
							</Button>
							<Button
								type="button"
								ml="1.6rem"
								variant="secondary"
								loading={loading}
								onClick={onCancel}
							>
								Cancel
							</Button>
						</Flex>
					</Box>
				</Form>
			)}
		</Formik>
	);
};

import { FC, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from 'atoms';
import { FormSelect } from 'molecules/FormSelect';
import { FormInput } from 'molecules/FormInput';
import { FormPhoneNumber } from 'molecules/FormPhoneNumber';
import { PageFooter } from 'molecules/PageFooter';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

const validationSchema = {
	name: yup.string().required('Name is required').min(3).max(50),
	isMatchingAlgorithim: yup.number().required('Select Matching Algorithm'),
};

interface SchoolFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const UserForm: FC<SchoolFormProps> = ({
	onSubmit,
	defaultValue = null,
}: SchoolFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		isMatchingAlgorithim: '0',
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				phone: `${defaultValue?.countryCode}${defaultValue?.phone}`,
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				onSubmitHandler({
					...values,
					phone: values?.phone?.replace(new RegExp(`^${values?.countryCode}`), ''),
				});
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ isSubmitting, setFieldValue }) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="8px"
						gridColumnGap="10px"
						p="32px"
					>
						<FormInput label="First Name" name="name" placeholder="First Name" />

						<FormInput label="Last Name" name="name" placeholder="Last Name" />

						<FormInput label="Email Address" name="name" placeholder="Email Address" />

						<FormPhoneNumber
							label={`Phone number`}
							name="phone"
							//value={values?.phone}
							setCountryCode={(value: any) => {
								setFieldValue('countryCode', value);
							}}
							//showRequired={true}
							onChangeCustom={(e: any) => {
								setFieldValue('phone', e);
							}}
							showOptional={true}
						/>

						<FormSelect
							name="Type"
							label="Type"
							placeholder="Select"
							defaultValue={'0'}
							options={[
								{
									label: 'Yes',
									value: '1',
								},
								{
									label: 'No',
									value: '0',
								},
							]}
						/>
					</Grid>

					<PageFooter isForm={true}>
						<Button px="30px" type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add User'}
						</Button>
						<Link to="/admin/users">
							<Button variant="secondary" px="30px">
								Cancel
							</Button>
						</Link>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

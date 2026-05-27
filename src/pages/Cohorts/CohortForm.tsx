import { FC, useState, useEffect } from 'react';
import * as yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from 'atoms';
import { FormSelect, FormInput, PageFooter } from 'molecules';
import { CancelButton } from 'organisms/CancelButton';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

import useSchools from 'pages/Schools/context/schools';

const validationSchema = {
	name: yup.string().required('Name is required').min(3).max(50),
	school: yup.string().required('Select Training Provider'),
};

interface CohortFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const CohortForm: FC<CohortFormProps> = ({
	onSubmit,
	defaultValue = null,
}: CohortFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		school: undefined,
	});

	const {
		state: { list },
		actions: { fetchAllSchools },
	} = useSchools();

	useEffect(() => {
		fetchAllSchools({ all: true, statuses: [1] });
	}, []);

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				school: defaultValue?.school?._id || defaultValue?.school,
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				onSubmitHandler(values);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridRowGap="10px"
						p={{ xs: '15px', md: '32px' }}
						mb="30rem"
					>
						<FormInput label="Name" name="name" placeholder="Name" />
						<FormSelect
							name="school"
							label="Training Provider"
							placeholder="Select"
							defaultValue={'0'}
							showSearch={true}
							options={
								list?.schools?.map((x: any, key: any) => ({
									label: x?.name,
									value: x?._id,
								})) || []
							}
						/>
					</Grid>
					<PageFooter isForm={true} ml="-58px">
						<Button px="30px" type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add Cohort'}
						</Button>
						<CancelButton url="/admin/cohorts" />
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

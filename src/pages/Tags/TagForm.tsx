import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';
import { toast as message } from 'react-toastify';

import { Button, Grid } from 'atoms';
import { FormInput, FormSelect, PageFooter } from 'molecules';
import { CancelButton } from 'organisms/CancelButton';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

const validationSchema = {
	name: yup
		.string()
		.required('Please enter name')
		.min(3, 'Name should accept the minimum character of 3')
		.max(50, 'Name should accept the maximum character of 50'),
	tagType: yup.string().required('Please select type'),
	description: yup
		.string()
		.min(1, 'Description should accept the minimum character of 1')
		.max(250, 'Description should accept the maximum character of 250'),
	priority: yup.number().nullable().max(7, 'Priority should accept the maximum character of 7'),
};

interface SessionFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	onClose?: () => void;
	tagTypes: any;
}

export const TagForm: FC<SessionFormProps> = ({
	onSubmit,
	defaultValue = null,
	tagTypes,
}: SessionFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		tagType: '',
		description: '',
		//priority: '',
	});

	const TypeCheck = 'Topics I feel comfortable working on with Coachees';
	const MostSeniorCheck = 'Most Senior level  Experience';

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				tagType: defaultValue?.tagType?._id || defaultValue?.tagType,
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues, actions) => {
				if (
					formValues?.priority &&
					(parseInt(formValues?.priority) < 0 || parseInt(formValues?.priority) > 7)
				) {
					message.error(
						'Priority should accept the minimum level of 0 & maximum level of 7'
					);
				} else {
					onSubmitHandler({
						...formValues,
						...(formValues?.priority && {
							priority: parseInt(formValues?.priority),
						}),
					});
				}
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ values, errors, setFieldValue, isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="32px"
						mb="8rem"
						pb={{ xs: '10rem', md: '15rem' }}
					>
						<FormInput
							label="Name"
							name="name"
							placeholder="Name"
							showOptional={true}
							showOptionalText="Required"
						/>
						<FormSelect
							name="tagType"
							label="Type"
							placeholder="Select an option"
							showOptional={true}
							showOptionalText="Required"
							showSearch={true}
							options={
								tagTypes?.map((x: any, key: any) => ({
									label: x?.name,
									value: x?._id,
								})) || []
							}
							disabled={defaultValue?._id}
						/>{' '}
						{values?.tagType ===
							tagTypes?.find((x: any) => x?.name === TypeCheck)?._id && (
							<FormInput
								label="Description"
								name="description"
								type="textarea"
								placeholder="Input content"
								onChange={({ target: { value } }: any) => {
									setFieldValue('description', value);
								}}
							/>
						)}
						{values?.tagType ===
							tagTypes?.find((x: any) => x?.name === MostSeniorCheck)?._id && (
							<FormInput
								type="number"
								label="Priority"
								name="priority"
								placeholder="Priority"
							/>
						)}
					</Grid>

					<PageFooter isForm={true}>
						<Button px="30px" type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add Tag'}
						</Button>
						<CancelButton url="/admin/tags" />
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

import { FC, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from 'atoms';
import { FormSelect, FormInput, PageFooter } from 'molecules';
import { CancelButton } from 'organisms/CancelButton';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { urlQueryToObj } from 'utils/buildQuery';

const validationSchema = {
	name: yup
		.string()
		.required('Please enter Training Provider Name')
		.min(3, 'Training Provider should have minimum 3 characters')
		.max(50, 'Training Provider should have maximum 50 characters'),
	matchingEligiblity: yup.string().required('Select Matching Algorithm'),
	code: yup
		.string()
		.required('Please enter code')
		.min(5, 'Code should have minimum 5 characters')
		.max(10, 'Code should have maximum 10 characters')
		.matches(/^[a-zA-Z0-9]*$/, {
			message: 'Alphanumeric characters only allowed',
		}),
	advancedCode: yup
		.string()
		.min(5, 'Code should have minimum 5 characters')
		.max(10, 'Code should have maximum 10 characters')
		.matches(/^[a-zA-Z0-9]*$/, {
			message: 'Alphanumeric characters only allowed',
		}),
	meta: yup.object().shape({
		numberOfFreeCredits: yup
			.string()
			.required('please enter free credits')
			.matches(/^[0-9]*$/, {
				message: 'Numbers only allowed',
			}),
	}),
};

interface SchoolFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const SchoolForm: FC<SchoolFormProps> = ({
	onSubmit,
	defaultValue = null,
}: SchoolFormProps) => {
	let query: any = urlQueryToObj(window.location.search);

	const [initialValue, setInitialValue]: any = useState({
		name: '',
		matchingEligiblity: '1',
		code: '',
		meta: {
			numberOfFreeCredits: undefined,
		},
	});

	useEffect(() => {
		if (defaultValue?._id) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				matchingEligiblity: defaultValue?.matchingEligiblity ? '1' : '0',
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues, actions) => {
				onSubmitHandler({
					...formValues,
					matchingEligiblity: Number(formValues?.matchingEligiblity),
					// meta: {
					// 	numberOfFreeCredits: Number(formValues?.numberOfFreeCredits),
					// },
					//matchingEligiblity: formValues.matchingEligiblity === '1',
				});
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
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p={{ xs: '15px', sm: '32px' }}
						mb="6rem"
					>
						<FormInput
							label="Training Provider Name"
							name="name"
							placeholder="Training Provider Name"
						/>
						<FormSelect
							name="matchingEligiblity"
							label="Is the Training Provider eligible for matching algorithm?"
							placeholder="Select"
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

						<FormInput
							label="Code"
							name="code"
							placeholder="Code"
							maxLength={10}
							// onChange={(e) => {
							// 	if (e.target.value) {
							// 		setInitialValue('code', e.target.value?.toUpperCase());
							// 	} else {
							// 		setInitialValue('code', '');
							// 	}
							// }}
						/>

						<FormInput
							label="Advanced Coach Code"
							name="advancedCode"
							placeholder="Advanced Coach Code"
							maxLength={10}
						/>

						<FormInput
							label="Number of allowed free credits"
							name="meta.numberOfFreeCredits"
							placeholder="Credits"
						/>
					</Grid>

					<PageFooter isForm={true}>
						<Button px="30px" type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add Training Provider'}
						</Button>
						<CancelButton url="/admin/schools" />
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

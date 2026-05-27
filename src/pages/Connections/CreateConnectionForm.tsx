import { FC, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Flex, Grid } from 'atoms';
import { FormSelect } from 'molecules/FormSelect';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

const validationSchema = yup.object().shape({
	coach: yup.string().required('Coach is required'),
	coachee: yup.string().required('Coachee is required'),
});

interface SchoolFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	usersList?: any;
}

export const CreateConnectionForm: FC<SchoolFormProps> = ({
	onSubmit,
	defaultValue = null,
	usersList,
}: SchoolFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		coach: undefined,
		coachee: undefined,
		status: 'active',
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={onSubmitHandler}
			enableReinitialize
			validationSchema={validationSchema}
		>
			{() => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="32px"
					>
						<FormSelect
							name="coach"
							label="Select a coach"
							placeholder="Select a coach"
							options={usersList
								?.map((x: any) => ({
									label: `${x?.firstName || 'N/A'} ${x?.lastName || 'N/A'}`,
									value: x?._id,
								}))
								.filter((y: any) => y?.preference?.coach !== null)}
							mb="3.5rem"
						/>

						<FormSelect
							name="coachee"
							label="Select a coachee"
							placeholder="Select a coachee"
							options={usersList
								?.map((x: any) => ({
									label: `${x?.firstName || 'N/A'} ${x?.lastName || 'N/A'}`,
									value: x?._id,
								}))
								.filter((y: any) => y?.preference?.coachee !== null)}
						/>
					</Grid>
					<Flex
						alignItems="center"
						flexDirection="row"
						paddingY="30px"
						gridGap="16px"
						position="fixed"
						bottom="0"
						ml="-48px"
						width="calc(100% - 224px)"
						bg="white.0"
						borderTop="1px solid #E5E7EB"
						px="48px"
					>
						{' '}
						<Button>Create Connection</Button>
						<Link to="/admin/connections">
							<Button variant="secondary">Cancel</Button>
						</Link>
					</Flex>
				</Form>
			)}
		</Formik>
	);
};

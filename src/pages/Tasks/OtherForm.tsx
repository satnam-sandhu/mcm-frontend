import { FC, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';
import moment from 'moment';

import { Button, Checkbox, Icon, Grid, Text } from 'atoms';

import { FormInput, FormSelect, FormDatePicker, PageFooter } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { disablePastDtCurrent } from 'helpers/date-helpers';
import useAuth from 'pages/Auth/context/Authentication';

import { TASK_STATUS, TASK_TYPES } from 'typings/enums/users';

const validationSchema = {
	title: yup.string().trim().required('Name is required').min(3).max(50),
	assignee: yup.string().required('Assignee is required'),
	dueDate: yup.string().nullable().required('Due date is required'),
};

interface OtherFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	resourceId?: any;
	usersList?: any;
}

export const OtherForm: FC<OtherFormProps> = ({
	onSubmit,
	defaultValue = null,
	usersList,
}: OtherFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		title: '',
		remainderRequired: false,
		dueDate: undefined,
		assignee: undefined,
		meta: {
			coacheeNotes: undefined,
			remainderRequired: false,
		},
	});

	const {
		state: { user },
	} = useAuth();

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				assignee: defaultValue?.assignee?._id,
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				let newVal = {
					...values,
					type: TASK_TYPES.OTHER,
					status: TASK_STATUS.TO_DO,
					assignor: user?._id,
				};
				if (newVal.resources) delete newVal.resources;
				onSubmitHandler(newVal);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ values, setFieldValue, isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="0 32px 32px"
					>
						<FormInput label="Title" name="title" placeholder="" />
						<FormSelect
							name="assignee"
							label="Assign to"
							placeholder="Select an assignee"
							options={
								usersList?.map((x: any, key: any) => ({
									label: `${x?.firstName || 'N/A'} ${x?.lastName || ''}`,
									value: x?._id,
								})) || []
							}
							showSearch={true}
							disabled={defaultValue?._id}
						/>
						<FormDatePicker
							placeholder="Select a date"
							label="Due date"
							name="dueDate"
							defaultValue={
								defaultValue?.dueDate ? moment(defaultValue?.dueDate) : undefined
							}
							disabledDate={disablePastDtCurrent}
						/>

						<FormInput
							type="textarea"
							label="Notes to coachee (shared with recipient)"
							//name="template.notes"
							name="meta.coacheeNotes"
							placeholder=""
							showOptional={true}
							onChange={({ target: { value } }: any) => {
								setFieldValue('meta.coacheeNotes', value);
							}}
						/>

						<Checkbox
							activeColor="secondary.50"
							size={20}
							checked={values?.meta?.remainderRequired}
							onChange={() => {
								setFieldValue(
									'meta.remainderRequired',
									!values?.meta?.remainderRequired
								);
							}}
						>
							<Text fontSize="16px" mr="1.6rem">
								Send reminder notifications
							</Text>
							<Icon name="info" width="16px" />
						</Checkbox>
					</Grid>
					<PageFooter isForm={true}>
						{' '}
						<Button type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save' : 'Assign'} Task
						</Button>
						<Link
							to={
								user?._id === values?.assignees
									? '/coach/tasks'
									: '/coach/tasks/assigned-tasks'
							}
						>
							<Button variant="secondary">Cancel</Button>
						</Link>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

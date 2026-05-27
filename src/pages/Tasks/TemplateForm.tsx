import { Form, Formik } from 'formik';
import moment from 'moment';
import { FC, useEffect, useState } from 'react';
//import { Link } from 'react-router-dom';
import * as yup from 'yup';

import { Button, Grid } from 'atoms';
import { disablePastDtCurrent } from 'helpers/date-helpers';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { FormDatePicker, FormInput, FormSelect, PageFooter } from 'molecules';
import { CancelButton } from 'organisms/CancelButton';

import { TASK_STATUS } from 'typings/enums/users';

const validationSchema = {
	resource: yup.string().required('Resource is required'),
	assignee: yup.string().required('Assignee is required'),
	dueDate: yup.string().nullable().required('Due date is required'),
	meta: yup.object().shape({
		coacheeNotes: yup
			.string()
			.min(1, 'Minimum 1 character to Maximum of 256 characters')
			.max(256, 'Minimum 1 character to Maximum of 256 characters'),
	}),
	// .matches(
	// 	/^[ A-Za-z0-9_@./#&+-]*$/,
	// 	'Notes should accept alphanumeric and special characters'
	// ),
};

interface TemplateFormProps {
	resourcesList: any;
	usersList: any;
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	resourceId?: any;
	user?: any;
}

export const TemplateForm: FC<TemplateFormProps> = ({
	resourcesList,
	usersList,
	onSubmit,
	defaultValue = null,
	resourceId,
	user,
}: TemplateFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		resource: undefined,
		assignee: undefined,
		dueDate: undefined,
		meta: {
			coacheeNotes: undefined,
			remainderRequired: false,
		},
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				assignee: defaultValue?.assignee?._id,
				resource: defaultValue?.resource?._id,
				//notes: defaultValue?.template?.notes,
				dueDate: defaultValue?.dueDate ? defaultValue?.dueDate : undefined,
				// meta: {
				// 	coacheeNotes: undefined,
				// 	remainderRequired: false,
				// },
			});
		}
		if (resourceId) {
			setInitialValue({
				...initialValue,
				resource: resourceId,
				dueDate: undefined,
			});
		}
	}, [defaultValue, resourceId, defaultValue?.dueDate]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				let data = {
					...values,
					status: TASK_STATUS.TO_DO,
					template: {
						notes: values?.notes,
					},
					assignor: user?._id,
				};

				onSubmitHandler(data);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ values, setFieldValue, errors, isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="0 32px 32px"
					>
						<FormSelect
							name="resource"
							label="Resource"
							placeholder="Select a resource"
							//defaultValue={'0'}
							showSearch
							optionFilterProp="children"
							onSearch={(value: string) => {
								console.log('search:', value);
							}}
							filterOption={(input, option: any) =>
								(option?.label ?? '').toLowerCase().includes(input.toLowerCase())
							}
							options={
								resourcesList
									?.filter((x: any) => x?.status === 2)
									.map((x: any, key: any) => ({
										label:
											x?.template?.title ||
											x?.template?.name ||
											x?.name ||
											'N/A',
										value: x?._id,
									})) || []
							}
							disabled={defaultValue?._id}
						/>
						<FormSelect
							name="assignee"
							label="Assignee"
							placeholder="Select an assignee"
							options={
								usersList?.map((x: any, key: any) => ({
									label: `${x?.firstName || 'N/A'} ${x?.lastName || ''}`,
									value: x?._id,
								})) || []
							}
							disabled={defaultValue?._id}
							showSearch={true}
						/>

						<FormDatePicker
							placeholder="Select a date"
							label="Due date"
							name="dueDate"
							allowClear={true}
							disabledDate={disablePastDtCurrent}
							defaultValue={
								defaultValue?.dueDate ? moment(defaultValue?.dueDate) : undefined
							}
							marginBottom="0"
						/>
						<FormInput
							type="textarea"
							label="Notes to coachee (shared with recipient)"
							name="meta.coacheeNotes"
							placeholder=""
							showOptional={true}
							onChange={({ target: { value } }: any) => {
								setFieldValue('meta.coacheeNotes', value);
							}}
						/>
					</Grid>

					<PageFooter isForm={true}>
						<Button type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save' : 'Assign'} Task
						</Button>
						<CancelButton
							url={
								user?._id === values?.assignee
									? '/coach/tasks'
									: '/coach/tasks/assigned-tasks'
							}
						/>
						{/* <Link
							to={
								user?._id === values?.assignee
									? '/coach/tasks'
									: '/coach/tasks/assigned-tasks'
							}
						>
							<Button variant="secondary">Cancel</Button>
						</Link> */}
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

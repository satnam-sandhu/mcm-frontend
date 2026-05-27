import { FC, useState, useEffect } from 'react';
import * as yup from 'yup';
import { Form, Formik } from 'formik';
import _ from 'lodash';
import { toast as message } from 'react-toastify';

import { Button, Grid, Flex, Text, QuillEditor } from 'atoms';
import { CancelButton } from 'organisms/CancelButton';
import { AskConfirmation, FormInput, FormSelect, PageFooter } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { RESOURCE_TYPES, RESOURCE_STATUS } from 'typings/enums/users';

const validationSchema = {
	template: yup.object().shape({
		title: yup
			.string()
			.trim()
			.required('Title is required')
			.min(1, 'Minimum 1 is required')
			.max(250, 'Maximum 250 characters allowed'),
		description: yup
			.string()
			.trim()
			.min(1, 'Minimum 1 is required')
			.max(1024, 'Maximum 1024 characters allowed'),
	}),
};

interface JournalingFormProps {
	schoolsList?: any;
	userType?: string;
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const JournalingForm: FC<JournalingFormProps> = ({
	schoolsList,
	userType,
	onSubmit,
	defaultValue = null,
}: JournalingFormProps) => {
	const [initialValue, setInitialValue]: any = useState({
		template: {
			title: undefined,
			description: '',
		},
		schools: [],
		source: '',
	});

	const [askConfirmation, setAskConfirmation] = useState<boolean>(false);
	const [isPublish, setIsPublish] = useState<boolean>(false);
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				schools: defaultValue?.schools?.map((x: any) => x?._id || x) || [],
			});
		}
	}, [defaultValue]);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, actions) => {
				onSubmitHandler({
					...values,
					type: RESOURCE_TYPES.JOURNALING,
					status: isPublish ? RESOURCE_STATUS.PUBLISHED : RESOURCE_STATUS.DRAFT,
					//status: 'active',
					schools: values?.schools,
					source: values?.source,
					template: {
						...values?.template,
					},
				});
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ setFieldValue, validateForm, submitForm, values, setSubmitting, isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="0 32px 32px"
					>
						<FormInput label="Title" name="template.title" placeholder="Title" />
						{/* 
						<FormInput
							type="textarea"
							label="Description"
							name="template.description"
							placeholder="Add a description"
							showOptional={true}
							onChange={({ target: { value } }: any) => {
								setFieldValue('template.description', value);
							}}
						/> */}
						<Flex justifyContent="space-between">
							<Text fontFamily="semibold" fontSize="16px" lineHeight="145.9%">
								Description
							</Text>
						</Flex>
						<QuillEditor
							id="qe2"
							initialContent={
								defaultValue?._id && defaultValue?.template?.description
									? defaultValue?.template?.description
									: ''
							}
							placeholder="Add a description..."
							isExternalAttachment={false}
							allowImageUpload={true}
							onContentChange={(value) => {
								setFieldValue('template.description', value);
							}}
						/>

						<FormSelect
							mode={'multiple'}
							name="schools"
							label="Training Provider"
							mt="3rem"
							showSearch={true}
							options={
								schoolsList?.map((x: any, key: any) => ({
									label: x?.name,
									value: x?._id,
								})) || []
							}
							showOptional
						/>

						<FormInput
							type="textarea"
							label="Source"
							name="source"
							placeholder="Source"
							showOptional={true}
							onChange={({ target: { value } }: any) => {
								setFieldValue('source', value);
							}}
						/>

						<Text>Add a source that you’d like to credit for this resource</Text>
					</Grid>
					<PageFooter isForm={true}>
						{(!defaultValue?._id || defaultValue?.status === 'draft') && (
							<Button
								type="button"
								onClick={(e) => {
									e.preventDefault();
									validateForm().then((res) => {
										let newvalues = {
											...values,
											schools: values?.schools,
											type: RESOURCE_TYPES.JOURNALING,
											status: RESOURCE_STATUS.DRAFT,
											template: {
												...values?.template,
											},
										};

										if (_.isEmpty(res)) {
											onSubmitHandler(newvalues);
											setTimeout(() => {
												setSubmitting(false);
											}, 500);
										} else {
											setTimeout(() => {
												//setErrors(res);
												submitForm();
												message.error('Enter required fields');
											}, 500);
										}
									});
								}}
							>
								Save as draft
							</Button>
						)}
						<Button
							type="button"
							onClick={(e) => {
								e.preventDefault();
								validateForm().then((res) => {
									setIsPublish(true);
									if (_.isEmpty(res)) {
										setAskConfirmation(true);
									} else {
										submitForm();
										// setTimeout(() => {
										// 	setErrors(res);
										// 	submitForm();
										// 	message.error('Enter required fields');
										// }, 500);
									}
								});
							}}
						>
							Publish
						</Button>
						<CancelButton url={`/${userType}/resources`} />
						<AskConfirmation
							title="Confirmation"
							message={`Are you sure you want to publish?`}
							visible={askConfirmation}
							onClose={() => {
								//setActionAlert(false);
								//setUserDetails('');
							}}
							onConfirm={() => {
								setAskConfirmation(false);
								validateForm().then((res) => {
									let newvalues = {
										...values,
										type: RESOURCE_TYPES.JOURNALING,
										status: RESOURCE_STATUS.DRAFT,
										template: {
											...values?.template,
										},
									};

									if (_.isEmpty(res)) {
										onSubmitHandler(newvalues);
										setTimeout(() => {
											setSubmitting(false);
										}, 500);
									} else {
										// setTimeout(() => {
										// 	setErrors(res);
										// 	submitForm();
										// 	message.error('Enter required fields');
										// }, 500);
									}
								});
							}}
							onOk={() => {
								setAskConfirmation(false);
								submitForm();
							}}
							onConfirmText="No"
							onOkText="Yes"
							showDeleteIcon={false}
						/>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

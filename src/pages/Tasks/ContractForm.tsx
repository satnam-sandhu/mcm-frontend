import { FC, useEffect, useState } from 'react';
import { FieldArray, Form, Formik } from 'formik';
import moment from 'moment';
import { toast as message } from 'react-toastify';
import * as yup from 'yup';
import { isEmpty } from 'lodash';

import { Box, Button, Grid, Icon, Text, Flex } from 'atoms';
import { CancelButton } from 'organisms/CancelButton';
import { FormDatePicker, FormInput, FormSelect, PageFooter } from 'molecules';

import { disablePastDtCurrent } from 'helpers/date-helpers';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { RESOURCE_STATUS, TASK_STATUS, TASK_TYPES } from 'typings/enums/users';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { ASSET_ENDPOINT } from 'settings/constants';
import { base64 } from 'utils/helpers';

export function createYupSchema(schema: any, config: any) {
	const { id, validationType, validations = [] } = config;
	if (!yup[validationType]) {
		return schema;
	}

	let validator = yup[validationType]();
	validations.forEach((validation: any) => {
		const { params, type } = validation;
		if (!validator[type]) {
			return;
		}
		validator = validator[type](...params);
	});
	schema[id] = validator;
	return schema;
}

export const validationSchema = (inputs: any, userType: string) => {
	const yepSchema = inputs?.reduce(createYupSchema, {});

	if (userType === 'coach') {
		return yup.object().shape({
			resource: yup.string().required('Resource is required'),
			assignee: yup.string().required('Assignee is required'),
			dueDate: yup.string().nullable().required('Date is required'),
			inputs: yup.object().shape(yepSchema),
			template: yup.object().shape({
				from_date: yup
					.date()
					.required('Estimated start date is required')
					.typeError('Start date must be a valid date'),
				to_date: yup
					.date()
					.required('Estimated End date is required')
					.typeError('End date must be a valid date')
					.min(yup.ref('from_date'), 'End date cannot be before start date'),
				engagementType: yup.string().required('Engagement type is required'),
				sessionMode: yup.string().required('Session mode is required'),
				whereText: yup.string().required('Session location is required'),
				sessionAddress: yup.string().when('sessionMode', (sessionMode, schema) => {
					if (sessionMode === 'Face to Face') return schema.required('Address is required');
					return schema;
				}),
				// desiredOutcomes: yup
				// 	.array()
				// 	.of(
				// 		yup.object().shape({
				// 			areas: yup.string().required('Required'),
				// 			outcome: yup.string().required('Required'),
				// 		})
				// 	)
				// 	.required('Must have desired outcomes')
				// 	.min(1, 'Minimum of desired outcomes'),
			}),
		});
	} else {
		return yup.object().shape({
			resource: yup.string().required('Resource is required'),
			assignee: yup.string().required('Assignee is required'),
			dueDate: yup.string().nullable().required('Date is required'),
		});
	}
};

interface ContractFormProps {
	defaultValue: any;
	usersList: any;
	resourcesList: any;
	user: any;
	userType: any;
	resourceId?: any;
	TopicsComportableOptions?: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const ContractForm: FC<ContractFormProps> = ({
	onSubmit,
	usersList,
	resourcesList,
	user,
	resourceId,
	userType,
	defaultValue = null,
	TopicsComportableOptions,
}: ContractFormProps) => {
	const location = useLocationQuery();

	const [initialValue, setInitialValue]: any = useState({
		resource: '',
		assignee: '',
		date: undefined,
		inputs: [],
		meta: {
			coacheeNotes: undefined,
			remainderRequired: false,
		},
		template: {
			sessionMode: undefined,
			whereText: undefined,
			sessionAddress: undefined,
			engagementType: undefined,
			desiredOutcomes: [{ areas: undefined, outcome: undefined }],
			from_date: undefined,
			to_date: undefined,
		},
	});

	const [selectedResource, setSelectedResource] = useState<any>();
	const [agreementNo, setAgreementNo] = useState<any>();
	const [formfields, setFormFields] = useState([]);

	const [sessionPackage, setSessionPackage] = useState<any>();

	useEffect(() => {
		if (userType === 'coach' && defaultValue) {
			let fields = defaultValue?.template?.inputs?.filter(
				(x: any) => !(x?.id === 'coachee_sign' || x?.id === 'coachee_date')
			);

			setFormFields(fields);
		}
	}, [defaultValue]);

	useEffect(() => {
		if (userType === 'coach' && selectedResource) {
			let fields = selectedResource?.template?.inputs?.filter(
				(x: any) => !(x?.id === 'coachee_sign' || x?.id === 'coachee_date')
			);

			setFormFields(fields);
		}
	}, [selectedResource]);

	useEffect(() => {
		if (defaultValue) {
			let inputs: any = {};
			defaultValue?.template?.inputs?.forEach((item: any) => {
				inputs[item.id] = item.value || undefined;
			});

			if (!inputs?.coach_date) {
				inputs.coach_date = `${moment().format('YYYY-MM-DDTHH:mm:ss')}`;
			}

			if (!inputs?.coach) {
				inputs['coach'] = `${user?.firstName} ${user?.lastName}`;
			}

			setInitialValue({
				...initialValue,
				...defaultValue,
				assignee: defaultValue?.assignee?._id,
				resource: defaultValue?.resource?._id || resourceId,
				dueDate: defaultValue?.dueDate ? defaultValue?.dueDate : undefined,
				inputs,
			});
			//setAgreementNo(defaultValue?.template?.agreementNo);

			let findSelectedObj = resourcesList?.find((x: any) => x?._id === resourceId);
			setSelectedResource(findSelectedObj);

			setAgreementNo(2);
		} else if (resourceId) {
			setInitialValue({
				...initialValue,
				resource: resourceId,
				dueDate: undefined,
			});

			let findSelectedObj = resourcesList?.find((x: any) => x?._id === resourceId);
			setSelectedResource(findSelectedObj);
			//setAgreementNo(defaultValue?.template?.agreementNo);
			setAgreementNo(2);
		}
	}, [defaultValue, resourceId, resourcesList]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	let url: any = location?.previousPage ? location?.previousPage : '/coach/tasks';

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues: any, actions) => {
				let inputs = formfields?.map(
					(x: any) => (x = { ...x, value: formValues?.inputs[x.id] })
				);

				let coacheeSigned = defaultValue?.template?.inputs?.find(
					(x: any) => x.id === 'coachee_sign'
				)?.value;

				let newData: any;
				if (coacheeSigned) {
					let coacheedetails = defaultValue?.template?.inputs.filter(
						(x: any) => x.id === 'coachee_sign' || x.id === 'coachee_date'
					);

					newData = {
						...formValues,
						type: TASK_TYPES.CONTRACT,
						status: TASK_STATUS.SIGNED_AND_COMPLETED,
						template: {
							...formValues?.template,
							inputs: inputs,
							...(formValues?.template?.desiredOutcomes?.length > 0 && {
								desiredOutcomes: formValues?.template?.desiredOutcomes,
							}),
							...(sessionPackage && {
								sessionPackage,
							}),
						},
					};
				} else {
					newData = {
						...formValues,
						type: TASK_TYPES.CONTRACT,
						status: TASK_STATUS.TO_DO,
						template: {
							...formValues?.template,
							inputs,
							...(formValues?.template?.desiredOutcomes?.length > 0 && {
								desiredOutcomes: formValues?.template?.desiredOutcomes,
							}),
							...(sessionPackage && {
								sessionPackage,
							}),
						},
					};
				}

				// Need to uncomment
				onSubmitHandler({ ...newData, assignor: user._id });
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={validationSchema(formfields, 'coach')}
		>
			{({
				values,
				errors,
				validateForm,
				setFieldValue,
				submitForm,
				setErrors,
				isSubmitting,
			}) => (
				<Form>
					<Grid
						gridTemplateColumns="100%"
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="0 32px 32px"
					>
						<Box>
							<FormSelect
								name="resource"
								label="Resource"
								placeholder="Select a resource"
								defaultValue={'0'}
								showSearch
								optionFilterProp="children"
								onSearch={(value: string) => {
									console.log('search:', value);
								}}
								filterOption={(input, option: any) =>
									(option?.label ?? '')
										.toLowerCase()
										.includes(input.toLowerCase())
								}
								options={
									resourcesList
										?.filter(
											(x: any) => x?.status === RESOURCE_STATUS.PUBLISHED
										)
										.map((x: any, key: any) => ({
											label:
												x?.template?.title ||
												x?.template?.name ||
												x?.name ||
												'N/A',
											value: x?._id,
										})) || []
								}
								onChangeCustom={(e: any) => {
									let findSelectedObj = resourcesList?.find(
										(x: any) => x?._id === e
									);
									setSelectedResource(findSelectedObj);

									let inputs: any = {};
									findSelectedObj?.template?.inputs?.forEach((item: any) => {
										inputs[item.id] = item.value || '';
									});

									if (!inputs?.coach) {
										inputs['coach'] = `${user?.firstName} ${user?.lastName}`;
									}

									if (!inputs?.coach_date) {
										inputs['coach_date'] = `${moment().format(
											'YYYY-MM-DDTHH:mm:ss'
										)}`;
									}

									setFieldValue('inputs', inputs);

									setAgreementNo(2);
									//setAgreementNo(findSelectedObj?.template?.agreementNo);
								}}
								onClear={() => {
									setFieldValue('inputs', {});
								}}
								allowClear={true}
								disabled={defaultValue?._id}
							/>
							{selectedResource?.template?.attachments?.[0] && (
								<a
									href={`${ASSET_ENDPOINT}${selectedResource?.template?.attachments?.[0]}`}
									target="_blank"
									rel="noreferrer"
								>
									<Text
										fontFamily="semibold"
										color="secondary.50"
										cursor="pointer"
									>
										View agreement content (complete the fields below to update)
									</Text>
								</a>
							)}
						</Box>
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
							onChangeCustom={(e: any) => {
								let findSelectedObj = usersList?.find((x: any) => x?._id === e);
								if (findSelectedObj?.sessionPackage) {
									setSessionPackage(findSelectedObj?.sessionPackage);
								} else {
									setSessionPackage(null);
								}
							}}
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

						<Box bg="grey.200" height="1px" mb="1.4rem" />

						{(agreementNo === 2 ||
							defaultValue?.resource?.template?.agreementNo === 2) && (
							<>
								<FormDatePicker
									placeholder="Estimated start date"
									label="Estimated start date"
									name="template.from_date"
									allowClear={true}
									disabledDate={disablePastDtCurrent}
									defaultValue={
										defaultValue?.template?.from_date
											? moment(defaultValue?.template?.from_date)
											: undefined
									}
									marginBottom="0"
								/>

								<FormDatePicker
									placeholder="Estimated end date"
									label="Estimated end date"
									name="template.to_date"
									allowClear={true}
									disabledDate={disablePastDtCurrent}
									defaultValue={
										defaultValue?.template?.to_date
											? moment(defaultValue?.template?.to_date)
											: undefined
									}
									marginBottom="0"
								/>

								<FormSelect
									name={`template.engagementType`}
									label={'Type of engagement'}
									options={[
										{
											label: '1:1',
											value: '1:1',
										},
										{
											label: 'Group',
											value: 'group',
										},
										{
											label: 'Other',
											value: 'other',
										},
									]}
									showSearch={true}
									//disabled={defaultValue?._id}
								/>

								<FormSelect
									name={'template.sessionMode'}
									label={'Where will the session be held'}
									options={[
										{
											label: 'Face to Face',
											value: 'Face to Face',
										},
										{
											label: 'Remote',
											value: 'Remote',
										},
										{
											label: 'Hybrid',
											value: 'Hybrid',
										},
									]}
									showSearch={true}
									//disabled={defaultValue?._id}
									onChangeCustom={(val: any) => {
										if (val === 'Remote') {
											setFieldValue('template.whereText', 'Remotely');
											setFieldValue('template.sessionAddress', '');
										}
										if (val === 'Hybrid') {
											setFieldValue('template.whereText', 'both remote and Face to Face');
											setFieldValue('template.sessionAddress', '');
										}
										if (val === 'Face to Face') {
											setFieldValue(
												'template.whereText',
												'via the Face to Face - A convenient place of our choosing'
											);
											setFieldValue(
												'template.sessionAddress',
												'A convenient place of our choosing'
											);
										}
									}}
								/>

							{values?.template.sessionMode === 'Face to Face' && (
								<FormInput
									type="textarea"
									label={'Address'}
									name={'template.sessionAddress'}
									minHeight={'40px'}
									onChange={(e: any) => {
										setFieldValue('template.sessionAddress', e.target.value);
										setFieldValue(
											'template.whereText',
											`via the Face to Face - ${e.target.value}`
										);
									}}
								/>
							)}

								<FieldArray
									name="template.desiredOutcomes"
									render={(arrayHelpers: any) => (
										<>
											<Box>
												{values?.template?.desiredOutcomes?.map(
													(x: any, index: number) => {
														return (
															<Box key={`contacts${index}`}>
																<Text
																	fontSize="12px"
																	lineHeight="165%"
																>
																	{x?.name}
																</Text>

																{index > 0 && (
																	<Box
																		height="1px"
																		my="2rem"
																		bg="grey.100"
																	></Box>
																)}

																<Box
																	gridGap={'1rem'}
																	// display={{
																	// 	xs: 'block',
																	// 	sm: 'flex',
																	// }}
																	display={'block'}
																	justifyContent={{
																		xs: 'unset',
																		sm: 'space-between',
																	}}
																>
																	<Box
																		width={{
																			xs: '100%',
																			sm: '60%',
																		}}
																	>
																		<FormSelect
																			//name="areas"
																			name={`template.desiredOutcomes.${index}.areas`}
																			label="Key focus areas"
																			placeholder="Select an area"
																			options={
																				TopicsComportableOptions?.map(
																					(
																						x: any,
																						key: any
																					) => ({
																						label: `${
																							x?.name ||
																							'N/A'
																						}`,
																						value: x?._id,
																					})
																				) || []
																			}
																			showSearch={true}
																			//disabled={defaultValue?._id}
																		/>
																	</Box>
																	<Box
																		width={{
																			xs: '100%',
																			sm: '60%',
																		}}
																	>
																		<FormInput
																			type="textarea"
																			label="Desired outcomes"
																			name={`template.desiredOutcomes.${index}.outcome`}
																			onChange={({
																				target: { value },
																			}) => {
																				setFieldValue(
																					`template.desiredOutcomes.${index}.outcome`,
																					value
																				);
																			}}
																		/>
																	</Box>

																	{values?.template
																		?.desiredOutcomes
																		?.length !== 1 && (
																		<Box
																			width={{
																				xs: '100%',
																				sm: '20%',
																			}}
																		>
																			<Button
																				mt={{
																					xs: '1rem',
																					//sm: '3.1rem',
																				}}
																				type="button"
																				variant="secondary"
																				px="30px"
																				width="fit-content"
																				//ml="1rem"
																				onClick={() => {
																					arrayHelpers.remove(
																						index
																					);
																				}}
																			>
																				<Flex>
																					<Icon
																						name="deleteIcon"
																						width="1.3rem"
																						mr="1.3rem"
																						fill="#0F172A"
																					/>{' '}
																					Remove
																				</Flex>{' '}
																			</Button>
																		</Box>
																	)}
																</Box>
																{values?.template?.desiredOutcomes
																	?.length ===
																	index + 1 && (
																	<Button
																		mt="2rem"
																		type="button"
																		variant="secondary"
																		px="30px"
																		width="fit-content"
																		onClick={() =>
																			arrayHelpers.insert(
																				index + 1,
																				{
																					areas: '',
																					outcome: '',
																				}
																			)
																		} // insert an empty string at a position
																	>
																		<Flex>
																			<Icon
																				name="plus"
																				width="1.3rem"
																				mr="1.3rem"
																				fill="#0F172A"
																			/>{' '}
																			Add Additional Area
																		</Flex>{' '}
																	</Button>
																)}
															</Box>
														);
													}
												)}
											</Box>
										</>
									)}
								></FieldArray>
								<Box height="1px" my="2rem" bg="grey.100"></Box>
							</>
						)}

						<FieldArray
							name="inputs"
							render={(arrayHelpers: any) => (
								<Grid gridRowGap={'0.8rem'}>
									{formfields?.map((x: any, index: number) => {
										let dateval = defaultValue?.template?.inputs?.find(
											(y: any) => y?.id === x?.id
										)?.value;
										if (
											!dateval &&
											x?.type === 'date' &&
											x?.id === 'coach_date'
										) {
											dateval = `${moment().format('YYYY-MM-DDTHH:mm:ss')}`;
										}
										return (
											<Box key={`contracts${index}`}>
												{x?.type === 'date' && (
													<>
														<FormDatePicker
															label={x?.label}
															name={`inputs.${x?.id}`}
															onChangeCustom={(e: any) => {
																setFieldValue(`inputs.${x?.id}`, e);
															}}
															disabledDate={disablePastDtCurrent}
															defaultValue={
																dateval
																	? moment(dateval)
																	: undefined
															}
															marginBottom="0"
														/>
													</>
												)}
												{x?.type === 'text' && (
													<FormInput
														label={x?.label}
														name={`inputs.${x?.id}`}
														fontFamily={
															x?.id === 'coach_sign' ||
															x?.id === 'coachee_sign'
																? 'Handlee-Regular!important'
																: 'unset'
														}
														className={
															x?.id === 'coach_sign' ||
															x?.id === 'coachee_sign'
																? 'sign-input-field'
																: ''
														}
														disabled={x?.id === 'coach'}
														autoComplete="off"
													/>
												)}
												{x?.type === 'textarea' && (
													<FormInput
														type="textarea"
														label={x?.label}
														name={`inputs.${x?.id}`}
														onChange={({ target: { value } }) => {
															setFieldValue(`inputs.${x?.id}`, value);
														}}
													/>
												)}

												{x?.type === 'select' &&
													x?.id === 'sessionMode' && (
														<FormSelect
															name={`inputs.${x?.id}`}
															label={x?.label}
															//placeholder="Select an area"
															options={[
																{
																	label: 'Face to Face',
																	value: 'Face to Face',
																},
																{
																	label: 'Remote',
																	value: 'Remote',
																},
																{
																	label: 'Hybrid',
																	value: 'Hybrid',
																},
															]}
															showSearch={true}
															disabled={defaultValue?._id}
														/>
													)}
											</Box>
										);
									})}
								</Grid>
							)}
						></FieldArray>

						<Box bg="grey.200" height="1px" mb="1.4rem" />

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

						{/* <Checkbox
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
						</Checkbox> */}
					</Grid>
					<PageFooter isForm={true}>
						{' '}
						<Button
							type="submit"
							disabled={isSubmitting}
							//paddingX={{ xs: '5px!important', sm: 'unset' }}
						>
							Assign task
						</Button>
						{/* <Link to={url}>
							<Button variant="secondary">Cancel</Button>
						</Link> */}
						<CancelButton url={`/${userType}/tasks`} />
						<Button
							onClick={(e) => {
								e.preventDefault();
								validateForm().then((res: any) => {
									let newvalues = {
										...values,
										template: {
											...values?.template,
										},
									};

									if (isEmpty(res)) {
										window.open(
											`/${userType}/tasks/preview?values=${base64.encode(
												JSON.stringify({
													...newvalues,
												})
											)}`,
											'_blank',
											'noopener,noreferrer'
										);
									} else {
										setTimeout(() => {
											setErrors(res);
											submitForm();
											message.error('Enter required fields');
										}, 500);
									}
								});
							}}
						>
							Preview
						</Button>
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

import { FC, useState, useEffect } from 'react';
import { Form, Formik, FieldArray } from 'formik';
import { toast as message } from 'react-toastify';
import moment from 'moment';
import styled from 'styled-components';
import parse from 'html-react-parser';

import { Box, Text, Flex, Button } from 'atoms';
import { TextEditor, FormDatePicker } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { disablePastDtCurrent } from 'helpers/date-helpers';
import { Linkify } from 'utils/helpers';
import { formatDate } from 'helpers/date-helpers';
import { EnumKeyFromValue, TASK_TYPES, TASK_STATUS, UserType } from 'typings/enums/users';

export const StyledDatePicker = styled(FormDatePicker)`
	> label {
		display: none;
	}
	.ant-picker.mcp-date-picker-style {
		display: none !important;
		font-family: Archivo-Bold !important;
	}
	.ant-picker-input input {
		font-family: Archivo-Bold !important;
	}
	.ant-picker-input input:focus {
		font-family: Archivo-Bold !important;
		font-size: 2.262rem !important;
	}
	&.ant-picker-focused {
		box-shadow: unset !important;
	}
	.ant-picker-suffix {
		display: none !important;
	}
`;

interface SchoolFormProps {
	defaultValue: any;
	userType?: any;
	loggedUser?: any;
	currentTask?: any;
	onSubmit?: (values: any) => void | Promise<void>;
	setEntries?: any;
}

export const TaskEntriesDetails: FC<SchoolFormProps> = ({
	defaultValue = null,
	loggedUser,
	currentTask,
	onSubmit,
	setEntries,
	userType,
}: SchoolFormProps) => {
	const [initialValue, setInitialValue]: any = useState({});

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	return (
		<Box mb="15rem">
			<Box>
				<Formik
					initialValues={{
						...initialValue,
					}}
					onSubmit={() => {}}
					enableReinitialize
				>
					{({ values, setFieldValue }) => (
						<Form>
							<FieldArray
								name={'entries'}
								render={(arrayHelpers: any) => (
									<>
										<Box>
											{values?.entries?.map((x: any, index: number) => {
												let currentDate =
													moment().format('YYYY-MM-DDTHH:mm:ss');

												if (x?.isNew || x?.edit) {
													return (
														<Box
															background="white.0"
															borderRadius="0.5rem"
															boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
															p="32px"
															mb="3.2rem"
														>
															<Flex
																pb="2rem"
																justifyContent={'space-between'}
																fontSize={'h5'}
															>
																<Box width="30%" mb="1rem">
																	<Text
																		fontFamily="Archivo-Bold"
																		fontSize="h4"
																	>
																		<StyledDatePicker
																			placeholder="Select a date"
																			label="Estimated start date"
																			name={`entries.${index}.date`}
																			marginBottom="0"
																			labelSpace="-10px"
																			labelHide={true}
																			format="DD/MM/YYYY"
																			disabledDate={
																				disablePastDtCurrent
																			}
																			className="diaries-datepicker"
																			suffixIcon={''}
																			defaultValue={
																				values?.entries[
																					index
																				]?.date
																					? moment(
																							values
																								?.entries[
																								index
																							]?.date,
																							'DD/MM/YYYY'
																					  )
																					: undefined
																			}
																			onChangeDate={(
																				val: any
																			) => {
																				setFieldValue(
																					`entries.${index}.date`,
																					moment(
																						val
																					).format(
																						'DD/MM/YYYY'
																					)
																				);
																			}}
																		/>
																	</Text>
																</Box>
																<Flex
																	style={{ gap: '8px' }}
																	alignItems="center"
																>
																	<Text fontSize={'14px'}>
																		{values?.entries?.[index]
																			?.status ===
																			'completed' ||
																		values?.entries?.[index]
																			?.status === 'shared'
																			? 'Shared'
																			: 'Not Shared'}
																	</Text>

																	<Button
																		variant="secondary"
																		className="xs"
																		onClick={() => {
																			let oldList =
																				values?.entries;
																			let oldObj =
																				oldList[index];

																			if (
																				oldObj?.entry ===
																					'' ||
																				oldObj?.entry ===
																					undefined
																			) {
																				delete oldList[
																					index
																				];
																			} else if (
																				oldObj?.isNew
																			) {
																				delete oldList[
																					index
																				];
																			} else {
																				oldList[index] = {
																					...oldObj,
																					edit: false,
																				};
																			}

																			setEntries(oldList);
																		}}
																	>
																		Cancel
																	</Button>
																	{!(
																		currentTask?.status ===
																			TASK_STATUS.COMPLETED ||
																		currentTask?.status ===
																			TASK_STATUS.SHARED
																	) && (
																		<Button
																			variant="secondary"
																			className="xs"
																			onClick={() => {
																				let oldList =
																					values?.entries;
																				let oldObj =
																					oldList[index];

																				if (
																					oldObj?.date &&
																					oldObj
																						?.actualText
																						?.length > 0
																				) {
																					oldObj.entry =
																						oldObj.newentry;

																					delete oldObj.newentry;
																					delete oldObj.isNew;
																					delete oldObj.edit;

																					oldList[index] =
																						{
																							...oldObj,
																							status:
																								currentTask?.status ===
																								'completed'
																									? 'completed'
																									: 'draft',
																							createdBy:
																								loggedUser?._id,
																						};
																					onSubmitHandler(
																						{
																							entries:
																								oldList,
																							status: TASK_STATUS.IN_PROGRESS,
																						}
																					);
																				} else {
																					message.error(
																						'Date & Content is required'
																					);
																				}
																			}}
																		>
																			Save as draft
																		</Button>
																	)}
																	<Button
																		className="xs"
																		onClick={() => {
																			let oldList =
																				values?.entries;
																			let oldObj =
																				oldList[index];

																			if (
																				oldObj?.date &&
																				oldObj?.actualText
																					?.length > 0
																			) {
																				oldObj.entry =
																					oldObj.newentry;

																				delete oldObj.newentry;
																				delete oldObj.isNew;
																				delete oldObj.edit;

																				oldList[index] = {
																					...oldObj,
																					status: 'shared',
																					createdBy:
																						loggedUser?._id,
																				};

																				onSubmitHandler({
																					entries:
																						oldList,
																					status: TASK_STATUS.SHARED,
																				});
																			} else {
																				message.error(
																					'Date & Content is required'
																				);
																			}
																		}}
																	>
																		Save and share
																	</Button>
																</Flex>
															</Flex>

															<Box key={`sd${index}`}>
																<TextEditor
																	initialContent={
																		values?.entries[index]
																			?.entry || ''
																	}
																	heightInPx="150px"
																	onContentChange={(
																		value,
																		actualText
																	) => {
																		setFieldValue(
																			`entries.${index}.newentry`,
																			value
																		);
																		setFieldValue(
																			`entries.${index}.actualText`,
																			actualText
																		);
																	}}
																/>
															</Box>
														</Box>
													);
												} else if (
													x?.entry !== undefined &&
													(currentTask?.status === TASK_STATUS.SHARED ||
														currentTask?.status ===
															TASK_STATUS.COMPLETED ||
														x?.status === 'shared' ||
														x?.status === 'completed' ||
														(x?.createdBy === loggedUser?._id &&
															x?.status === 'draft'))
												) {
													return (
														<Box
															background="white.0"
															borderRadius="0.5rem"
															boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
															p="32px 32px 32px 32px"
															mb="3.2rem"
														>
															<Flex justifyContent={'space-between'}>
																<Flex alignItems={'center'}>
																	<Text
																		fontFamily={'Archivo-Bold'}
																		fontSize={'22.6px'}
																	>
																		{/* {formatDate(x?.date)} */}
																		{x?.date}
																	</Text>
																	{userType === 'coachee' && (
																		<Text ml="2rem">
																			{values?.entries?.[
																				index
																			]?.status === 'shared'
																				? 'Shared'
																				: 'Not Shared'}
																		</Text>
																	)}
																</Flex>

																{/* {x?.createdBy ===
																	loggedUser?._id && ( */}
																<Button
																	variant="secondary"
																	className="xs"
																	onClick={() => {
																		let oldList =
																			values?.entries;
																		let oldObj = oldList[index];

																		oldList[index] = {
																			...oldObj,
																			edit: true,
																		};

																		setEntries(oldList);
																	}}
																>
																	Edit
																</Button>
																{/* )} */}
															</Flex>
															<Box>
																{x?.entry
																	? parse(Linkify(x?.entry))
																	: ''}
															</Box>
														</Box>
													);
												} else {
													return '';
												}
											})}
										</Box>
									</>
								)}
							></FieldArray>
						</Form>
					)}
				</Formik>
			</Box>
		</Box>
	);
};

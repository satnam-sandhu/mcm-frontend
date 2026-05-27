import { FC, useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import moment from 'moment';
import { formatDate } from 'helpers/date-helpers';
import { Box, Button, Grid, Checkbox, Text, TextEllipsis } from 'atoms';
import { AskConfirmation, PageHeader, PageFooter, ViewField } from 'molecules';
import { ResourceInformation } from './ResourceInformation';
import { TaskEntriesDetails } from './TaskEntriesDetails';
import { TaskSignInformation } from './TaskSignInformation';
import { TaskContractTemplateInformation } from './TaskContractTemplateInformation';
import { returnEditorVisible, returnTaskStatus } from 'utils/helpers';
import useTasks from './context/tasks';
import useUsers from 'pages/Users/context/users';
import useAuth from 'pages/Auth/context/Authentication';
import useResources from 'pages/Resources/context/resources';
import { useTags } from 'pages/Tags/context/tags';

import { EnumKeyFromValue, TASK_TYPES, TASK_STATUS } from 'typings/enums/users';

import { useLocationQuery } from 'hooks/useLocationQuery';

export interface TasksDetailProps {
	isPreview?: boolean;
}

// interface ScrollToOptions {
// 	bottom: number;
// 	behavior: string;
// }

export const TaskViewDetail: FC<TasksDetailProps> = ({
	isPreview = false,
	..._props
}: TasksDetailProps) => {
	const { id }: any = useParams();
	const navigate = useNavigate();
	const searchParams: any = useLocationQuery();
	const taskContractTemplateRef = useRef(null);
	const [type, setFormType] = useState(TASK_TYPES.TEMPLATE);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const [askShareConfirmation, setAskShareConfirmation] = useState(false);
	const [askCompleteConfirmation, setAskCompleteConfirmation] = useState(false);

	const [entries, setEntries] = useState<any>([]);
	const [taskData, setTaskData] = useState<any>({});
	const [mainContent, setMainContent] = useState<any>();

	const {
		state: { currentTask },
		actions: { getOne, updateOne, deleteTask },
	} = useTasks();

	const {
		actions: { fetchUsers },
	} = useUsers();

	const {
		state: { user, currentPortal },
	} = useAuth();

	const {
		actions: { fetchAllResources },
	} = useResources();

	useEffect(() => {
		if (id)
			getOne(id, (data) => {
				setFormType(data?.type);
			});
	}, []);

	useEffect(() => {
		fetchAllResources({ all: true, list: true, status: 'active', type });
	}, [type]);

	useEffect(() => {
		fetchUsers({ all: true, userType: 'coachee' });
	}, []);

	useEffect(() => {
		setTaskData({ ...currentTask, isCompleted: currentTask?.status === TASK_STATUS.COMPLETED });
	}, [currentTask]);

	useEffect(() => {
		if (currentTask && currentTask?._id) setEntries(currentTask?.template?.entries || []);
	}, [currentTask, currentTask?._id]);

	const ChangeCompleteStatus = () => {
		let newVal: any = {
			status: TASK_STATUS.COMPLETED,
			isCompleted: true,
			template: {
				...taskData?.template,
			},
		};

		if (type === TASK_TYPES.TEMPLATE) {
			newVal = {
				...newVal,
				template: {
					...newVal.template,
					...(currentPortal === 'coachee' && {
						coacheeEditor: mainContent,
					}),
					...(currentPortal === 'coach' && {
						coachEditor: mainContent,
					}),
				},
			};
			if (newVal?.status === TASK_STATUS.SHARED || newVal?.status === TASK_STATUS.COMPLETED) {
				newVal = {
					...newVal,
					template: {
						...newVal.template,
						coacheeEditor: mainContent,
						coachEditor: mainContent,
					},
				};
			}
		}

		if (type === TASK_TYPES.SURVEY) {
			newVal = { ...newVal };

			if (newVal?.status === TASK_STATUS.SHARED || newVal?.status === TASK_STATUS.COMPLETED) {
				newVal = {
					...newVal,
					template: {
						...taskData.template,
						coacheeQuestions: taskData?.template?.questions,
						coachQuestions: taskData?.template?.questions,
					},
				};
			} else {
				newVal = {
					...newVal,
					template: {
						...taskData.template,
						...(currentPortal === 'coachee' && {
							coacheeQuestions: taskData?.template?.questions,
						}),
						...(currentPortal === 'coach' && {
							coachEditor: taskData?.template?.questions,
						}),
					},
				};
			}
		} else if (type !== TASK_TYPES.TEMPLATE) {
			delete newVal.template;
		}

		if (type === TASK_TYPES.OTHER) {
			delete newVal.template;
		}

		// if (type === TASK_TYPES.JOURNALING) {
		// 	newVal = {
		// 		...newVal,
		// 		template: {
		// 			...taskData.template,
		// 			entries: taskData?.template?.entries?.map((x: any) => ({
		// 				...x,
		// 				status: 'shared',
		// 			})),
		// 		},
		// 	};
		// }

		updateOne(currentTask?._id, newVal, () => {
			getOne(id, (data) => {
				setFormType(data?.type);
			});
		});
	};

	const {
		state: { list: tags },
		actions: { fetchTags },
	} = useTags();

	useEffect(() => {
		fetchTags({ all: true });
	}, []);

	const TOPICS_COMPORTABLE = 4;
	const TopicsComportableOptions = tags?.tags?.filter(
		(x: any) => x?.tagType?.type === TOPICS_COMPORTABLE
	);

	return (
		<>
			<PageHeader
				title={
					currentTask?.resource?.template?.title ||
					currentTask?.name ||
					currentTask?.title ||
					'Task Detail'
				}
				pl="10px"
			>
				{' '}
				{currentPortal !== 'coachee' && (
					<Box>
						{((type === TASK_TYPES.CONTRACT &&
							currentTask?.status !== TASK_STATUS.COMPLETED) ||
							type !== TASK_TYPES.CONTRACT) && (
							<Button
								id="view"
								variant="primary"
								cursor="pointer"
								onClick={() => navigate(`/${currentPortal}/tasks/edit/${id}`)}
							>
								Edit
							</Button>
						)}
						<Button
							id="view"
							variant="secondary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => setAskDeleteConfirmation(true)}
						>
							Delete
						</Button>
					</Box>
				)}
			</PageHeader>

			<>
				<Grid
					gridTemplateColumns={{ xs: '100%', md: '65% 30%' }}
					gridColumnGap="2rem"
					mb="5rem"
				>
					<Box id="entry-container" ref={taskContractTemplateRef}>
						{currentTask &&
							currentTask?.type &&
							!(
								currentTask?.type === TASK_TYPES.OTHER ||
								currentTask?.type === TASK_TYPES.CONTRACT
							) && (
								<ResourceInformation
									defaultValue={currentTask || {}}
									userType={currentPortal}
									onSubmit={(tasks) => {
										if (id) {
											delete tasks._id;
											updateOne(
												id,
												{ ...tasks, type, status: tasks?.status },
												() => {
													getOne(id, (data) => {
														setFormType(data?.type);
													});
												}
											);
										}
									}}
									updateMainContent={(content: any) => {
										setMainContent(content);
									}}
									updateQuestions={(dd: any) => {
										setTaskData({
											...taskData,
											template: {
												...taskData?.template,
												questions: dd,
											},
										});
									}}
									userId={user?._id}
								/>
							)}

						{/* Other Template Information */}
						{currentTask && currentTask?.type === TASK_TYPES.OTHER && (
							<>
								{currentTask &&
									(currentTask?.meta?.coacheeNotes ||
										currentTask?.template?.meta?.coacheeNotes) && (
										<Box
											background="white.0"
											borderRadius="0.5rem"
											boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
											wordBreak="break-word"
											my="4rem"
										>
											<Box
												background="white.0"
												borderRadius="0.5rem"
												boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
												p="32px"
												fontSize={'h5'}
											>
												<Text
													fontSize={'h5'}
													fontFamily="semibold"
													mb=".8rem"
												>
													Notes to coachee
												</Text>

												<TextEllipsis
													text={
														currentTask?.meta?.coacheeNotes ||
														currentTask?.template?.meta?.coacheeNotes
													}
													linesToShow={3}
													buttonText="Show"
												></TextEllipsis>
											</Box>
										</Box>
									)}
							</>
						)}

						{/* Contract Template Information */}
						{currentTask && currentTask?.type === TASK_TYPES.CONTRACT && (
							<>
								<Box id="content">
									<TaskContractTemplateInformation
										defaultValue={id && currentTask ? currentTask : {}}
										TopicsComportableOptions={TopicsComportableOptions}
									/>
								</Box>
								{currentPortal === 'coachee' && (
									<TaskSignInformation
										defaultValue={id && currentTask ? currentTask : {}}
										onSubmit={(tasks: any) => {
											if (id) {
												delete tasks._id;
												updateOne(id, tasks, () => {
													getOne(id, (data) => {});
												});
											}
										}}
									/>
								)}
							</>
						)}

						{/* Journaling Information */}
						{currentTask?.type === TASK_TYPES.JOURNALING && (
							<>
								<TaskEntriesDetails
									defaultValue={
										{
											entries,
										} || {}
									}
									userType={currentPortal}
									loggedUser={user}
									currentTask={currentTask}
									setEntries={setEntries}
									onSubmit={(tasks: any) => {
										if (id) {
											delete tasks._id;
											updateOne(
												id,
												{
													type,
													template: {
														...currentTask?.template,
														entries: tasks?.entries,
													},
													status: tasks?.status,
												},
												() => {
													getOne(id, (data) => {});
												}
											);
										}
									}}
								/>
								<Box id="detailsInput" marginBottom="500px"></Box>
							</>
						)}
					</Box>

					{!isPreview && (
						<Box
							background="white.0"
							borderRadius="0.5rem"
							boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
							p="3.2rem"
							height={'fit-content'}
						>
							{currentPortal === 'coachee' ? (
								<ViewField
									label="Assigned by"
									value={`${currentTask?.assignor?.firstName || 'N/A'} ${
										currentTask?.assignor?.lastName || ''
									}`}
								/>
							) : (
								<ViewField
									label="Assigned to"
									value={
										currentTask?.assignee?._id === user?._id
											? 'Myself'
											: `${currentTask?.assignee?.firstName || 'N/A'} ${
													currentTask?.assignee?.lastName || ''
											  }`
									}
								/>
							)}

							{currentTask?.dueDate && (
								<ViewField
									label="Due date"
									value={
										currentTask?.dueDate
											? formatDate(currentTask?.dueDate)
											: 'N/A'
									}
								/>
							)}

							<Box pb={'1.6rem'}>
								<Box>
									<Text pb="0px" mb="0px">
										Status
									</Text>
								</Box>
								<Box>
									<Text
										fontWeight="semibold"
										pb="0px"
										mb="0px"
										textTransform="capitalize"
									>
										{currentTask?.status === TASK_STATUS.SIGNED_AND_COMPLETED
											? 'Completed'
											: EnumKeyFromValue(TASK_STATUS, currentTask?.status)
													?.toLowerCase()
													?.replace('_', '')}
									</Text>
								</Box>
							</Box>

							{currentPortal === 'admin' &&
								currentTask?.type !== TASK_TYPES.SURVEY && (
									<>
										<ViewField label="Times Assigned" value="0" />
									</>
								)}

							{(currentTask?.type === TASK_TYPES.JOURNALING ||
								(user?._id === currentTask?.assignee?._id &&
									currentTask?.type === TASK_TYPES.JOURNALING)) && (
								<a href="#detailsInput">
									<Button
										width="100%"
										mt="2rem"
										variant="secondary"
										onClick={() => {
											let oldEntriesList = entries;
											setEntries([
												...oldEntriesList,
												{
													entry: '',
													isNew: true,
													createdBy: user?._id,
													date: moment().format('DD/MM/YYYYTHH:mm:ss'),
												},
											]);
											setTimeout(() => {
												const element: any =
													document.getElementById('entry-container');

												if (element) {
													window.scrollTo(0, document.body.scrollHeight);
												}
											});
										}}
									>
										Add new diary entry
									</Button>
								</a>
							)}
						</Box>
					)}
				</Grid>
			</>

			{type !== TASK_TYPES.CONTRACT && (
				<PageFooter isForm={true}>
					{type !== TASK_TYPES.JOURNALING && (
						<>
							{/* If to do is shared hide save button, because once shared there after always share only */}
							{!(
								currentTask?.status === TASK_STATUS.SHARED ||
								currentTask?.status === TASK_STATUS.COMPLETED
							) && (
								<Button
									onClick={() => {
										let newVal: any = {
											status: taskData?.isCompleted
												? TASK_STATUS.COMPLETED
												: currentTask?.status === TASK_STATUS.SHARED
												? TASK_STATUS.SHARED
												: TASK_STATUS.TO_DO,
											isCompleted: taskData?.isCompleted,
											template: {
												...taskData?.template,
											},
										};

										let currentStatus;
										if (taskData?.isCompleted) {
											currentStatus = 3;
										} else if (taskData.status !== 1) {
											/**
											 * if status sent from function use that
											 */
											currentStatus = taskData.status;
										} else {
											/**
											 * if no status coming from function calculate the status based on current data
											 */
											currentStatus = returnTaskStatus(
												currentPortal,
												currentTask,
												taskData?.isCompleted
											);
										}

										/* Template type */
										if (type === TASK_TYPES.TEMPLATE) {
											/**
											 * if status is 2 and
											 * the portal is coachee then editor is coacheeEditor,
											 * if the portal is coach then editor is coachEditor,
											 * if the status is editor is editor
											 */

											newVal = {
												...newVal,
												status: currentStatus,
												template: {
													...newVal.template,
													...(currentPortal === 'coachee' && {
														coacheeEditor: mainContent,
													}),
													...(currentPortal === 'coach' && {
														coachEditor: mainContent,
													}),
													/**
													 *  * 4 = shared
													 * 3 = mark as completed
													 * if status is 3 or 4 that is shared with coach like,
													 */
													...(currentStatus > TASK_STATUS.IN_PROGRESS && {
														editor: mainContent,
													}),
													...(currentStatus === TASK_STATUS.TO_DO && {
														editor: mainContent,
													}),
												},
											};

											// if (
											// 	newVal?.status === TASK_STATUS.SHARED ||
											// 	newVal?.status === TASK_STATUS.COMPLETED
											// ) {
											// 	newVal = {
											// 		...newVal,
											// 		template: {
											// 			...newVal.template,
											// 			coacheeEditor: mainContent,
											// 			coachEditor: mainContent,
											// 		},
											// 	};
											// }
										}

										/* Survey type */
										if (type === TASK_TYPES.SURVEY) {
											newVal = {
												...newVal,
												status: currentStatus,
												template: {
													...taskData.template,
													...(currentPortal === 'coachee' && {
														coacheeQuestions:
															taskData?.template?.questions,
													}),
													...(currentPortal === 'coach' && {
														coachQuestions:
															taskData?.template?.questions,
													}),
												},
											};
										} else if (type !== TASK_TYPES.TEMPLATE) {
											delete newVal.template;
										}

										if (type === TASK_TYPES.OTHER) {
											delete newVal.template;
										}

										updateOne(currentTask?._id, newVal, () => {
											getOne(id, (data) => {
												setFormType(data?.type);
											});
										});
									}}
								>
									Save
								</Button>
							)}

							{!currentTask?.isCompleted && (
								<Button
									onClick={() => {
										if (currentPortal === 'coachee')
											setAskShareConfirmation(true);
										else {
											let newValue = {
												status: taskData?.isCompleted
													? TASK_STATUS.COMPLETED
													: TASK_STATUS.SHARED,
												template: {
													...taskData?.template,
												},
											};

											if (type === TASK_TYPES.TEMPLATE) {
												newValue = {
													...newValue,
													template: {
														...newValue.template,
														editor: mainContent,
													},
												};
											}

											if (currentTask?.type === TASK_TYPES.SURVEY) {
												newValue = {
													...newValue,
													template: {
														...taskData.template,
														...(currentPortal === 'coachee' && {
															coacheeQuestions:
																taskData?.template?.questions,
														}),
														...(currentPortal === 'coach' && {
															coachEditor:
																taskData?.template?.questions,
														}),
													},
												};

												if (
													newValue?.status === TASK_STATUS.SHARED ||
													newValue?.status === TASK_STATUS.COMPLETED
												) {
													newValue = {
														...newValue,
														template: {
															...taskData.template,
															coacheeQuestions:
																taskData?.template?.questions,
															coachQuestions:
																taskData?.template?.questions,
														},
													};
												}
											}

											if (type === TASK_TYPES.OTHER) {
												delete newValue.template;
											}
											updateOne(taskData?._id, newValue, () => {
												setAskShareConfirmation(false);
												getOne(id, (data) => {});
											});
										}
									}}
								>
									Save & Share
								</Button>
							)}
						</>
					)}

					<Checkbox
						checked={taskData?.isCompleted}
						activeColor="secondary.50"
						onChange={() => {
							if (!taskData?.isCompleted) setAskCompleteConfirmation(true);
							else {
								setTaskData({
									...taskData,
									isCompleted: !taskData?.isCompleted,
								});

								updateOne(
									currentTask?._id,
									{ isCompleted: false, status: TASK_STATUS.SHARED },
									() => {
										getOne(id, (data) => {
											setFormType(data?.type);
										});
									}
								);
							}
						}}
					>
						<Text fontSize="14px" fontFamily="regular">
							Mark as Completed
						</Text>
					</Checkbox>
				</PageFooter>
			)}

			<AskConfirmation
				title={'Delete Task?'}
				message={<Text>Are you sure you wish to delete this task?</Text>}
				visible={askDeleteConfirmation}
				onClose={() => {
					setAskDeleteConfirmation(false);
				}}
				onOk={() => {
					deleteTask([id], () => {
						navigate(searchParams?.previousPage || `/${currentPortal}/tasks`);
					});
					setAskDeleteConfirmation(false);
				}}
				onOkText={'Delete'}
			/>

			<AskConfirmation
				title={'Task'}
				message={<Text>Marking as complete will share the resource with your coach</Text>}
				visible={askCompleteConfirmation}
				onClose={() => {
					setAskCompleteConfirmation(false);
				}}
				onOk={() => {
					ChangeCompleteStatus();
					setAskCompleteConfirmation(false);
				}}
				onOkText={'Continue'}
				showDeleteIcon={false}
			/>

			<AskConfirmation
				title={'Confirmation'}
				message={<Text>Are you sure you want to Save and Share?</Text>}
				visible={askShareConfirmation}
				onClose={() => {
					setAskShareConfirmation(false);
				}}
				onOk={() => {
					let newValue = {
						status: taskData?.isCompleted ? TASK_STATUS.COMPLETED : TASK_STATUS.SHARED,
						template: {
							...taskData?.template,
						},
					};

					if (type === TASK_TYPES.TEMPLATE) {
						newValue = {
							...newValue,
							template: {
								...newValue.template,
								editor: mainContent,
							},
						};
					}

					if (currentTask?.type === TASK_TYPES.SURVEY) {
						newValue = {
							...newValue,
							template: {
								...taskData.template,
								...(currentPortal === 'coachee' && {
									coacheeQuestions: taskData?.template?.questions,
								}),
								...(currentPortal === 'coach' && {
									coachEditor: taskData?.template?.questions,
								}),
							},
						};

						if (
							newValue?.status === TASK_STATUS.SHARED ||
							newValue?.status === TASK_STATUS.COMPLETED
						) {
							newValue = {
								...newValue,
								template: {
									...taskData.template,
									coacheeQuestions: taskData?.template?.questions,
									coachQuestions: taskData?.template?.questions,
								},
							};
						}
					}

					if (type === TASK_TYPES.OTHER) {
						delete newValue.template;
					}
					updateOne(taskData?._id, newValue, () => {
						setAskShareConfirmation(false);
						getOne(id, (data) => {});
					});
				}}
				onOkText={'Save and Share'}
				showDeleteIcon={false}
			/>
		</>
	);
};

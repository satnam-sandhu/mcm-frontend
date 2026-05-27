import { Radio } from 'antd';
import { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { Box, Button, Flex, Icon, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';

import { useLocationQuery, useLocationQuerySet } from 'hooks/useLocationQuery';
import { ContractForm } from './ContractForm';
import { OtherForm } from './OtherForm';
import { TemplateForm } from './TemplateForm';

import useAuth from 'pages/Auth/context/Authentication';
import useConnections from 'pages/Connections/context/connections';
import useResources from 'pages/Resources/context/resources';
import useTasks from './context/tasks';
import { useTags } from 'pages/Tags/context/tags';

import { EnumToArrayNames, CONNECTION_STATUS, TASK_TYPES, TASK_STATUS } from 'typings/enums/users';

export interface SchoolsDetailProps {
	userType: string;
}

export const TaskAddEditDetail: FC<SchoolsDetailProps> = ({
	userType,
	..._props
}: SchoolsDetailProps) => {
	const { mode, id }: any = useParams();
	const navigate = useNavigate();
	const searchParams: any = useLocationQuery();
	const [type, setFormType] = useState(1);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const setQuery = useLocationQuerySet();
	const [tempDefault, setTempDefault] = useState<any>({
		dueDate: undefined,
	});

	const TOPICS_COMPORTABLE = 4;

	let options = EnumToArrayNames(TASK_TYPES);
	options = options?.map((x: any) =>
		x?.label?.toLowerCase() === 'other'
			? { ...x, iconName: 'tickCicle' }
			: {
					...x,
					iconName: x?.label?.toLowerCase(),
					label: x?.value === TASK_TYPES.CONTRACT ? 'Agreement' : x?.label,
			  }
	);

	const {
		state: { currentTask },
		actions: { getOne, createOne, updateOne, deleteTask },
	} = useTasks();

	const {
		state: { list: tags },
		actions: { fetchTags },
	} = useTags();

	const {
		state: { list: connections },
		actions: { fetchAllConnections },
	} = useConnections();

	const {
		state: { user, currentPortal },
		actions: { getRoles },
	} = useAuth();

	const {
		state: { list },
		actions: { fetchAllResources },
	} = useResources();

	useEffect(() => {
		if (id)
			getOne(id, (data) => {
				setFormType(data?.type);
			});
	}, [id]);

	useEffect(() => {
		fetchTags({ all: true });
	}, []);

	useEffect(() => {
		let param: any = { all: true };

		param.status = 2;
		param.type = type;

		if (
			type !== TASK_TYPES.CONTRACT &&
			userType === 'coach' &&
			user?.school &&
			user?.meta?.schoolCodeVerified
		) {
			param.school = user?.school?._id ?? user?.school;
		}

		fetchAllResources(param);
	}, [type]);

	useEffect(() => {
		setFormType(parseInt(searchParams?.type));
	}, [searchParams?.type]);

	useEffect(() => {
		getRoles();
	}, []);

	useEffect(() => {
		fetchAllConnections({
			all: true,
			coach: user._id,
			statuses: [CONNECTION_STATUS.ACTIVE, CONNECTION_STATUS.COMPLETED, CONNECTION_STATUS.IDLE],
		});
	}, []);

	useEffect(() => {
		setTempDefault({ assignee: { _id: searchParams?.assignee } });
	}, [searchParams?.assignee]);

	// Contract type myself option no need
	let arrayList: any =
		connections?.connections?.map(
			(connection: any) =>
				(connection = {
					...connection?.coachee,
					...(connection?.sessionPackage && {
						sessionPackage: connection?.sessionPackage,
					}),
				})
		) || [];
	if (type !== TASK_TYPES.CONTRACT)
		arrayList = [{ firstName: 'Myself', _id: user?._id }, ...arrayList];

	const redirectTasks = (tasks: any) => {
		if (user?._id === tasks?.assignee) {
			navigate('/coach/tasks');
		} else {
			navigate('/coach/tasks/assigned-tasks');
		}
	};

	const TopicsComportableOptions = tags?.tags?.filter(
		(x: any) => x?.tagType?.type === TOPICS_COMPORTABLE
	);

	return (
		<>
			<PageHeader
				title={
					mode === 'view'
						? currentTask?.resource?.template?.title || 'Task Detail'
						: id
						? 'Edit Task'
						: 'Add task'
				}
				pl="10px"
			>
				{' '}
				{mode === 'view' && currentPortal !== 'coachee' && (
					<Box>
						<Button
							id="view"
							variant="secondary"
							cursor="pointer"
							onClick={() => setAskDeleteConfirmation(true)}
						>
							Delete
						</Button>
						<Button
							id="view"
							variant="primary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => navigate(`/${currentPortal}/tasks/edit/${id}`)}
						>
							Edit
						</Button>
					</Box>
				)}
			</PageHeader>

			<BodyContainer
				minWidth={{ xs: '100%', md: '736px' }}
				width={{ xs: '100%', md: '50%' }}
				bg="white.25"
			>
				<Box
					background="white.0"
					mb="8rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					<Box pt="3.2rem" mx="3.2rem">
						<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
							Task Type
						</Text>
						<Radio.Group
							onChange={(e: any) => {
								if (e?.target?.value) setFormType(e?.target?.value);
								setQuery({
									...searchParams,
									type: e?.target?.value,
									resourceId: '',
								});
							}}
							value={type}
							style={{
								display: 'grid',
								gap: '8px',
								flexWrap: 'wrap',
								gridAutoFlow: 'row',
								gridTemplateColumns:
									window.screen.width < 600 ? '1fr' : '1fr 1fr 1fr',
							}}
							className="custom-task-type-button"
							disabled={id}
						>
							{options?.map((x: any, k: number) => {
								return (
									<Radio.Button value={x?.value} key={k}>
										<Flex
											height="69px"
											alignItems="center"
											justifyContent="center"
										>
											<Icon
												name={x?.iconName}
												height="1.8rem"
												width="1.6rem"
											/>
											<Text
												ml="1rem"
												fontSize="1.6rem"
												fontFamily="semibold"
												color="primary.150"
											>
												{x?.label}
											</Text>
										</Flex>
									</Radio.Button>
								);
							})}
						</Radio.Group>
					</Box>

					<Box bg="grey.200" height="1px" my="2.4rem" mx="32px" />
					{(type === TASK_TYPES.TEMPLATE ||
						type === TASK_TYPES.JOURNALING ||
						type === TASK_TYPES.SURVEY) && (
						<TemplateForm
							resourcesList={
								list?.resources?.filter((x: any) => x?.type === type) || []
							}
							usersList={arrayList}
							onSubmit={(tasks) => {
								if (id) {
									delete tasks._id;
									tasks.status = TASK_STATUS.IN_PROGRESS;
									updateOne(id, { ...tasks, type }, () => {
										redirectTasks(tasks);
									});
								} else {
									createOne({ ...tasks, type }, () => {
										redirectTasks(tasks);
									});
								}
							}}
							defaultValue={id && currentTask ? currentTask : tempDefault}
							resourceId={searchParams?.resourceId}
							user={user}
						/>
					)}

					{type === TASK_TYPES.OTHER && (
						<OtherForm
							usersList={arrayList}
							onSubmit={(tasks) => {
								if (id) {
									delete tasks._id;
									tasks.status = TASK_STATUS.IN_PROGRESS;
									updateOne(id, tasks, () => {
										redirectTasks(tasks);
									});
								} else {
									createOne(tasks, () => {
										redirectTasks(tasks);
									});
								}
							}}
							defaultValue={id && currentTask ? currentTask : tempDefault}
							resourceId={searchParams?.resourceId}
						/>
					)}

					{type === TASK_TYPES.CONTRACT && (
						<ContractForm
							onSubmit={(tasks) => {
								if (id) {
									delete tasks._id;
									tasks.status = TASK_STATUS.IN_PROGRESS;

									updateOne(id, tasks, () => {
										redirectTasks(tasks);
									});
								} else {
									createOne(tasks, () => {
										redirectTasks(tasks);
									});
								}
							}}
							usersList={arrayList}
							resourceId={
								searchParams?.resourceId ||
								list?.resources?.filter(
									(x: any) => x?.type === TASK_TYPES.CONTRACT && x?.status === 2
								)?.[0]?._id
							}
							// resourcesList={
							// 	list?.resources?.filter(
							// 		(x: any) => x?.type === TASK_TYPES.CONTRACT
							// 	) || []
							// }
							resourcesList={
								list?.resources
									?.filter((x: any) => x?.type === TASK_TYPES.CONTRACT)
									?.map(
										(y: any) =>
											(y = {
												...y,
												template: {
													...y.template,
													//inputs: newOOOOptions,
												},
											})
									) || []
							}
							defaultValue={id && currentTask ? currentTask : tempDefault}
							user={user}
							userType={userType}
							TopicsComportableOptions={TopicsComportableOptions}
						/>
					)}
				</Box>
			</BodyContainer>

			<AskConfirmation
				title={'Delete Task?'}
				message={<Text>Are you sure you want to delete this task?</Text>}
				visible={askDeleteConfirmation}
				onClose={() => {
					setAskDeleteConfirmation(false);
				}}
				onOk={() => {
					deleteTask(id, () => {
						navigate('/coach/tasks');
					});
					setAskDeleteConfirmation(false);
				}}
				onOkText={'Delete'}
			/>
		</>
	);
};

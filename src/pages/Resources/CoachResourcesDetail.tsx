import { FC, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Radio } from 'antd';
import { lowerCase } from 'lodash';
import moment from 'moment';

import { Box, Button, Flex, Icon, Text, Grid } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader, PageFooter, ViewField } from 'molecules';
import { ViewResourceDetails } from './ViewResourceDetails';
import { ViewContractResourceDetails } from './ViewContractResourceDetails';
import { ResourceInformation } from './CoachResourcesDetail/ResourceInformation';
import { TaskContractTemplateInformation } from '../Tasks/TaskContractTemplateInformation';
import { TaskSignInformation } from '../Tasks/TaskSignInformation';
import { TaskEntriesDetails } from './CoachResourcesDetail/TaskEntriesDetails';

import { TemplateForm } from './TemplateForm';
import { JournalingForm } from './JournalingForm';

import useResources from './context/resources';
import useAuth from 'pages/Auth/context/Authentication';
import useSchools from 'pages/Schools/context/schools';
import { useTags } from 'pages/Tags/context/tags';

import {
	EnumKeyFromValue,
	EnumToArrayNames,
	RESOURCE_TYPES,
	RESOURCE_STATUS,
	TASK_TYPES,
} from 'typings/enums/users';

export interface ResourcesDetailProps {}

export const CoachResourcesDetail: FC<ResourcesDetailProps> = (_props: ResourcesDetailProps) => {
	const { mode, id }: any = useParams();
	const navigate = useNavigate();
	const [entries, setEntries] = useState<any>([]);
	const [type, setFormType] = useState<any>('');
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	let options: any = [
		{
			label: 'Template',
			value: 'template',
			iconName: 'template',
		},
		{
			label: 'Journaling',
			value: 'journaling',
			iconName: 'journaling',
		},
	];

	options = EnumToArrayNames(RESOURCE_TYPES);
	options = options?.map((x: any) => ({ ...x, iconName: x?.label?.toLowerCase() }));
	delete options[2];
	delete options[3];

	const {
		state: { currentResource },
		actions: { getOne, createOne, updateOne, deleteResource },
	} = useResources();

	let newOOOOptions = {
		inputs: [
			{
				id: 'coach',
				type: 'text',
				required: true,
				isPrefilled: true,
				label: 'Name as you wish it to be displayed',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Coach is required'],
					},
				],
			},
			{
				id: 'from_date',
				type: 'date',
				headerText: 'Expected duration of the engagement',
				required: true,
				isPrefilled: false,
				label: 'From',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Start date is required'],
					},
				],
			},
			{
				id: 'to_date',
				type: 'date',
				required: true,
				isPrefilled: false,
				label: 'Until',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['To date is required'],
					},
				],
			},
			{
				id: 'desired_outcomes',
				type: 'textarea',
				required: true,
				isPrefilled: false,
				label: 'Desired Outcomes',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['this field is required'],
					},
				],
			},
			{
				id: 'session',
				type: 'text',
				required: true,
				isPrefilled: true,
				label: 'Session',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Session is required'],
					},
				],
			},
			{
				id: 'coach_sign',
				type: 'text',
				required: true,
				isPrefilled: true,
				label: 'Signed by your coach',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Coach sign is required'],
					},
				],
			},
			{
				id: 'coach_date',
				type: 'date',
				required: true,
				isPrefilled: true,
				label: '',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Coach date is required'],
					},
				],
			},
			{
				id: 'coachee_sign',
				type: 'text',
				required: true,
				isPrefilled: true,
				label: 'Signed by you',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Coachee sign is required'],
					},
				],
			},
			{
				id: 'coachee_date',
				type: 'date',
				required: true,
				isPrefilled: true,
				label: '',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Coachee date is required'],
					},
				],
			},
			{
				id: 'progress',
				type: 'input',
				required: true,
				isPrefilled: true,
				label: 'Progress will be reviewed after session',
				value: '',
				validationType: 'string',
				validations: [
					{
						type: 'required',
						params: ['Progress is required'],
					},
				],
			},
			{
				id: 'desired_outcomes1',
				type: 'desired-multi-component',
				required: true,
				isPrefilled: true,
				label: 'Your key focus areas and desired outcomes',
				value: '',
			},
		],
	};

	const {
		state: { user, currentPortal },
	} = useAuth();

	const {
		state: { list },
		actions: { fetchAllSchools },
	} = useSchools();

	const {
		state: { list: tags },
		actions: { fetchTags },
	} = useTags();

	useEffect(() => {
		fetchTags({ all: true });
	}, []);

	useEffect(() => {
		if (id)
			getOne(id, (data) => {
				setFormType(data?.type);
				//setFormType('contract');
			});
	}, []);

	useEffect(() => {
		fetchAllSchools({ all: true });
	}, []);

	const TOPICS_COMPORTABLE = 4;
	const TopicsComportableOptions = tags?.tags?.filter(
		(x: any) => x?.tagType?.type === TOPICS_COMPORTABLE
	);

	return (
		<>
			<PageHeader
				title={
					mode === 'view'
						? currentResource?.template?.title ||
						  currentResource?.template?.name ||
						  'Resource Detail'
						: id
						? 'Edit Resource'
						: 'Add resource'
				}
				pl="10px"
			>
				{' '}
				{currentPortal === 'admin' &&
					mode === 'view' &&
					!(
						currentResource?.type === RESOURCE_TYPES.SURVEY ||
						currentResource?.type === RESOURCE_TYPES.CONTRACT
					) && (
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
								onClick={() => navigate(`/admin/resources/edit/${id}`)}
							>
								Edit
							</Button>
						</Box>
					)}
			</PageHeader>

			{mode === 'view' && (
				<>
					<Grid gridTemplateColumns={{ xs: '100%', md: '65% 30%' }} gridColumnGap="2rem">
						<Box>
							{currentResource &&
								!(
									currentResource?.type === TASK_TYPES.OTHER ||
									currentResource?.type === TASK_TYPES.CONTRACT
								) && (
									<ResourceInformation
										defaultValue={{
											...currentResource,
											resource: currentResource,
										}}
										userType={currentPortal}
										onSubmit={(tasks) => {}}
										updateMainContent={(content: any) => {}}
										updateQuestions={(dd: any) => {}}
										userId={user?._id}
									/>
								)}

							{/* Contract Template Information */}
							{currentResource && currentResource?.type === TASK_TYPES.CONTRACT && (
								<>
									<Box id="content">
										<TaskContractTemplateInformation
											defaultValue={
												id && currentResource ? currentResource : {}
											}
											page="resource"
											TopicsComportableOptions={TopicsComportableOptions}
										/>
									</Box>
									{currentPortal === 'coachee' && (
										<TaskSignInformation
											defaultValue={
												id && currentResource ? currentResource : {}
											}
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
							{currentResource?.type === TASK_TYPES.JOURNALING && (
								<>
									<TaskEntriesDetails
										defaultValue={
											{
												entries,
											} || {}
										}
										userType={currentPortal}
										loggedUser={user}
										currentTask={currentResource}
										setEntries={() => {}}
										onSubmit={(tasks: any) => {}}
									/>
									<Box id="detailsInput" marginBottom="500px"></Box>
								</>
							)}
						</Box>

						{/* <Box>
							{type === RESOURCE_TYPES.CONTRACT ? (
								<ViewContractResourceDetails defaultValue={currentResource || {}} />
							) : (
								<ViewResourceDetails
									defaultValue={currentResource || {}}
									userType={currentPortal}
								/>
							)}
						</Box> */}
						{currentPortal !== 'coachee' && (
							<Box
								background="white.0"
								borderRadius="0.5rem"
								boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
								p="3.2rem"
								height={'fit-content'}
							>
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
											{EnumKeyFromValue(
												RESOURCE_STATUS,
												currentResource?.status
											)?.toLowerCase()}
										</Text>
									</Box>
								</Box>
								<ViewField
									label="Times Assigned"
									value={currentResource?.meta?.assignedCount || 0}
								/>
								<ViewField
									label="Times Completed"
									value={currentResource?.meta?.completedCount || 0}
								/>

								{/* {(currentResource?.type === TASK_TYPES.JOURNALING ||
									(user?._id === currentResource?.assignee?._id &&
										currentResource?.type === TASK_TYPES.JOURNALING)) && (
									<a href="#detailsInput">
										<Button
											width="100%"
											mt="2rem"
											variant="secondary"
											onClick={() => {
												setEntries([
													{
														entry: '',
														isNew: true,
														createdBy: user?._id,
														date: moment().format(
															'DD/MM/YYYYTHH:mm:ss'
														),
													},
												]);
												setTimeout(() => {
													const element: any =
														document.getElementById('entry-container');

													if (element) {
														window.scrollTo(
															0,
															document.body.scrollHeight
														);
													}
												});
											}}
										>
											Add new diary entry
										</Button>
									</a>
								)} */}
							</Box>
						)}
					</Grid>
				</>
			)}
			{mode !== 'view' && (
				<BodyContainer minWidth={{ xs: '100%', md: '736px' }} width="50%" bg="white.25">
					{mode !== 'view' && (
						<Box
							background="white.0"
							mb="15rem"
							borderRadius="0.5rem"
							boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						>
							{mode !== 'view' && mode !== 'edit' && (
								<>
									<Box pt="3.2rem" mx="3.2rem">
										<Text mb="8px" fontFamily="semibold" fontSize="16px">
											Resource type
										</Text>
										<Radio.Group
											onChange={(e: any) => {
												if (e?.target?.value) setFormType(e?.target?.value);
											}}
											defaultValue=""
											value={type}
											style={{
												display: 'grid',
												gap: '8px',
												flexWrap: 'wrap',
												gridAutoFlow: 'row',
												gridTemplateColumns:
													window.screen.width < 600 ? '1fr' : '50% 50%',
											}}
											className="custom-task-type-button"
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
																textTransform="capitalize"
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
								</>
							)}
							{mode !== 'view' && type === RESOURCE_TYPES.TEMPLATE && (
								<TemplateForm
									schoolsList={list?.schools || []}
									userType={currentPortal}
									onSubmit={(resources) => {
										if (id) {
											delete resources._id;
											updateOne(id, resources, () => {
												navigate('/admin/resources');
											});
										} else {
											createOne(resources, () => {
												navigate('/admin/resources');
											});
										}
									}}
									defaultValue={id && currentResource ? currentResource : {}}
									user={user}
								/>
							)}
							{mode !== 'view' && type === RESOURCE_TYPES.JOURNALING && (
								<JournalingForm
									schoolsList={list?.schools || []}
									onSubmit={(resources: any) => {
										if (id) {
											delete resources._id;
											updateOne(id, resources, () => {
												navigate('/admin/resources');
											});
										} else {
											createOne(resources, () => {
												navigate('/admin/resources');
											});
										}
									}}
									userType={currentPortal}
									defaultValue={id && currentResource ? currentResource : {}}
								/>
							)}
						</Box>
					)}
				</BodyContainer>
			)}
			{type === '' && (
				<PageFooter isForm={true}>
					<Button
						variant="secondary"
						onClick={() => navigate(`/${currentPortal}/resources`)}
					>
						Cancel
					</Button>
				</PageFooter>
			)}
		</>
	);
};

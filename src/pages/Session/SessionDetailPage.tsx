import { FC, useEffect, useState } from 'react';
import PageHeader from 'molecules/PageHeader';
import { MemoVideo } from 'assets/icons/Conference';
import { Box, Button, Flex, Text, AntdUploadArea, Select, ProgressBar, QuillEditor } from 'atoms';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { Input, Spin, Modal, message } from 'antd';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { ConnectionCard } from './ConnectionCard';
import { LoadingOutlined } from '@ant-design/icons';
import { AskConfirmation } from 'molecules/AskConfirmation';

import useAuth from 'pages/Auth/context/Authentication';
import useSessions from 'pages/Session/context/sessions';
import useTags from 'pages/Tags/context/tags';
// import { TextEditor } from 'molecules/TextEditor/TextEditor';
import { Linkify } from 'utils/helpers';
import parse from 'html-react-parser';

const { TextArea } = Input;

export interface UsersProps {}

export const SessionDetailPage: FC<UsersProps> = (_props: UsersProps) => {
	const navigate = useNavigate();

	const {
		state: { currentPortal: userType, user },
	} = useAuth();

	const {
		state: { currentSession, feedback },
		actions: { getSessionById, updateSession, deleteSession, getFeedback },
	} = useSessions();

	const {
		state: { list: tagList },
		actions: { fetchTags },
	} = useTags();

	const { id }: any = useParams();
	const [details, setDetails] = useState<any>();
	const [upload, setUpload] = useState<boolean>(false);
	const [edit, setEdit] = useState<string>('');
	const [coachProfile, setCoachProfile] = useState<any>(null);
	const [areas, setAreas] = useState<string[]>([]);
	const [tagForArea, setTagForArea] = useState<string[]>([]);
	const [privateNotes, setPrivateNotes] = useState<string>('');
	const [privateReflection, setPrivateReflection] = useState<string>('');
	const [sharedNotes, setSharedNotes] = useState<string>('');
	const [loading, setLoading] = useState<boolean>(true);
	// const [text, setText] = useState<any>('');
	// const [content, setContent] = useState<any>('');
	// const [attachments, setAttachments] = useState<any>(null);
	const [fileList, setFileList] = useState<any[]>();
	const [open, setOpen] = useState<boolean>(false);
	const [join, setJoin] = useState<boolean>(false);
	const [reason, setReason] = useState<string>('');
	const [updated, setUpdate] = useState<boolean>(false);
	const [fileIndex, setFileIndex] = useState<any>(-1);

	const [shareFileIndex, setShareFileIndex] = useState<any>(-1);

	const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;

	useEffect(() => {
		if (id) {
			getSessionById(id);
			getFeedback(id);
			fetchTags({
				statuses: 1,
				tagTypeType: 4,
				all: true,
				limit: 1000,
			});
		}
	}, [id]);

	useEffect(() => {
		if (Object.keys(currentSession).length > 0) {
			setDetails(currentSession);
			setPrivateNotes(currentSession?.privateNotes);
			setAreas(currentSession?.meta?.areasComfortableWith);
			setPrivateReflection(currentSession?.meta?.privateReflection || '');
			if (userType == 'coachee') {
				setSharedNotes(currentSession?.sharedNotes?.draftForCoachee);
			} else if (userType == 'coach') {
				setSharedNotes(currentSession?.sharedNotes?.draftForCoach);
			}
			setFileList(currentSession.attachments);
			setLoading(false);
		}
	}, [currentSession]);

	useEffect(() => {
		if (updated) {
			updateCurrentSession();
		}
	}, [updated]);

	const showModal = () => {
		setOpen(true);
	};
	const hideModal = () => {
		setOpen(false);
	};
	const showJoinSession = () => {
		setJoin(true);
	};
	const hideJoinSession = () => {
		setJoin(false);
	};
	const updateCurrentSession = async () => {
		if (id && details) {
			const payload = JSON.parse(JSON.stringify(details));
			payload.coach = payload?.coach?._id;
			payload.coachee = payload?.coachee?._id;
			payload.meetingSessionLocation = payload?.meetingSessionLocation?._id;
			payload.meetingSessionType = payload?.meetingSessionType?._id;
			payload.sessionPackage = payload?.sessionPackage?._id;
			payload._id = undefined;
			await updateSession(id, payload);
			setUpdate(false);
		}
	};

	const linkCopy = (value: string) => {
		// Create a "hidden" input
		var aux = document.createElement('input');

		// Assign it the value of the specified element
		aux.setAttribute('value', value);

		// Append it to the body
		document.body.appendChild(aux);

		// Highlight its content
		aux.select();

		// Copy the highlighted text
		document.execCommand('copy');

		// Remove it from the body
		document.body.removeChild(aux);
		message.info('Link Copied.');
	};

	const customOrder = [
		'Met all of my needs',
		'Met Most of my needs',
		'Met Some of my needs',
		"Didn't meet my needs",
	];

	let sortedArray: any = [];
	if (Array.isArray(feedback)) {
		sortedArray = feedback?.sort(
			(a: any, b: any) => customOrder?.indexOf(a?.answer) - customOrder?.indexOf(b?.answer)
		);
	}

	return (
		<>
			{!loading ? (
				<>
					<PageHeader title={details?.title} pl="10px">
						<Box
							display="flex"
							flexDirection={{
								lg: 'row',
								md: 'row',
								sm: 'row',
								xs: 'column',
							}}
						>
							{(currentSession?.meetingSessionLocation?.slug === 'google-meet' ||
								currentSession?.meetingSessionLocation?.slug === 'zoom' ||
								currentSession?.meetingSessionLocation?.slug === 'teams') && (
								<Button
									variant="secondary"
									px="20px"
									py="5px"
									mr={{ sm: '10px', xs: '0px' }}
									mb="10px"
									onClick={(e) => {
										e.preventDefault();
										linkCopy(currentSession?.meetingUrl);
									}}
								>
									<Text fontSize="14px">Copy Meeting Link</Text>
								</Button>
							)}

							{userType === 'coach' && (
								<>
									<Button
										variant="secondary"
										px="20px"
										py="5px"
										mr={{ sm: '10px', xs: '0px' }}
										mb="10px"
										disabled={
											details?.status === 5 ||
											details?.status === 4 ||
											currentSession?.connection?.status === 10
										}
										onClick={() =>
											navigate(
												`/coach/sessions/schedule?previousPage=/${userType}/sessions&previousText=Sessions&id=${id}`
											)
										}
									>
										<Text fontSize="14px">Edit session details</Text>
									</Button>
									<Button
										variant="secondary"
										px="20px"
										py="5px"
										mr={{ sm: '10px', xs: '0px' }}
										mb="10px"
										disabled={
											details?.status === 4 ||
											currentSession?.connection?.status === 10
										}
										onClick={() => {
											showModal();
										}}
									>
										<Text fontSize="14px">Cancel Session</Text>
									</Button>
									{currentSession?.reportCoachingId && (
										<Button
											variant="secondary"
											px="20px"
											py="5px"
											mr={{ sm: '10px', xs: '0px' }}
											mb="10px"
											onClick={() => {
												const sessionType =
													currentSession?.meetingSessionType?.name ==
													'Coaching Session'
														? 'coaching'
														: currentSession?.meetingSessionType
																?.name == 'Chemistry Session'
														? 'chemistry'
														: 'sponser';

												if (currentSession?.reportCoachingId) {
													navigate(
														`/coach/reports/coaching/edit/${currentSession?.reportCoachingId}?previousPage=/coach/sessions/${currentSession?._id}&previousText=Back`
													);
												} else {
													navigate(
														`/coach/reports/coaching/details?meetingSession=${currentSession?._id}&type=${sessionType}&previousPage=/coach/sessions/${currentSession?._id}&previousText=Back`
													);
												}
											}}
										>
											<Text fontSize="14px">View Session Log</Text>
										</Button>
									)}
								</>
							)}
							{details?.meetingSessionLocation &&
								details?.meetingSessionLocation?.label !== 'Face to Face' && (
									<Button
										variant="primary"
										px="20px"
										py="5px"
										mb="10px"
										disabled={
											moment(details?.startDateTime).isBefore(
												moment(),
												'day'
											) ||
											details?.status === 4 ||
											details?.status === 10
										}
										onClick={() => {
											if (userType === 'coach') {
												if (details?.meta?.isExternal) {
													window.open(details.meetingUrl, '_blank');
													// navigate(
													// 	`/coach/sessions/sessionEnd/${details._id}?previousPage=/${userType}/sessions/${details._id}&previousText=Sessions`
													// );
												} else {
													window.open(
														`/meeting/preview/${details?._id}`,
														'_blank'
													);
												}
											} else {
												if (
													details?.meetingSessionType?.name !==
														'Coaching Session' &&
													!details?.meta?.isExternal
												) {
													window.open(
														`/meeting/preview/${details?._id}`,
														'_blank'
													);
												} else if (
													details?.meetingSessionType?.name !==
														'Coaching Session' &&
													details?.meta?.isExternal
												) {
													window.open(details.meetingUrl, '_blank');
												} else {
													showJoinSession();
												}
											}
										}}
									>
										<Flex justifyContent="center" alignItems="center">
											<MemoVideo
												enabled
												width="24px"
												height="24px"
												stroke="#ffffff"
											/>
											<Text pl="10px" fontSize="14px">
												Join Session
											</Text>
										</Flex>
									</Button>
								)}
						</Box>
					</PageHeader>
					<Box mt="-40px" mb="40px">
						<Text>
							{`${moment(details?.startDateTime).format('MMM DD YYYY')} , ${moment(
								details?.startDateTime
							).format('hh:mm a')} to ${moment(details?.endDateTime).format(
								'hh:mm a'
							)}`}
						</Text>
						{details?.status === 3 && <Text color="#ff0000">Session declined</Text>}
					</Box>
					<Box
						display={{
							xs: 'block',
							sm: 'flex',
						}}
						flexDirection="row-reverse"
					>
						<Box
							width={{ xs: '100%', sm: '40%' }}
							pl={{ xs: '0px', sm: '32px' }}
							mb="32px"
						>
							{currentSession && currentSession?.connection && (
								<ConnectionCard
									connection={currentSession?.connection}
									sessionId={id}
								/>
							)}
						</Box>
						<Box width={{ xs: '100%', sm: '60%' }} mb="10px">
							{details?.status === 3 && (
								<Box
									bg="secondary.50"
									p="32px 154px 32px 32px"
									mb="32px"
									className="box-shadow"
								>
									<Text
										fontFamily="Archivo-Bold"
										fontSize="22px"
										fontWeight="700"
										lineHeight="110%"
										color="#ffffff"
										mb="8px"
									>
										Session declined
									</Text>
									<Text fontSize="16px" color="#ffffff">
										{details?.meta?.declinedReason}
									</Text>
								</Box>
							)}
							{userType === 'coach' && (
								<>
									<Box bg="#ffffff" p="32px" mb="32px" className="box-shadow">
										<Box
											display={{ xs: 'block', md: 'flex' }}
											justifyContent="space-between"
											mb="8px"
										>
											<Flex
												justifyContent="space-between"
												alignItems="center"
											>
												<Text
													fontFamily="Archivo-Bold"
													fontSize="22px"
													fontWeight="700"
													lineHeight="110%"
												>
													Private notes
												</Text>
												<Text
													fontSize="16px"
													lineHeight="110%"
													mr="16px"
													className="prevent-select"
													display={{ xs: 'block', md: 'none' }}
												>
													Private
												</Text>
											</Flex>
											<Flex alignItems="center">
												<Text
													fontSize="16px"
													lineHeight="110%"
													mr="16px"
													className="prevent-select"
													display={{ xs: 'none', md: 'block' }}
												>
													Private
												</Text>
												{edit === 'privateNotes' ? (
													<>
														<Button
															variant="secondary"
															onClick={() => {
																setEdit('');
																setPrivateNotes(
																	details.privateNotes
																);
															}}
														>
															<Text fontSize="14px">Cancel</Text>
														</Button>
														<Button
															ml="4px"
															variant="primary"
															onClick={() => {
																if (privateNotes.length <= 10000) {
																	setEdit('');
																	setDetails({
																		...details,
																		privateNotes: privateNotes,
																	});
																	setUpdate(true);
																}
															}}
														>
															<Text fontSize="14px">Save</Text>
														</Button>
													</>
												) : (
													<Button
														variant="secondary"
														onClick={() => {
															setEdit('privateNotes');
														}}
													>
														<Text fontSize="14px">Edit</Text>
													</Button>
												)}
											</Flex>
										</Box>
										{edit === 'privateNotes' ? (
											<>
												{/* <TextArea
													rows="4"
													value={privateNotes}
													onChange={(e) =>
														setPrivateNotes(e.target.value)
													}
												/> */}
												<QuillEditor
													id="privateNote"
													initialContent={privateNotes}
													placeholder="Private Notes..."
													isExternalAttachment={false}
													heightInPx={'100px'}
													onContentChange={(value, text) => {
														setPrivateNotes(value);
													}}
												/>
												{privateNotes?.length > 10000 && (
													<Text color="#ff0000">
														Private notes must be less than 10000
														characters
													</Text>
												)}
											</>
										) : (
											<Box
												fontStyle="Inter-Regular"
												fontSize="16px"
												color="#6b7280"
											>
												{/* {privateNotes ? parse(Linkify(privateNotes)) : ''} */}

												<QuillEditor
													initialContent={privateNotes || ''}
													mode="view"
												/>
											</Box>
										)}
									</Box>
									<Box bg="#ffffff" p="32px" mb="32px" className="box-shadow">
										<Box
											display={{ xs: 'block', md: 'flex' }}
											justifyContent="space-between"
											mb="8px"
										>
											<Flex
												justifyContent="space-between"
												alignItems="center"
											>
												<Text
													fontFamily="Archivo-Bold"
													fontSize="22px"
													fontWeight="700"
													lineHeight="110%"
												>
													Private reflection
												</Text>
												<Text
													fontSize="16px"
													lineHeight="110%"
													mr="16px"
													className="prevent-select"
													display={{ xs: 'block', md: 'none' }}
												>
													Private
												</Text>
											</Flex>
											<Flex alignItems="center">
												<Text
													fontSize="16px"
													lineHeight="110%"
													mr="16px"
													className="prevent-select"
													display={{ xs: 'none', md: 'block' }}
												>
													Private
												</Text>
												{edit === 'privateReflection' ? (
													<>
														<Button
															variant="secondary"
															onClick={() => {
																setEdit('');
																setPrivateReflection(
																	details?.meta
																		?.privateReflection || ''
																);
															}}
														>
															<Text fontSize="14px">Cancel</Text>
														</Button>
														<Button
															ml="4px"
															variant="primary"
															onClick={() => {
																if (
																	privateReflection.length <= 1024
																) {
																	setEdit('');
																	setDetails(() => {
																		let meta = {
																			...details?.meta,
																			privateReflection:
																				privateReflection,
																		};
																		return {
																			...details,
																			meta,
																		};
																	});
																	setUpdate(true);
																}
															}}
														>
															<Text fontSize="14px">Save</Text>
														</Button>
													</>
												) : (
													<Button
														variant="secondary"
														onClick={() => {
															setEdit('privateReflection');
														}}
													>
														<Text fontSize="14px">Edit</Text>
													</Button>
												)}
											</Flex>
										</Box>
										{edit === 'privateReflection' ? (
											<>
												{/* <TextArea
													rows="4"
													value={privateReflection}
													onChange={(e) =>
														setPrivateReflection(e.target.value)
													}
												/> */}
												<QuillEditor
													id="privateReflection"
													initialContent={privateReflection}
													placeholder="Private Reflection..."
													isExternalAttachment={false}
													heightInPx={'100px'}
													onContentChange={(value, text) => {
														setPrivateReflection(value);
													}}
												/>
												{privateReflection?.length > 1024 && (
													<Text color="#ff0000">
														Private Reflection must be less than 1024
														characters
													</Text>
												)}
											</>
										) : (
											<Box
												fontStyle="Inter-Regular"
												fontSize="16px"
												color="#6b7280"
											>
												{/* {privateReflection
													? parse(Linkify(privateReflection))
													: ''} */}
												<QuillEditor
													initialContent={privateReflection || ''}
													mode="view"
												/>
											</Box>
										)}
									</Box>
									<Box bg="#ffffff" p="32px" mb="32px" className="box-shadow">
										<Box
											display={{ xs: 'block', md: 'flex' }}
											justifyContent="space-between"
											mb="8px"
										>
											<Text
												fontFamily="Archivo-Bold"
												fontSize="22px"
												fontWeight="700"
												lineHeight="110%"
											>
												Areas worked on
											</Text>
											<Flex>
												{edit === 'workedOn' ? (
													<>
														<Button
															variant="secondary"
															onClick={() => {
																setEdit('');
																setAreas(
																	currentSession?.meta
																		?.areasComfortableWith
																);
															}}
														>
															<Text fontSize="14px">Cancel</Text>
														</Button>
														<Button
															ml="4px"
															variant="primary"
															onClick={() => {
																setEdit('');
																setDetails(() => {
																	let meta = {
																		...details?.meta,
																		areasComfortableWith:
																			areas?.map(
																				(x: any) => x?._id
																			),
																	};
																	return {
																		...details,
																		meta,
																	};
																});
																setUpdate(true);
															}}
														>
															<Text fontSize="14px">Save</Text>
														</Button>
													</>
												) : (
													<Button
														variant="secondary"
														onClick={() => {
															setEdit('workedOn');
														}}
													>
														<Text fontSize="14px">Edit</Text>
													</Button>
												)}
											</Flex>
										</Box>
										{edit === 'workedOn' ? (
											<Select
												mode="multiple"
												placeholder="Select Areas worked On"
												onChange={(value: any, option: any) => {
													let selectedAreas = option?.map(
														(x: any) =>
															(x = {
																...x,
																_id: x?.value,
																name: x?.label,
															})
													);
													setAreas(selectedAreas);
												}}
												defaultValue={currentSession?.meta?.areasComfortableWith?.map(
													(x: any) => x?._id
												)}
												options={tagList?.tags?.map((tag: any) => {
													return {
														label: tag?.name,
														value: tag?._id,
													};
												})}
											/>
										) : (
											<Flex flexWrap={'wrap'}>
												{areas?.map((area: any, idx: number) => (
													<Box
														key={idx}
														bg="#dddddd"
														m="4px"
														py="6px"
														px="10px"
														borderRadius="10px"
													>
														{area?.name}
													</Box>
												))}
											</Flex>
										)}
									</Box>
								</>
							)}
							<Box bg="#ffffff" p="32px" mb="32px" className="box-shadow">
								<Box
									display={{ xs: 'block', md: 'flex' }}
									justifyContent="space-between"
									mb="8px"
								>
									<Text
										fontFamily="Archivo-Bold"
										fontSize="22px"
										fontWeight="700"
										lineHeight="110%"
									>
										Shared notes
									</Text>
									<Box display={{ xs: 'block', md: 'flex' }} alignItems="center">
										{edit === 'sharedNotes' ? (
											<>
												<Button
													width={{ xs: '100%', md: 'unset' }}
													variant="secondary"
													onClick={() => {
														if (sharedNotes?.length <= 10000) {
															if (userType == 'coachee') {
																setSharedNotes(
																	details.sharedNotes
																		.draftForCoachee
																);
															} else if (userType == 'coach') {
																setSharedNotes(
																	details.sharedNotes
																		.draftForCoach
																);
															}
															setEdit('');
														} else {
															setSharedNotes('');
														}
													}}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<Text fontSize="14px">Cancel</Text>
												</Button>
												{((userType === 'coach' &&
													(currentSession?.sharedNotes?.draftForCoach ===
														'' ||
														currentSession?.sharedNotes
															?.draftForCoach !==
															currentSession?.sharedNotes
																?.content)) ||
													(userType === 'coachee' &&
														(currentSession?.sharedNotes
															?.draftForCoachee === '' ||
															currentSession?.sharedNotes
																?.draftForCoachee !==
																currentSession?.sharedNotes
																	?.content))) && (
													<Button
														width={{ xs: '100%', md: 'unset' }}
														variant="secondary"
														ml={{ xs: '0px', md: '4px' }}
														my={{ xs: '4px', md: '0px' }}
														onClick={() => {
															if (sharedNotes?.length <= 10000) {
																const newSharedNotes =
																	details.sharedNotes;
																if (userType == 'coachee') {
																	newSharedNotes.draftForCoachee =
																		sharedNotes;
																} else if (userType == 'coach') {
																	newSharedNotes.draftForCoach =
																		sharedNotes;
																}
																setDetails({
																	...details,
																	sharedNotes: newSharedNotes,
																});
																setEdit('');
																setUpdate(true);
															}
														}}
														mt={{ xs: '1rem', sm: 'unset' }}
													>
														<Text fontSize="14px">Save as Draft</Text>
													</Button>
												)}
												<Button
													width={{ xs: '100%', md: 'unset' }}
													variant="primary"
													onClick={() => {
														if (sharedNotes.length <= 10000) {
															const newSharedNotes =
																details.sharedNotes;
															newSharedNotes.draftForCoachee =
																sharedNotes;
															newSharedNotes.draftForCoach =
																sharedNotes;
															newSharedNotes.content = sharedNotes;
															setDetails({
																...details,
																sharedNotes: newSharedNotes,
															});
															setEdit('');
															setUpdate(true);
														}
													}}
													mt={{ xs: '1rem', sm: 'unset' }}
													ml={{ xs: '0px', md: '4px' }}
												>
													<Text fontSize="14px">Save and Share</Text>
												</Button>
											</>
										) : (
											<Button
												variant="secondary"
												onClick={() => {
													setEdit('sharedNotes');
												}}
												mt={{ xs: '1rem', sm: 'unset' }}
											>
												<Text fontSize="14px">Edit</Text>
											</Button>
										)}
									</Box>
								</Box>
								{edit === 'sharedNotes' ? (
									<Box mt={{ xs: '1rem', sm: 'unset' }}>
										{/* <TextArea
											rows="4"
											value={sharedNotes || ''}
											onChange={(e) => setSharedNotes(e.target.value)}
										/> */}
										<QuillEditor
											id="sharedNotes"
											initialContent={sharedNotes}
											placeholder="Shared Notes..."
											isExternalAttachment={false}
											heightInPx={'100px'}
											onContentChange={(value, text) => {
												setSharedNotes(value);
											}}
										/>
										{sharedNotes?.length > 10000 && (
											<Text color="#ff0000">
												Shared notes must be less than 10000 characters
											</Text>
										)}
									</Box>
								) : (
									<Box
										as="pre"
										fontStyle="Inter-Regular"
										fontSize="16px"
										color="#6b7280"
									>
										{/* {sharedNotes ? parse(Linkify(sharedNotes)) : ''} */}
										<QuillEditor
											initialContent={sharedNotes || ''}
											mode="view"
										/>
									</Box>
								)}
							</Box>
							<Box bg="#ffffff" p="32px" mb="32px" className="box-shadow">
								<Box
									display={{ xs: 'block', md: 'flex' }}
									alignItems="center"
									justifyContent="space-between"
									mb="8px"
								>
									<Text
										fontFamily="Archivo-Bold"
										fontSize="22px"
										fontWeight="700"
										lineHeight="110%"
									>
										Attachments
									</Text>
									{!upload && (
										<Button
											variant="secondary"
											onClick={() => {
												setUpload(true);
											}}
											mt={{ xs: '1rem', sm: 'unset' }}
										>
											<Text fontSize="14px">Upload attachment</Text>
										</Button>
									)}
								</Box>

								{details?.attachments?.map((file: any, idx: number) => {
									return user?._id === file?.uploadedBy ||
										file?.isShared !== false ? (
										<Flex
											key={idx}
											justifyContent="space-between"
											alignItems="center"
											my="8px"
											border="1px solid #555555"
											borderRadius="5px"
											p="5px"
										>
											<Link
												to={`${process.env.REACT_APP_S3_BASE_URL}/${file.key}`}
												target="_blank"
											>
												<Text
													fontFamily="semibold"
													fontSize="16px"
													lineHeight="145.9%"
												>
													{file?.key?.replace('users/', '')}
												</Text>
											</Link>
											{userType !== 'admin' && (
												<Box>
													{!file?.isShared && (
														<Button
															variant="transparent"
															type="button"
															onClick={(e) => {
																//setFileIndex(idx);
																setShareFileIndex(idx);
																e.stopPropagation();
															}}
														>
															Share
														</Button>
													)}
													{user?._id === file?.uploadedBy && (
														<Button
															variant="transparent"
															type="button"
															onClick={(e) => {
																setFileIndex(idx);
																e.stopPropagation();
															}}
														>
															Remove
														</Button>
													)}
												</Box>
											)}
										</Flex>
									) : null;
								})}
								{upload && (
									<AntdUploadArea
										relativePath="attachments/"
										key="attachments"
										label="attachment-upload"
										title="+ Add attachment"
										accept="*"
										callback={(response) => {
											message.loading(`Uploading...`);
											const tempObj = {
												key: response?.key,
												type: 1,
												uploadedBy: user?._id,
											};
											setFileList((fileList: any) => [...fileList, tempObj]);
											setDetails({
												...details,
												attachments: [...fileList, tempObj],
											});
											setUpdate(true);
										}}
									/>
								)}
							</Box>
							<Box bg="#ffffff" p="32px" mb="32px" className="box-shadow">
								<Box
									display={{ xs: 'block', md: 'flex' }}
									justifyContent="space-between"
									alignItems="center"
									mb="8px"
								>
									<Text
										fontFamily="Archivo-Bold"
										fontSize="22px"
										fontWeight="700"
										lineHeight="110%"
									>
										Session feedback
									</Text>

									{userType === 'coachee' && details.status == 5 && (
										<Link
											to={`/coachee/sessions/feedback/${id}?previousPage=/${userType}/sessions/${details?._id}&previousText=Sessions`}
										>
											<Button variant="secondary">
												<Text fontSize="14px">
													{feedback ? 'Edit' : '‘Complete'} feedback form
												</Text>
											</Button>
										</Link>
									)}
								</Box>
								{feedback && feedback[0] ? (
									<>
										<Box mb="2.4rem">
											<Text mb="8px" fontFamily="semibold">
												{feedback[0]?.rating}/10
											</Text>
											<ProgressBar
												text={'Profile completion'}
												percentage={`${feedback[0].rating}0`}
												type={1}
												height="8px"
											/>
										</Box>
										<Box
											display={{ xs: 'block', md: 'flex' }}
											justifyContent="space-between"
											mb="1.6rem"
										>
											{sortedArray?.map((obj: any) => (
												<Box
													width={{
														xs: '100%',
														md: '40%',
													}}
												>
													<Text
														fontSize="1.6rem"
														mb="1.6rem"
														fontFamily="semibold"
													>
														{obj?.answer}
													</Text>
													{obj?.answer && (
														<ul
															style={{
																marginLeft: '24px',
																marginBottom: '8px',
															}}
														>
															{obj?.questions?.map(
																(question: string) => (
																	<li
																		style={{
																			listStyleType: 'disc ',
																		}}
																	>
																		{question}
																	</li>
																)
															)}
														</ul>
													)}
												</Box>
											))}
										</Box>
										<Text fontSize="1.6rem" fontFamily="semibold">
											What did you find most useful in today’s session?
										</Text>
										<Text fontSize="1.6rem" mb="1.6rem" wordBreak="break-word">
											{feedback[0]?.learning || '-'}
										</Text>

										<Text fontSize="1.6rem" fontFamily="semibold">
											What one aspect could we do differently next time to
											make this an even better session?
										</Text>
										<Text fontSize="1.6rem" mb="1.6rem" wordBreak="break-word">
											{feedback[0]?.improvement || '-'}
										</Text>
									</>
								) : (
									<Text fontSize="1.6rem" mt="2rem" mb="1.6rem">
										Coachees can provide session feedback directly after each
										session or by clicking ‘Complete Feedback Form’ in the
										session history.
									</Text>
								)}
							</Box>
						</Box>
					</Box>
				</>
			) : (
				<Box
					height="calc(100vh - 233px)"
					borderRadius="5px"
					border="2px dashed #9CA3AF"
					display="flex"
					alignItems="center"
					justifyContent="center"
				>
					<Box textAlign="center">
						<Box>
							<Spin indicator={antIcon} />
						</Box>
						<Text as="span" fontSize="20px" fontFamily="medium" marginTop="24px">
							Loading...
						</Text>
					</Box>
				</Box>
			)}
			<Modal onCancel={hideModal} centered open={open} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Cancel Session
				</Text>
				<Text>Are you sure you want to cancel this session?</Text>
				<Flex alignItems="center" mt="16px">
					<Button
						onClick={async () => {
							hideModal();
							await deleteSession(id);
							navigate(`/coach/sessions`);
							// sendResponse('declined');
						}}
						className="sm"
						mr="5px"
					>
						Cancel Session
					</Button>
					<Button onClick={hideModal} variant="secondary" className="sm">
						Back
					</Button>
				</Flex>
			</Modal>
			<Modal onCancel={hideJoinSession} centered open={join} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Join the session
				</Text>
				<Text mb="8px">
					Coaches really value feedback. At the end of your session, you'll see a feedback
					form where you can rate the session. You'll also be able to give your coach some
					additional feedback to help them improve.
				</Text>
				<Button
					onClick={() => {
						if (details?.meta?.isExternal) {
							window.open(details.meetingUrl, '_blank');
							navigate(
								`/coachee/sessions/feedback/${id}?previousPage=/${userType}/sessions/${details?._id}&previousText=Sessions`
							);
						} else {
							window.open(`/meeting/preview/${details?._id}`, '_blank');
							hideJoinSession();
						}
					}}
					className="sm"
					mr="5px"
				>
					<Flex alignItems="center">
						<MemoVideo enabled width="24px" height="24px" stroke="#ffffff" />
						<Text pl="10px" fontSize="14px">
							Continue to session
						</Text>
					</Flex>
				</Button>
			</Modal>
			{fileIndex >= 0 && (
				<AskConfirmation
					title={'Delete Confirmation'}
					message={
						<Text>
							Are you sure you wish to delete this file? This action is irreversible.
						</Text>
					}
					visible={fileIndex >= 0}
					onClose={() => {
						setFileIndex(-1);
					}}
					onOk={() => {
						if (details.attachments?.length === 1) {
							setFileList([]);
							setDetails({
								...details,
								attachments: [],
							});
							setUpdate(true);
						} else {
							const newList = fileList.filter((file, i) => i !== fileIndex);
							setFileList(newList);
							setDetails({
								...details,
								attachments: newList,
							});
							setUpdate(true);
						}
						setFileIndex(-1);
					}}
					onOkText={'Delete'}
					showDeleteIcon={false}
				/>
			)}

			{shareFileIndex >= 0 && (
				<AskConfirmation
					title={'Share'}
					message={
						<Text>
							Are you sure you wish to share this file? This action is irreversible.
						</Text>
					}
					visible={shareFileIndex >= 0}
					onClose={() => {
						setShareFileIndex(-1);
					}}
					onOk={() => {
						if (details.attachments?.length > 0) {
							const newList = fileList.map((file, i) =>
								i === shareFileIndex ? { ...file, isShared: true } : file
							);
							setFileList(newList);
							setDetails({
								...details,
								attachments: newList,
							});
							setUpdate(true);
						}
						setShareFileIndex(-1);
					}}
					onOkText={'Confirm'}
					showDeleteIcon={false}
				/>
			)}
		</>
	);
};

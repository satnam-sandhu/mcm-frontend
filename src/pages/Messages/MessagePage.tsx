import { FC, useEffect, useRef, useCallback, useState } from 'react';
import { Box, Button, Flex, Text, Icon, Image, QuillEditor } from 'atoms';
import { LoadingOutlined, SendOutlined } from '@ant-design/icons';
import { Modal, Select, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import PageHeader from 'molecules/PageHeader';
import BodyContainer from 'molecules/BodyContainer';
import { useLocationQuery } from 'hooks/useLocationQuery';
import { Link } from 'react-router-dom';
import { SearchBar } from 'molecules/SearchBar/SearchBar';
import { TextEditor } from 'molecules/TextEditor/TextEditor';
import { profilePlaceholder } from 'helpers/common';
import { ChatItem } from './ChatItem';
import { ChannelItem } from './ChannelItem';
import _ from 'lodash';
import moment from 'moment';

import useConnections from 'pages/Connections/context/connections';
import useMessages from 'pages/Messages/context/messages';
import useAuth from 'pages/Auth/context/Authentication';
import { COACHEE_REGISTRATION_TYPE } from 'typings/enums/users';

export interface UsersProps { }

export const Message: FC<UsersProps> = (_props: UsersProps) => {
	const [otherType, setOtherType] = useState<string>('');
	const [searchedText, setSearchedText] = useState<string>('');
	const [users, setUsers] = useState<any[]>([]);
	const [allChannels, setAllChannels] = useState<any[]>([]);
	const [selectedChannel, setSelectedChannel] = useState<any>(null);
	const [newMessage, setNewMessage] = useState<boolean>(false);
	const [channelLoading, setChannelLoading] = useState<boolean>(true);
	const [loading, setLoading] = useState<boolean>(false);
	const [window1, setWindow] = useState<boolean>(true);
	const [to, setTo] = useState<any>(null);
	const [text, setText] = useState<any>('');
	const [content, setContent] = useState<any>('');
	const [sendTrigger, setSendTrigger] = useState<any>(false);
	const [initialValue, setInitialValue] = useState<any>({ value: '' });
	const [open, setOpen] = useState<any>(false);
	const [attachments, setAttachments] = useState<any>([]);

	const [newMessageCount, setNewMessageCount] = useState<number>(0);
	const [newMessageReceived, setNewMessageReceived] = useState<any>(null);

	const [messageObj, setMessageObj] = useState<any>(null);
	const [conversationObj, setConversationObj] = useState<any>(null);

	const channel = useRef<any>(null);
	const messageObserver = useRef<any>();
	const channelObserver = useRef<any>();

	const searchParams = useLocationQuery();

	const navigate = useNavigate();

	const {
		state: { currentPortal: userType, user, twilioClient },
	} = useAuth();

	const {
		state: { conversations, conversationList, message, messageList },
		actions: {
			getConversations,
			getChannel,
			setActiveConversation,
			leaveActiveChannel,
			resetState,
			getMoreMessage: getMoreMessageOfActiveChannel,
			getMoreChannel: getMoreChannelOfActiveChannel,
			sendMessage: sendMessageInActiveChannel,
		},
	} = useMessages();

	const {
		state: { list: connectionList, isConnectionNotActive },
		actions: { fetchAllConnections },
	} = useConnections();

	useEffect(() => {
		if (twilioClient) {
			setChannelLoading(true);
			setOtherType(userType == 'coach' ? 'coachee' : 'coach');
			fetchAllConnections({
				all: true,
				[userType]: user?._id,
				statuses: [1, 2, 5, 6, 7, 9, 10, 11, 12],
			});
			getConversations();
		}
	}, [twilioClient]);

	useEffect(() => {
		return () => {
			resetState();
		};
	}, []);

	useEffect(() => {
		setMessageObj(message);
	}, [message]);

	useEffect(() => {
		setConversationObj(conversations);
	}, [conversations]);

	useEffect(() => {
		if (twilioClient) {
			twilioClient.on('messageAdded', (message: any) => {
				setNewMessageReceived(message);
			});
			return () => {
				twilioClient.removeListener('messageAdded', () => { });
			};
		}
	}, [twilioClient]);

	useEffect(() => {
		mapUsersToConversation(users, false);
	}, [conversationList]);

	useEffect(() => {
		if (conversations && connectionList && otherType) {
			const users = connectionList?.connections
				?.filter(
					(connection: any) =>
						(userType == 'coachee' && connection?.[otherType]?.firstName) ||
						(userType == 'coach' &&
							connection?.[otherType]?.firstName &&
							connection?.[otherType]?.status === 1) // If coachee active user only showing
				)
				?.map((connection: any) => {
					return {
						name: `${connection?.[otherType]?.firstName} ${connection?.[otherType]?.lastName}`,
						email: connection?.[otherType]?.email,
						connectionId: connection?._id,
						id: connection?.[otherType]?._id,
						img: connection?.[otherType]?.images?.[0],
						lastMessagenotRead: false,
						connectionDetails: connection,
					};
				});

			setUsers(users);
			mapUsersToConversation(users);
			const newMessage: any = searchParams?.newMessage;
			if (newMessage) {
				handleNewMessage();
			}
			setChannelLoading(false);
		}
	}, [conversations, connectionList, otherType]);

	useEffect(() => {
		if (to) {
			let room = [to, user?._id].sort().join('');
			getOrCreateChannel(room);
			setTo(null);
			setNewMessage(false);
		}
	}, [to]);

	useEffect(() => {
		if (selectedChannel) {
			setText('');
			setContent('');
			setInitialValue({ value: selectedChannel?.draft || '' });
			setAttachments([]);
			setActiveConversation(selectedChannel?.channel);
			const newChannelList: any = [...allChannels];
			const idx = newChannelList.findIndex(
				(obj: any) => obj?.key === selectedChannel?.channel?.sid
			);
			if (idx > 0 && newChannelList.length > 0) {
				newChannelList[idx].count = 0;
			}
			setAllChannels(newChannelList);
			if (!window1) {
				setWindow((lastState) => !lastState);
			}
		}
	}, [selectedChannel?.user?.id]);

	// useEffect(() => {
	// 	sendTrigger && sendMessage()
	// 	setSendTrigger(false);
	// }, [sendTrigger]);

	useEffect(() => {
		if (newMessageReceived && newMessageReceived?.index === 1) {
			window.location.reload();
			//navigate(0);
		}
		if (newMessageReceived) {
			if (newMessageReceived?.channel?.uniqueName !== selectedChannel?.channel?.uniqueName) {
				const newChannelList: any = [...allChannels];
				const idx = newChannelList.findIndex(
					(obj: any) => obj?.key === newMessageReceived?.channel?.sid
				);
				newChannelList[idx].count += 1;
				setAllChannels(newChannelList);
			}
			setNewMessageReceived(null);
		}
	}, [newMessageReceived]);

	useEffect(() => {
		const sumOfNewMessage = allChannels?.reduce(function (acc, obj) {
			return acc + obj?.count;
		}, 0);
		setNewMessageCount(sumOfNewMessage);
	}, [allChannels]);

	const lastMessageRef: any = useCallback(
		(node: any) => {
			if (loading) return;
			if (messageObserver.current) messageObserver.current.disconnect();
			messageObserver.current = new IntersectionObserver((entries) => {
				if (entries[0].isIntersecting) {
					getMoreMessage();
				}
			});
			if (node) messageObserver.current.observe(node);
		},
		[loading]
	);
	const lastChannelRef: any = useCallback(
		(node: any) => {
			if (loading) return;
			if (channelObserver.current) channelObserver.current.disconnect();
			channelObserver.current = new IntersectionObserver((entries) => {
				if (entries[0].isIntersecting) {
					getMoreChannels();
				}
			});
			if (node) channelObserver.current.observe(node);
		},
		[channelLoading]
	);

	const mapUserToSingleConversation = (channel: any, users: any[]) => {
		const otherId = channel?.uniqueName?.replace(user?._id, '');
		const otherUser = users?.find((u) => u.id === otherId);

		return {
			user: otherUser ?? null,
			channel: channel,
			key: channel?.sid,
			room: channel.uniqueName,
			lastUpdated: channel?.attributes?.[user?._id]?.lastUpdated,
			draft: '',
			count: 0,
			connectionDetails: otherUser?.connectionDetails,
		};
	};
	const mapUsersToConversation = (users: any, setActiveChannel = true) => {
		const filteredConversation = conversationList?.filter((conv: any) => conv.uniqueName) || [];
		const allChannels1 = filteredConversation?.map((conv: any) => {
			return mapUserToSingleConversation(conv, users);
		});
		allChannels1.sort((a: any, b: any) => b.lastUpdated - a.lastUpdated);
		const filteredUserChannels = _.uniqBy(allChannels1, 'key')?.filter((ch) => ch.user);
		if (filteredUserChannels?.length === 1) {
			setSelectedChannel(filteredUserChannels[0]);
		}
		if (setActiveChannel && filteredUserChannels?.length > 0) {
			setSelectedChannel(filteredUserChannels[0]);
		}
		const lc = filteredUserChannels.map((fc: any) => {
			const idx = allChannels?.findIndex((obj: any) => obj?.key === fc?.key);
			if (idx >= 0) {
				fc.count = allChannels[idx].count;
			}
			return fc;
		});
		setAllChannels(lc);
	};
	const getOrCreateChannel = async (room: string) => {
		if (room && room !== '') {
			setChannelLoading(true);
			const isChatPresent = allChannels.find((channel) => channel.room === room);
			if (!isChatPresent) {
				const newChannel = await getChannel(room);
				// console.log('newChannel: ', newChannel);
				const newChannelWithUsers = mapUserToSingleConversation(newChannel, users);
				setSelectedChannel(newChannelWithUsers);
				setAllChannels((lastChannels) => [newChannelWithUsers, ...lastChannels]);
			} else {
				setSelectedChannel(isChatPresent);
			}
			setChannelLoading(false);
		}
	};
	const leaveChannel = async () => {
		setChannelLoading(true);
		leaveActiveChannel();
		setChannelLoading(false);
	};
	const sendMessage = async () => {
		if ((text && String(text).trim()) || attachments.length > 0) {
			let newContent: any = content;
			if (attachments.length > 0) {
				attachments.map((attach: any) => {
					newContent += `<a href='${attach.url}' target='_blank'>${attach.name}</a><br/>`;
				});
			}
			const payload = {
				[userType]: user?._id,
				[otherType]: selectedChannel?.channel?.uniqueName?.replace(user?._id, ''),
				//content: newContent.replaceAll('<p><br></p>', ''),
				content: newContent,
				connectionId: selectedChannel?.user?.connectionId,
				connectionDetails: selectedChannel?.user?.connectionDetails,
			};

			// console.log('selectedChannel', selectedChannel);
			setText('');
			setContent('');
			setInitialValue({ value: '' });
			setAttachments([]);
			await sendMessageInActiveChannel(payload);
		}
	};
	const storeMessage = (text: string, selectedChannel: any) => {
		if (text !== '') {
			selectedChannel.draft = text;
			const idx = [...allChannels].findIndex((obj: any) => obj.key === selectedChannel.key);
			setAllChannels([
				...allChannels.slice(0, idx),
				selectedChannel,
				...allChannels.slice(idx + 1),
			]);
		}
	};

	const handleNewMessage = () => {
		setNewMessage(true);
		setSelectedChannel(null);
		setWindow(true);
	};
	const showModal = () => {
		setOpen(true);
	};
	const hideModal = () => {
		setOpen(false);
	};

	const getMoreMessage = () => {
		getMoreMessageOfActiveChannel(messageObj);
	};
	const getMoreChannels = async () => {
		getMoreChannelOfActiveChannel(conversationObj);
	};

	return (
		<>
			<PageHeader
				title="Your Messages"
				pl="10px"
				fontSize={window?.screen?.width < 767 ? '21px' : null}
				display="flex!important"
			>
				<Box display="flex" position="static">
					{newMessageCount > 0 && (
						<Tag
							color="#4BB7BA"
							style={{
								borderRadius: '20px',
								minWidth: '30px',
								fontWeight: '600',
								fontSize: 'medium',
								margin: 'auto 0px',
								position: 'absolute',
								left: '220px',
								top: '8px',
							}}
						>
							{newMessageCount} new
						</Tag>
					)}

					{users?.length > 0 && (
						<Button className="md" onClick={handleNewMessage} disabled={channelLoading}>
							<Flex>
								<Icon name="messages" width="1.3rem" height="1.5rem" mr="1.3rem" />{' '}
								New Message
							</Flex>
						</Button>
					)}
				</Box>
			</PageHeader>
			<BodyContainer bg="#FFFFFF">
				{channelLoading ? (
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
								<LoadingOutlined style={{ fontSize: 24 }} spin />
							</Box>
							<Text as="span" fontSize="20px" fontFamily="medium" marginTop="24px">
								Loading...
							</Text>
						</Box>
					</Box>
				) : allChannels.length === 0 && !newMessage ? (
					<Box
						height="calc(100vh - 233px)"
						borderRadius="5px"
						border="2px dashed #9CA3AF"
						display="flex"
						alignItems="center"
						justifyContent="center"
					>
						{users?.length === 0 ? (
							<>
								{userType === 'coachee' && (
									<Flex
										alignItems="center"
										justifyContent="center"
										flexDirection={'column'}
										minHeight="300px"
									>
										<>
											<Text
												fontFamily="Archivo-Bold"
												fontSize="22.62px"
												mb="1.6rem"
											>
												No coaches added yet
											</Text>
											<Text fontSize="16px" mb="1.6rem">
												Add coach to get started with My Coaching Place
											</Text>

											{user?.meta?.profileCompleted &&
												isConnectionNotActive &&
												COACHEE_REGISTRATION_TYPE.ORGANIZATION_CODE_INVITE && (
													<Flex alignItems="center">
														<Link
															to={`/coachee/connections/search?previousPage=/coachee/connections&previousText=Connections`}
														>
															<Button>
																<Flex>
																	<Icon
																		name="plus"
																		width="1.3rem"
																		mr="1.3rem"
																	/>{' '}
																	Find me a coach
																</Flex>
															</Button>
														</Link>
													</Flex>
												)}
										</>
									</Flex>
								)}
								{userType === 'coach' && (
									<Flex
										alignItems="center"
										justifyContent="center"
										flexDirection={'column'}
										minHeight="300px"
										mb="8rem"
										px="3rem"
									>
										<>
											<Text
												fontFamily="Archivo-Bold"
												fontSize="22.62px"
												mb="1.6rem"
											>
												No coachees added yet
											</Text>
											<Text fontSize="16px" mb="1.6rem">
												Add coachees to get started with My Coaching Place
											</Text>

											<Flex alignItems="center">
												<Link
													to={`/coach/connections/invite?previousPage=/coach/connections&previousText=Connections`}
												>
													<Button>
														<Flex>
															<Icon
																name="plus"
																width="1.3rem"
																mr="1.3rem"
															/>{' '}
															Onboard a coachee
														</Flex>
													</Button>
												</Link>
											</Flex>
										</>
									</Flex>
								)}
							</>
						) : (
							<Box textAlign="center">
								<Text
									as="span"
									fontSize="22px"
									fontFamily="bold"
									marginBottom="12px"
								>
									No messages yet
								</Text>
								<Text marginBottom="12px">
									Your recent messages will be shown here
								</Text>
								<Button
									variant="secondary"
									className="md"
									onClick={handleNewMessage}
								>
									<Flex>
										<Icon
											name="messages"
											width="1.3rem"
											height={'1.5rem'}
											mr="1.3rem"
											fill="secondary.50"
										/>{' '}
										New Message
									</Flex>
								</Button>
							</Box>
						)}
					</Box>
				) : (
					<Box display="flex" height="calc(100vh - 233px)" borderRadius="5px">
						<Box
							minWidth={{
								md: '25%',
								sm: `${!window1 ? '100%' : '0%'}`,
								xs: `${!window1 ? '100%' : '0%'}`,
							}}
							overflow="hidden"
							height="100%"
							display="flex"
							flexDirection="column"
							borderRight="1px solid #9CA3AF44"
						>
							<Box padding="15px">
								<SearchBar
									placeholder="Search"
									onSearch={(e: any) => setSearchedText(e)}
								/>
							</Box>

							<Box flexGrow="1" overflow="auto">
								{newMessage && (
									<Box
										display="flex"
										alignItems="center"
										bg="secondary.50"
										color="#FFF"
										padding="15px 30px"
										cursor="pointer"
									>
										<Box minWidth="4px" mr="4px"></Box>
										<Box width="36px" min-width="36px" className="profileImage">
											<Image
												//src={PROFILE_PLACEHOLDER}
												src={profilePlaceholder({})}
												alt="profile image"
												height="3.2rem"
												width="3.2rem"
												objectfit="contain"
												m="auto"
												borderRadius="50%"
												overflow="hidden"
											/>
										</Box>
										<Box paddingLeft="10px" alignItems="center" flexGrow="1">
											<Text
												fontSize="h5"
												fontFamily="semibold"
												width="70%"
												truncate
												color="#FFF"
											>
												New Messages
											</Text>
											<Text color="#FFFFFFbb">Just Now</Text>
										</Box>
									</Box>
								)}
								{allChannels.length > 0 &&
									_.uniqBy(allChannels, 'key')
										?.filter(
											(channel) =>
												searchedText === '' ||
												channel.user.name
													.toLowerCase()
													.includes(searchedText.toLowerCase())
										)
										?.map((singleChannel: any, i: number) => {
											const isLastElement = allChannels.length === i + 1;
											return isLastElement ? (
												<ChannelItem
													key={singleChannel.key}
													channel={singleChannel}
													ref={lastChannelRef}
													onClick={() => {
														setNewMessage(false);
														if (
															singleChannel?.key ===
															selectedChannel?.channel?.sid
														) {
															setWindow((lastWindow) => !lastWindow);
														}
														setSelectedChannel((lastChannel: any) => {
															storeMessage(text, lastChannel);
															return singleChannel;
														});
														channel.current = singleChannel.channel;
													}}
													selectedChannel={selectedChannel}
												/>
											) : (
												<ChannelItem
													key={singleChannel.key}
													channel={singleChannel}
													onClick={() => {
														setNewMessage(false);
														if (
															singleChannel?.key ===
															selectedChannel?.channel?.sid
														) {
															setWindow((lastWindow) => !lastWindow);
														}
														setSelectedChannel((lastChannel: any) => {
															storeMessage(text, lastChannel);
															return singleChannel;
														});
														channel.current = singleChannel.channel;
													}}
													selectedChannel={selectedChannel}
												/>
											);
										})}
							</Box>
						</Box>
						<Box
							minWidth={{
								md: '75%',
								sm: `${window1 ? '100%' : '0%'}`,
								xs: `${window1 ? '100%' : '0%'}`,
							}}
							overflow="auto"
							height="100%"
							display="flex"
							flexDirection="column"
						>
							{/* Profile Section */}
							<Box padding="10px" height="70px" borderBottom="1px solid #9CA3AF44">
								{newMessage ? (
									<Box display="flex" height="100%" alignItems="center">
										<Text fontSize="h5" marginRight="6px">
											To:
										</Text>
										<Select
											showSearch
											placeholder="Select a connection"
											bordered={false}
											style={{ width: '100%' }}
											optionLabelProp="label"
											onChange={(values) => {
												setTo(values);
											}}
											filterOption={(input: any, option: any) => {
												return (
													option.key
														.toLowerCase()
														.indexOf(input.toLowerCase()) >= 0 ||
													option.value
														.toLowerCase()
														.indexOf(input.toLowerCase()) >= 0 ||
													option.label
														.toLowerCase()
														.indexOf(input.toLowerCase()) >= 0
												);
											}}
										>
											{_.uniqBy(users, 'id')
												?.filter((user1: any) => user1?.id !== user?._id)
												?.map((user1: any) => (
													<Select.Option
														key={user1?.id}
														value={user1?.id}
														label={user1?.name}
													>
														<Flex>
															<Box
																width="36px"
																min-width="36px"
																className="profileImage"
															>
																<Image
																	src={profilePlaceholder(
																		{
																			profileImage:
																				user1?.img,
																		},
																		true
																	)}
																	alt="profile image"
																	height="3.2rem"
																	width="3.2rem"
																	objectfit="cover"
																	m="auto"
																	borderRadius="50%"
																	overflow="hidden"
																/>
															</Box>
															<Box
																paddingLeft="10px"
																alignItems="center"
																flexGrow="1"
															>
																<Text fontSize="h5">
																	{user1?.name}
																</Text>
															</Box>
														</Flex>
													</Select.Option>
												))}
										</Select>
									</Box>
								) : (
									<Box
										display="flex"
										justifyContent="space-between"
										alignItems="center"
									>
										<Box display="flex">
											{selectedChannel && (
												<Button
													variant="transparent"
													display={{ xs: 'bloxk', md: 'none' }}
													onClick={() => {
														setWindow((lastWindow) => !lastWindow);
													}}
													className="sm"
												>
													←
												</Button>
											)}
											<Text
												as="label"
												fontSize={{
													xs: 'h5',
													md: 'h4',
												}}
												lineHeight="2"
												color="primary.50"
												fontFamily="medium"
											>
												{selectedChannel?.user?.name}
											</Text>
										</Box>
										{!newMessage && selectedChannel && (
											<Box display="flex" alignItems="center">
												<Button
													variant="secondary"
													className="xs"
													display={{ xs: 'none', md: 'block' }}
													onClick={() => {
														navigate(
															`/${userType}/other-profile/${selectedChannel?.user?.id}`
														);
													}}
												>
													<Text>{`View ${otherType} Profile`}</Text>
												</Button>
												<Button
													variant="secondary"
													className="xs"
													marginLeft="10px"
													onClick={showModal}
												>
													<Icon
														name="deleteIcon"
														width="1.3rem"
														fill="#9CA3AF"
													/>
												</Button>
											</Box>
										)}
									</Box>
								)}
							</Box>
							{/* Earlier Messages */}
							<Box
								position="relative"
								padding="10px"
								flexGrow="1"
								overflow="auto"
								display="flex"
								flexDirection="column-reverse"
								overflowX="hidden"
							>
								{loading && (
									<Box
										zIndex="10"
										display="flex"
										justifyContent="center"
										alignItems="center"
										position="absolute"
										height="100%"
										width="100%"
										bg="#fff"
									>
										<LoadingOutlined style={{ fontSize: 24 }} spin />
										<Text
											as="span"
											fontSize="20px"
											fontFamily="medium"
											marginLeft="8px"
										>
											Loading...
										</Text>
									</Box>
								)}
								<Box>
									{selectedChannel &&
										messageList.length > 0 &&
										_.uniqBy(messageList, 'index')
											?.filter((message: any) =>
												moment(message?.dateCreated).isAfter(
													moment(
														selectedChannel?.channel?.attributes?.[
															user?._id
														]?.joinedAt
													).format()
												)
											)
											?.map((message: any, i) => {
												return i === 0 ? (
													<ChatItem
														key={message.index}
														message={message}
														selectedChannel={selectedChannel}
														ref={lastMessageRef}
													/>
												) : (
													<ChatItem
														key={message.index}
														message={message}
														selectedChannel={selectedChannel}
													/>
												);
											})}
									{!newMessage &&
										!loading &&
										messageList.length === 0 &&
										selectedChannel && (
											<Text>Send a text to start chat....</Text>
										)}
								</Box>
							</Box>
							{/* Rich Text Editor */}
							{!newMessage && selectedChannel && (
								<Box padding="10px" className="relative">
									{/* <TextEditor
										// initialContent=""
										initialContent={initialValue}
										heightInPx="100px"
										onContentChange={(value, text) => {
											setText(text);
											setContent(value);
										}}
										handleReturn={(e: any, value: string, text: string) => {
											if (!e.shiftKey && !e.altKey && !e.ctrlKey) {
												setText(text);
												setContent(value);
												setSendTrigger(true);
											}
										}}
										onAttachmentsChanged={(attachments) => {
											setAttachments(attachments);
										}}
										isExternalAttachment={true}
										allowImageUpload={true}
									/> */}
									<QuillEditor
										initialContent={initialValue}
										placeholder="Write something..."
										isExternalAttachment={true}
										onContentChange={(value, text) => {
											setText(text);
											setContent(value);
										}}
										onAttachmentsChanged={(attachments) => {
											setAttachments(attachments);
										}}
										handleReturn={() => {
											sendMessage();
										}}
										heightInPx={'80px'}
										keyPressOption={true}
									/>
									<Button
										variant="primary"
										fontFamily="semibold"
										px="30px"
										py="10px"
										type="submit"
										display={{
											xs: 'none',
											md: 'block',
										}}
										className="absolute"
										zIndex="10"
										disabled={text === '' && attachments?.length == 0}
										bottom="20px"
										right="20px"
										onClick={sendMessage}
									>
										Send
									</Button>
									<Button
										variant="primary"
										fontFamily="semibold"
										px="30px"
										py="10px"
										type="submit"
										display={{
											xs: 'block',
											md: 'none',
										}}
										className="sm absolute"
										zIndex="10"
										// disabled={text === '' && attachments?.length==0}
										bottom="20px"
										right="20px"
										onClick={sendMessage}
									>
										<SendOutlined />
									</Button>
								</Box>
							)}
						</Box>
					</Box>
				)}
			</BodyContainer>
			<Modal onCancel={hideModal} centered open={open} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Delete message thread ?
				</Text>
				<Text as="span">
					Are you sure you wish to delete this message thread? This action will not delete
					the thread in the recipient’s account, and it is irreversible.
				</Text>
				<Box display="flex" mt="16px" alignItems="center">
					<Button
						onClick={() => {
							hideModal();
							leaveChannel();
						}}
						className="sm"
						mr="5px"
					>
						<Flex justifyContent="center">
							<Icon name="deleteIcon" width="1.3rem" mr="4px" />
							Delete
						</Flex>
					</Button>
					<Button onClick={hideModal} variant="secondary" className="sm">
						Cancel
					</Button>
				</Box>
			</Modal>
		</>
	);
};

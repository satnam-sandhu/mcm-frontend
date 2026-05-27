import { useEffect, useState } from 'react';
import { useReducer } from 'react';
import { toast as message } from 'react-toastify';

import { createAction, createContainer, createReducer } from 'utils/context';
import moment from 'moment';
import useAuth from 'pages/Auth/context/Authentication';
import useConnections from 'pages/Connections/context/connections';

export type MessageState = {
	conversations: any;
	conversationList: any[];
	activeConversation: any;
	message: any;
	messageList: any;
	newMessageCount: number;
};

const initialState: MessageState = {
	conversations: null,
	conversationList: [],
	activeConversation: null,
	message: null,
	messageList: [],
	newMessageCount: 0,
};

const actions = {
	getConversations: createAction('GET_CONVERSATIONS'),
	addConversation: createAction('ADD_CONVERSATION'),
	updateConversationList: createAction('UPDATE_CONVERSATION_LIST'),
	setActiveConversation: createAction('SET_ACTIVE_CONVERSATION'),
	updateMessageList: createAction('UPDATE_MESSAGES_LIST'),
	// handleMessageAdded: createAction('HANDLE_MESSAGES_ADDED'),
	getMoreMessage: createAction('GET_MORE_MESSAGES'),
	getMoreChannels: createAction('GET_MORE_CHANNELS'),
	resetState: createAction('RESET_STATE'),
};

const userReducer = createReducer<MessageState>({
	[`${actions.getConversations}`]: (state, { payload }) => ({
		...state,
		conversations: payload,
		conversationList: payload?.items,
	}),
	[`${actions.addConversation}`]: (state, { payload }) => ({
		...state,
		conversationList: [payload, ...state?.conversationList],
	}),
	[`${actions.updateConversationList}`]: (state, { payload }) => ({
		...state,
		conversationList: payload,
	}),
	[`${actions.setActiveConversation}`]: (state, { payload }) => ({
		...state,
		activeConversation: payload?.channel,
		message: payload?.message,
		messageList: payload?.message?.items || [],
	}),
	[`${actions.updateMessageList}`]: (state, { payload }) => ({
		...state,
		message: payload,
		messageList: payload?.items || [],
	}),
	// [`${actions.handleMessageAdded}`]: (state, { payload }) => {
	// 	if (payload?.channel?.uniqueName !== state.activeConversation?.uniqueName) {
	// 		return {
	// 			...state,
	// 			newMessageCount:
	// 				payload?.message?.author !== payload?.userId
	// 					? state.newMessageCount + 1
	// 					: state.newMessageCount,
	// 		};
	// 	}
	// },
	[`${actions.getMoreMessage}`]: (state, { payload }) => {
		return {
			...state,
			message: payload,
			messageList: [...payload?.items, ...state?.messageList],
		};
	},
	[`${actions.getMoreChannels}`]: (state, { payload }) => {
		return {
			...state,
			conversations: payload,
			conversationList: [...state.conversationList, payload?.items],
		};
	},
	[`${actions.resetState}`]: () => {
		return {
			conversations: null,
			conversationList: [],
			activeConversation: null,
			message: null,
			messageList: [],
			newMessageCount: 0,
		};
	},
});

export const {
	useContext: useMessages,
	Context: MessageContext,
	Provider: MessageProvider,
} = createContainer(() => {
	const [state, dispatch] = useReducer(userReducer, {
		...initialState,
	});

	const {
		state: { user, twilioClient },
		actions: { postMessageCount },
	} = useAuth();

	const {
		actions: { updateSingleConnection },
	} = useConnections();

	const [updateMessageReceived, setUpdateMessageReceived] = useState<any>(null);
	const [addedMessageReceived, setAddedMessageReceived] = useState<any>(null);

	useEffect(() => {
		if (twilioClient) {
			twilioClient.on('messageAdded', (message: any) => {
				setAddedMessageReceived(message);
				// dispatch(actions.handleMessageAdded({ message, userId: user?._id }));
			});
			twilioClient.on('channelJoined', (channel: any) => {
				dispatch(actions.addConversation(channel));
			});
			return () => {
				twilioClient.on('messageAdded', () => { });
				twilioClient.on('channelJoined', () => { });
			};
		}
	}, [twilioClient]);

	useEffect(() => {
		if (state?.activeConversation) {
			state?.activeConversation.on('messageUpdated', (message: any) => {
				setUpdateMessageReceived(message?.message);
			});
			return () => {
				state?.activeConversation.removeListener('messageUpdated', () => { });
			};
		}
	}, [state?.activeConversation]);

	useEffect(() => {
		if (updateMessageReceived) {
			handleMessageListChange(updateMessageReceived);
			setUpdateMessageReceived(null);
		}
	}, [updateMessageReceived]);
	useEffect(() => {
		if (addedMessageReceived) {
			handleMessageListChange(addedMessageReceived);
			setAddedMessageReceived(null);
		}
	}, [addedMessageReceived]);

	const handleMessageListChange = async (newMessage: any) => {
		if (newMessage?.channel?.uniqueName === state.activeConversation?.uniqueName) {
			const channel = await getChannel(newMessage?.channel?.uniqueName);
			const msg = await getMessages(channel);
			dispatch(actions.updateMessageList(msg));
		}
	};

	const getConversations = async (callback?: (data: any) => void) => {
		try {
			const conversation = await twilioClient.getSubscribedChannels();
			// conversation.items.map((channel:any)=>(channel.delete()));
			dispatch(actions.getConversations(conversation));
		} catch (error) {
			message.error(error.message);
			console.log('error: ', error);
		}
	};
	const setActiveConversation = async (channel: any, callback?: (data: any) => void) => {
		try {
			// console.log("channel before message", channel);
			const msg = await channel.getMessages();
			const payload = {
				channel: channel,
				message: msg,
			};
			await dispatch(actions.setActiveConversation(payload));
		} catch (error) {
			message.error(error.message);
			console.log('error: ', error);
		}
	};
	const joinChannel = async (channel: any) => {
		if (channel?.status !== 'joined') {
			const newChannel = await channel?.join().catch((err: any) => console.log(err));
			if (newChannel)
				newChannel.updateAttributes({
					...newChannel.attributes,
					[user?._id]: {
						lastUpdated: moment().format(),
						joinedAt: moment().format(),
					},
				});
			// await newChannel.add(newChannel?.uniqueName?.replace(user?._id,"")).catch((err:any) => console.log("error: ", err))
			// console.log("Till joined")
		}
		dispatch(actions.addConversation(channel));
	};
	const getChannel = async (room: string) => {
		try {
			// const conversation = await twilioClient.peekConversationBySid("CH6865ec83f0304140bf5d7005070254b9");
			const conversation = await twilioClient.getChannelByUniqueName(room);
			await joinChannel(conversation);
			return conversation;
		} catch {
			try {
				const conversation = await twilioClient?.createChannel({
					attributes: {
						[user?._id]: {
							lastUpdated: moment().format(),
							joinedAt: moment().format(),
						},
						[room.replace(user?._id, '')]: {
							lastUpdated: moment().format(),
							joinedAt: moment().format(),
						},
					},
					friendlyName: room,
					uniqueName: room,
				});
				await joinChannel(conversation);
				return conversation;
			} catch (e) {
				message.error('Unable to create channel. Please reload the page');
				console.log('e: ', e);
			}
		}
	};
	const leaveActiveChannel = async () => {
		const currentChannel = state?.activeConversation;
		const members = await currentChannel?.getMembers();
		try {
			if (members?.length == 1) {
				await currentChannel.delete();
				message.success('Message thread deleted successfully');
			} else {
				await currentChannel.leave();
				message.success('Message thread deleted successfully');
			}
		} catch (e) {
			await currentChannel.leave();
			message.success('Message thread deleted successfully');
		} finally {
			if (state?.conversationList.length == 1) {
				dispatch(actions.updateConversationList([]));
			} else {
				getConversations();
			}
		}

		// try {
		// 	await currentChannel.leave();
		// 	getConversations();
		// 	message.success('Message thread deleted successfully');
		// } catch (e) {
		// 	message.error('Unable to delete channel. Please reload this page');
		// 	console.error('Error in delete channel: ', e);
		// }

		// 	get Active channel
		// 	get members in active channel
		// try
		// 	{
		// 		if member is 1
		// 			delete
		// 				else
		// 					leave
		// 	}catch {
		// 		leave
		// 		if (conversationList > 1) {
		// 			getAllconversations
		// 		} else { set list =[]
		// 		}
		// 	}
	};
	const sendMessage = async (payload: any) => {
		const currentChannel = payload?.channel || state?.activeConversation;
		try {
			const otherId = currentChannel?.uniqueName?.replace(user?._id, '');
			const members = await currentChannel?.getMembers();
			if (members.length == 1) {
				await currentChannel.add(otherId).catch((err: any) => console.log('error: ', err));
				currentChannel.updateAttributes({
					...currentChannel.attributes,
					[otherId]: {
						lastUpdated: moment().format(),
						joinedAt: moment().format(),
					},
				});
			}
			if (payload?.channel) {
				setTimeout(async () => {
					const message = await currentChannel?.sendMessage(payload?.content);
					if (message == 0) {
						await updateSingleConnection(
							{
								meta: {
									...payload?.connectionDetails?.meta,
									firstMessage: true,
								},
							},
							payload?.connectionId
						);
					}
					const newAttributes = JSON.parse(JSON.stringify(currentChannel.attributes));
					newAttributes[user?._id].lastUpdated = moment().format();
					newAttributes[otherId].lastUpdated = moment().format();
					currentChannel.updateAttributes(newAttributes);
					// delete payload.content
					delete payload.connectionId;
					if (payload.channel) {
						delete payload.channel;
					}
					postMessageCount(payload);
				}, 500);
			} else {
				const message = await currentChannel?.sendMessage(payload.content);
				if (message == 0) {
					await updateSingleConnection(
						{
							meta: {
								...payload?.connectionDetails?.meta,
								firstMessage: true,
							},
						},
						payload?.connectionId
					);
				}
				const newAttributes = JSON.parse(JSON.stringify(currentChannel.attributes));
				newAttributes[user?._id].lastUpdated = moment().format();
				newAttributes[otherId].lastUpdated = moment().format();
				currentChannel.updateAttributes(newAttributes);
				// delete payload.content
				delete payload.connectionId;
				if (payload.channel) {
					delete payload.channel;
				}
				postMessageCount(payload);
			}
			// const newAttributes = {
			// 	[user?._id]: {
			// 		...currentChannel.attributes[user?._id],
			// 		lastUpdated: moment().format()
			// 	},
			// 	[otherId]: {
			// 		...currentChannel.attributes[user?._id],
			// 		lastUpdated: moment().format()
			// 	},
			// }
		} catch (e) {
			message.error('Unable to send message. Please reload this page');
			console.error('Error in send message: ', e);
		}
	};
	const getMessages = async (channel: any = null) => {
		const currentChannel = channel || state?.activeConversation;
		try {
			const payload = await currentChannel.getMessages();
			// console.log("currentChannel: ", currentChannel)
			// console.log("currentChannel payload: ", payload)
			dispatch(actions.updateMessageList(payload));
			return payload;
		} catch (e) {
			console.log('Error to get messages: ', e);
		}
	};
	const getMoreMessage = async (message: any) => {
		const currentMessages = message || state?.message;
		try {
			// console.log('currentMessages: ', currentMessages);
			if (currentMessages?.hasPrevPage) {
				const newMessages = await currentMessages.prevPage();
				// console.log('newMessages: ', newMessages);
				dispatch(actions.getMoreMessage(newMessages));
			}
		} catch (e) {
			console.log('Error to get messages: ', e);
		}
	};
	const getMoreChannel = async (conversations: any) => {
		const currentChannel = conversations || state?.conversations;
		try {
			if (currentChannel?.hasPrevPage) {
				const newChannels = await currentChannel.prevPage();
				dispatch(actions.getMoreChannels(newChannels));
			}
		} catch (e) {
			console.log('Error to get messages: ', e);
		}
	};
	const resetState = async () => {
		dispatch(actions.resetState());
	};

	return {
		state,
		actions: {
			getConversations,
			setActiveConversation,
			getChannel,
			leaveActiveChannel,
			getMessages,
			sendMessage,
			getMoreMessage,
			getMoreChannel,
			resetState,
		},
	};
});

export default useMessages;

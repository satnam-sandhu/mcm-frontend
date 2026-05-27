import React from 'react';
import { FC, useState, useEffect } from 'react';
import { Box, Text, Image } from 'atoms';

import { profilePlaceholder } from 'helpers/common';
import MemoCircleIcon from 'assets/icons/Circle';
import moment from 'moment';

import useAuth from 'pages/Auth/context/Authentication';
import useMessages from 'pages/Messages/context/messages';
export interface UsersProps {
	channel: any;
	onClick: any;
	selectedChannel: any;
	ref?: any;
}

export const ChannelItem: FC<UsersProps> = React.forwardRef((_props: UsersProps, ref: any) => {
	const { channel, onClick, selectedChannel } = _props;
	const [lastUpdated, setLastUpdated] = useState<string>('');
	const [channelUpdatedAt, setChannelUpdatedAt] = useState<any>(
		channel?.lastUpdate || moment().format()
	);

	const {
		state: { user },
	} = useAuth();

	const {
		state: { messageList },
	} = useMessages();

	useEffect(() => {
		const timer = setInterval(() => {
			setLastUpdated(moment(channelUpdatedAt).fromNow());
		}, 1000);
		return () => {
			clearInterval(timer);
		};
	}, [channelUpdatedAt]);

	useEffect(() => {
		if (channel) {
			getChannelAttributes();
		}
	}, [channel, messageList]);

	const getChannelAttributes = async () => {
		// console.log("newAttributes: ", newAttributes);
		if (selectedChannel?.channel?.sid === channel?.channel?.sid) {
			const lastUpdatedTime = moment(
				messageList[messageList?.length - 1]?.dateCreated
			).isAfter(moment(channel?.channel?.attributes?.[user?._id]?.joinedAt))
				? moment(messageList[messageList?.length - 1]?.dateCreated).format()
				: moment(channel?.channel?.attributes?.[user?._id]?.joinedAt).format();

			setChannelUpdatedAt(lastUpdatedTime);
			setLastUpdated(moment(channelUpdatedAt).fromNow());
		} else {
			const lastUpdatedTime = moment(
				channel?.channel?.attributes?.[user?._id]?.lastUpdated
			).format();
			setChannelUpdatedAt(lastUpdatedTime);
			setLastUpdated(moment(channelUpdatedAt).fromNow());
		}
	};

	const contact = channel.user;
	const isSelectedChannel = selectedChannel?.channel?.sid === channel?.channel?.sid;

	//console.log('channel', channel?.channel?.entity?.data?.lastMessage);

	// const handleMessageAdded = (message: any) => {
	// 	console.log("New message added")
	// 	// console.log("isNotSelectedChannel: ", !isSelectedChannel)
	// 	// console.log("msg Received: ", message?.author !== user?._id)
	// 	if (!isSelectedChannel && message?.author !== user?._id) {
	// 		setCount((lastCount: number) => (lastCount + 1));
	// 		handleMessageAdded(channel);
	// 	}
	// }
	// const getCount = async () => {
	// 	const count = await channel.channel.getUnconsumedMessagesCount();
	// 	// return count;
	// 	setCount(count);
	// };
	// getCount();

	return (
		<Box
			ref={ref}
			display="flex"
			alignItems="center"
			bg={isSelectedChannel ? 'secondary.50' : '#FFF'}
			color={isSelectedChannel ? '#FFF' : ''}
			padding="15px 30px"
			cursor="pointer"
			className={isSelectedChannel ? '' : 'bghover'}
			overflow="hidden"
			onClick={() => onClick()}
		>
			<Box minWidth="4px" mr="1rem">
				{channel?.count > 0 && (
					<MemoCircleIcon fill={isSelectedChannel ? '#FFF' : '#1F4ECB'} />
				)}
			</Box>
			<Box width="36px" min-width="36px" className="profileImage">
				<Image
					src={profilePlaceholder({ profileImage: contact?.img }, true)}
					alt="profile image"
					height="3.2rem"
					width="3.2rem"
					objectfit="cover"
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
					color={isSelectedChannel ? '#FFF' : ''}
					// minWidth="120px"
				>
					{contact?.name}
				</Text>
				{channel?.channel?.entity?.data?.lastMessage && (
					<Text color={isSelectedChannel ? '#FFFFFFbb' : '#000000BB'}>
						{lastUpdated === 'a few seconds ago' ? 'just now' : lastUpdated}
					</Text>
				)}
			</Box>
		</Box>
	);
});

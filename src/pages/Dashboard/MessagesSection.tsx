import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
//import parse from 'html-react-parser';
import ReactQuill from 'react-quill';

import { Box, Flex, Image, Text, Button } from 'atoms';
import { profilePlaceholder } from 'helpers/common';
//import useConnections from 'pages/Connections/context/connections';

import useConnections from 'pages/Connections/context/connections';
import useMessages from 'pages/Messages/context/messages';
import useAuth from 'pages/Auth/context/Authentication';

export type MessagesSectionProps = {
	userType?: string;
};

export const MessagesSection: FC<MessagesSectionProps> = ({ userType }) => {
	const {
		state: { user, twilioClient },
	} = useAuth();

	const {
		state: { conversationList },
		actions: { getConversations },
	} = useMessages();

	const {
		state: { list: connectionList },
		actions: { fetchAllConnections },
	} = useConnections();

	const [allChannels, setAllChannels] = useState<any[]>([]);

	useEffect(() => {
		if (twilioClient) {
			fetchAllConnections({ all: true, [userType]: user?._id });
			getConversations();
		}
	}, [twilioClient]);
	useEffect(() => {
		if (conversationList?.length > 0 && connectionList?.connections?.length > 0) {
			const otherType = userType == 'coach' ? 'coachee' : 'coach';
			const users = connectionList?.connections
				?.filter((connection: any) => connection?.[otherType]?.firstName)
				?.map((connection: any) => {
					return {
						name: `${connection?.[otherType]?.firstName} ${connection?.[otherType]?.lastName}`,
						img: connection?.[otherType]?.images?.[0],
						connectionId: connection?._id,
						id: connection?.[otherType]?._id,
					};
				});
			mapUsersToConversation(users);
		}
	}, [conversationList, connectionList]);

	// useEffect(() => {
	// 		console.log("Channels: ", allChannels);
	// 		// allChannels?.map((ch) => {
	// 		// 	console.log("Channels last message:", ch?.channel?.lastMessage())
	// 		// })
	// }, [allChannels]);

	const mapUsersToConversation = async (users: any) => {
		const filteredConversation = conversationList?.filter((conv: any) => conv.uniqueName) || [];
		const mappedChannels = filteredConversation?.map((conv: any) => {
			const otherId = conv?.uniqueName?.replace(user?._id, '');
			const otherUser = users?.find((u: any) => u.id === otherId);
			return {
				user: otherUser ?? null,
				channel: conv,
				key: conv?.sid,
				message: null,
				lastUpdated: conv?.attributes?.[user?._id]?.lastUpdated,
			};
		});
		const filterAllChannels = mappedChannels?.filter((chan) => chan.user);
		filterAllChannels.sort((a: any, b: any) => b.lastUpdated - a.lastUpdated);
		const channelwithMsg = await getChannelWithMsg(filterAllChannels?.slice(0, 2));
		setAllChannels(channelwithMsg);
	};
	const getChannelWithMsg = async (channels: any[]) => {
		if (channels?.length > 0) {
			const msg1 = await channels[0].channel?.getMessages();
			channels[0].message = msg1?.items?.findLast((message: any) => {
				if (
					!(
						message?.body.startsWith('<deleted>') ||
						message?.body.includes(`<~delete for ${user?._id}~>`) ||
						moment(message?.dateCreated).isBefore(
							moment(channels[0]?.channel?.attributes?.[user?._id]?.joinedAt)
						)
					)
				)
					return true;
				return false;
			});
			if (channels?.length > 1) {
				const msg2 = await channels[1].channel?.getMessages();
				channels[1].message = msg2?.items?.findLast((message: any) => {
					if (
						!(
							message?.body.startsWith('<deleted>') ||
							message?.body.includes(`<~delete for ${user?._id}~>`) ||
							moment(message?.dateCreated).isBefore(
								moment(channels[1]?.channel?.attributes?.[user?._id]?.joinedAt)
							)
						)
					)
						return true;
					return false;
				});
			}
		}
		return channels;
	};

	// let messages = [
	// 	{
	// 		_id: 'dsdsd1',
	// 		name: 'My Profile',
	// 		message:
	// 			'Hi Tom, just wanted to check in. Lorem ipsum dolor sit amet consectetur. Lectus quis cursus arcu massa sit in euismod cursu',
	// 	},
	// 	{
	// 		_id: 'dsdsd2',
	// 		name: 'My Profile 2',
	// 		message:
	// 			'Hi Tom, just wanted to check in. Lorem ipsum dolor sit amet consectetur. Lectus quis cursus arcu massa sit in euismod cursu',
	// 	},
	// ];

	let messagesList = allChannels?.filter((channel: any) => channel?.message);

	return (
		<>
			<Flex
				justifyContent={'space-between'}
				mb="2.4rem"
				display={{ xs: 'block!important', sm: 'flex!important' }}
			>
				<Text fontFamily="Archivo-Bold" fontSize="22.62px">
					Your recent messages
				</Text>
				<Flex display={{ xs: 'block!important', md: 'flex!important' }}>
					<Link to={`/${userType}/messages`}>
						<Button
							variant="secondary"
							mt={{ xs: '1rem', sm: 'auto' }}
							width={{ xs: '100%', sm: 'unset' }}
						>
							View messages
						</Button>
					</Link>
					<Link to={`/${userType}/messages?newMessage=true`}>
						<Button
							mt={{ xs: '1rem', sm: 'auto' }}
							ml={{ xs: '0rem', sm: '1rem' }}
							width={{ xs: '100%', sm: 'unset' }}
						>
							New Message
						</Button>
					</Link>
				</Flex>
			</Flex>

			{messagesList?.length > 0 ? (
				<Flex
					padding="2.4rem"
					bg="white.0"
					style={{ gap: '2.4rem' }}
					className="box-shadow"
					display={{ xs: 'block!important', md: 'flex!important' }}
				>
					{messagesList?.map((channel: any, i: number) => {
						let value1 = channel?.message?.body
							.replace(`<~delete for ${channel.message.author}~>`, '')
							.replace(
								`<~delete for ${channel?.channel?.uniqueName?.replace(
									user?._id,
									''
								)}~>`,
								'' || ''
							);
						return (
							<Box
								justifyContent="space-between"
								alignItems="center"
								key={channel?.key}
								color="primary.50"
								cursor="pointer"
								width={{
									xs: '100%',
									md: `${messagesList?.length == 1 ? '100%' : '50%'}`,
								}}
								//onClick={() => handleRedirect(message)}
								mb={{ xs: '1.5rem', md: 'unset' }}
							>
								<Flex justifyContent="flex-start" alignItems="center">
									<Image
										src={profilePlaceholder(channel?.user?.img, true)}
										alt="profile image"
										height="48px"
										width="48px"
										objectfit={'contain'}
										borderRadius="50%"
										overflow="hidden"
									/>
									<Box paddingLeft="12px">
										<Text fontFamily="semibold" lineHeight="145.9%">
											{channel?.user?.name}
										</Text>
										<Text
											fontSize="14px"
											color="primary.150"
											lineHeight="145.9%"
										>
											{moment(channel?.message?.dateCreated).format(
												'MMM DD YYYY, h:mm a'
											)}
										</Text>
									</Box>
								</Flex>
								<Box mt="1.6rem" p="1.6rem" bg="grey.150" borderRadius="6px">
									<p
										style={{
											maxWidth: '100%',
											display: '-webkit-box',
											WebkitBoxOrient: 'vertical',
											WebkitLineClamp: 3,
											overflow: 'hidden',
											textOverflow: 'ellipsis',
											minHeight: '61px',
											wordBreak: 'break-all',
										}}
									>
										{/* {parse(
											channel?.message?.body
												.replace(
													`<~delete for ${channel.message.author}~>`,
													''
												)
												.replace(
													`<~delete for ${channel?.channel?.uniqueName?.replace(
														user?._id,
														''
													)}~>`,
													''
												) || ''
										)} */}

										<ReactQuill
											value={value1 || ''}
											readOnly={true}
											modules={{ toolbar: false }}
											className="quill-view"
										/>
									</p>
								</Box>
							</Box>
						);
					})}
				</Flex>
			) : (
				<Flex
					border="1px dashed #9CA3AF"
					borderRadius="5px"
					alignItems="center"
					justifyContent="center"
					flexDirection="column"
					height="200px"
					textAlign="center"
				>
					<Text
						color="primary.50"
						fontFamily="semibold"
						lineHeight="110%"
						width="100%"
						mb="1.6rem"
						fontSize="16px"
					>
						No messages yet
					</Text>
					<Text width="100%">Your recent messages will be shown here</Text>
				</Flex>
			)}
		</>
	);
};

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import parse from 'html-react-parser';
import ReactQuill from 'react-quill';

import { Box, Flex, Image, Text, Button } from 'atoms';
import { profilePlaceholder } from 'helpers/common';
//import useConnections from 'pages/Connections/context/connections';

import useConnections from 'pages/Connections/context/connections';
import useMessages from 'pages/Messages/context/messages';
import useAuth from 'pages/Auth/context/Authentication';

interface ConnectionLastMessageProps {
	connectionDetails: any;
}

export const MessageCard: React.FC<ConnectionLastMessageProps> = ({
	connectionDetails,
}: ConnectionLastMessageProps) => {
	const [lastMessage, setLastMessage] = useState(null);

	const {
		state: { user, currentPortal: userType },
	} = useAuth();

	const {
		state: { activeConversation: channel, messageList },
	} = useMessages();

	useEffect(() => {
		if (channel && messageList?.length > 0) {
			const lm = messageList?.findLast((message: any) => {
				if (
					!(
						message?.body.startsWith('<deleted>') ||
						message?.body.includes(`<~delete for ${user?._id}~>`) ||
						moment(message?.dateCreated).isBefore(
							moment(channel?.attributes?.[user?._id]?.joinedAt)
						)
					)
				)
					return true;
				return false;
			});
			let nonAuthor: any = channel?.attributes ? Object.keys(channel?.attributes) : [];

			if (nonAuthor?.length > 0) {
				nonAuthor = nonAuthor?.filter((x: any) => x !== user?._id)?.[0];
			}

			let value1: string =
				lm?.body
					?.replace(`<~delete for ${user?._id}~>`, '')
					?.replace(`<~delete for ${nonAuthor}~>`, '') || '';

			setLastMessage({
				...lm,
				body: value1,
			});
		}

		return () => {
			setLastMessage(null);
		};
	}, [connectionDetails, connectionDetails?._id, channel, messageList]);

	return (
		<>
			{lastMessage ? (
				<>
					<Flex
						justifyContent={'space-between'}
						mb="2.4rem"
						display={{ xs: 'block!important', sm: 'flex!important' }}
					>
						<Text fontFamily="Archivo-Bold" fontSize="22.62px">
							Messages
						</Text>
						<Flex>
							<Link to={`/${userType}/messages`}>
								<Button variant="secondary" mt={{ xs: '1rem', sm: 'auto' }}>
									View all messages
								</Button>
							</Link>
						</Flex>
					</Flex>
					<Box color="primary.50" cursor="pointer" bg="#ffffff" p="24px" mb="24px">
						<Flex justifyContent="flex-start" alignItems="center">
							<Image
								src={profilePlaceholder(user)}
								alt="profile image"
								height="48px"
								width="48px"
								objectfit={'contain'}
								borderRadius="50%"
								overflow="hidden"
							/>
							<Box paddingLeft="12px">
								<Text fontFamily="semibold" lineHeight="145.9%">
									{`${user?.firstName} ${user?.lastName}`}
								</Text>
								<Text fontSize="14px" color="primary.150" lineHeight="145.9%">
									{moment(lastMessage?.dateCreated).format('MMM DD YYYY, h:mm a')}
								</Text>
							</Box>
						</Flex>
						<Box mt="1.6rem" p="1.6rem" bg="grey.150" borderRadius="6px">
							<Text width="100%" lineHeight="145.9%" color="primary.150">
								<ReactQuill
									value={lastMessage?.body || ''}
									readOnly={true}
									modules={{ toolbar: false }}
									className="quill-view"
								/>
							</Text>
						</Box>
					</Box>
				</>
			) : (
				<>
					<Flex
						justifyContent={'space-between'}
						mb="2.4rem"
						display={{ xs: 'block!important', sm: 'flex!important' }}
					>
						<Text fontFamily="Archivo-Bold" fontSize="22.62px">
							Messages
						</Text>
					</Flex>
					<Flex
						alignItems="center"
						justifyContent="center"
						flexDirection={'column'}
						minHeight="200px"
						border="1px dashed #9CA3AF"
						mb="2rem"
					>
						<>
							<Text fontFamily="Archivo-Bold" fontSize="22.62px" mb="1.6rem">
								No message yet
							</Text>
						</>
					</Flex>
				</>
			)}
		</>
	);
};

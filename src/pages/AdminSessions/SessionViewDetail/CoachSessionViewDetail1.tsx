import { FC, useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { toast as message } from 'react-toastify';
import { Linkify } from 'utils/helpers';
import parse from 'html-react-parser';
import { Box, Button, Grid, Text, Flex, Tag, Image } from 'atoms';
import useAuth from 'pages/Auth/context/Authentication';
import BodyContainer from 'molecules/BodyContainer';
// import { MessageCard } from './MessageCard';
import { CoachUserCard } from './CoachUserCard';
import { ConnectionCard } from './ConnectionCard';
import { profilePlaceholder } from 'helpers/common';
//import { PROFILE_PLACEHOLDER } from 'settings/constants';
import { AskConfirmation } from 'molecules/AskConfirmation';
import { AddAdditionalSession } from './AddAdditionalSession';

import useConnections from 'pages/Connections/context/connections';
import useMessages from 'pages/Messages/context/messages';

export interface CoachSessionViewDetailProps {
	userType: string;
}

export const CoachSessionViewDetail: FC<CoachSessionViewDetailProps> = ({
	userType,
	..._props
}: CoachSessionViewDetailProps) => {
	const { id }: any = useParams();

	// const channel = useRef<any>(null);

	const [showSessionModal, setSessionModal] = useState<boolean>(false);
	//const [selectedChannel, setSelectedChannel] = useState<any>(null);

	const {
		state: { currentConnection: connectionDetails },
		actions: { getOne, updateConnection, getTwilioToken },
	} = useConnections();

	const [breakConnection, setBreakConnection]: any = useState(false);
	const [lastMessage, setLastMessage] = useState<any>(false);
	const [isOwnMessage, setIsOwnMessage] = useState<any>(false);
	const [nonAuthor, setNonAuthor] = useState<any>(false);

	const {
		state: { currentPortal, user },
	} = useAuth();

	const {
		actions: {
			getChannel,
			getMessages: getMessageFromChannel,
			sendMessage: sendMessageInActiveChannel,
		},
	} = useMessages();

	useEffect(() => {
		if (id) getOne(id);
	}, []);

	// useEffect(() => {
	// 	getClient();
	// }, []);

	// const getToken = async (email: string) => {
	// 	if (email) {
	// 		const response = await axios.get(`${process.env.REACT_APP_API_HOST}/twilio/${email}`);

	// 		const { data } = response.data;
	// 		return data.token;
	// 	}
	// };
	// const getClient = async () => {
	// 	let user = JSON.parse(localStorage.getItem('user') || '');
	// 	let email = user?.user ? user.user.email : user.email;
	// 	try {
	// 		const token = await getTwilioToken(email);
	// 		client.current = await Chat.Client.create(token);
	// 	} catch {
	// 		message.error(`Unable to get token, please reload this page`);
	// 	}
	// };
	// const getChannel = async (room: string) => {
	// 	let channel;
	// 	try {
	// 		channel = await client.current.getChannelByUniqueName(room);
	// 		return channel;
	// 	} catch {
	// 		setLastMessage(null);
	// 	}
	// };

	const getMessages = async () => {
		try {
			const senderId = user?._id;
			const receiverId = connectionDetails?.coachee?._id;
			const room = [senderId, receiverId].sort().join('');
			const channel: any = await getChannel(room); // created a channel to send message
			if (channel) {
				const messages = await getMessageFromChannel(channel);
				if (messages && messages?.items?.length > 0) {
					const validMessage = messages?.items?.findLast((message: any) => {
						if (
							!(
								message?.body.startsWith('<deleted>') ||
								message?.body.includes(`<~delete for ${senderId}~>`)
							)
						)
							return true;
						return false;
					});
					const isOwnMessage = validMessage?.author === senderId;
					const nonAuthor = validMessage?.channel?.channelState?.uniqueName?.replace(
						validMessage.author,
						''
					);
					setLastMessage(validMessage);
					console.log('Message body: ', validMessage?.body);
					setIsOwnMessage(isOwnMessage);
					setNonAuthor(nonAuthor);
				}
			}
		} catch (e) {
			console.log(e);
			setLastMessage(null);
		}
	};

	useEffect(() => {
		if (twilioClient && !lastMessage) {
			getMessages();
		}
	}, [twilioClient]);

	let TagTypes = connectionDetails?.preference?.[currentPortal]?.tagTypes;

	let focusAreas = TagTypes?.[2]?.tags;
	// let sectorExperience = CareerExperienceOptions?.filter(
	// 	(x: any) => parseInt(x?.value) === userData?.preference?.[key]?.experienceInYears
	// );
	let sectorExperience = TagTypes?.[0]?.tags;
	let seniority = TagTypes?.[1]?.tags;

	let name =
		userType === 'coach'
			? `${connectionDetails?.coachee?.firstName || 'N/A'} ${
					connectionDetails?.coachee?.lastName || 'N/A'
			  }`
			: `${connectionDetails?.coach?.firstName || 'N/A'} ${
					connectionDetails?.coach?.lastName || 'N/A'
			  }`;

	let organizationName =
		userType === 'coach'
			? connectionDetails?.coachee?.organizationVerticalCodes?.[0]?.organizationVertical
					?.organization?.name ||
			  connectionDetails?.coachee?.anonymousOrganization ||
			  ' N/A'
			: 'N/A';
	return (
		<>
			<Flex justifyContent="space-between">
				<Box>
					<Flex>
						<Box>
							{' '}
							<Image
								// src={
								// 	connectionDetails?.images?.fileName
								// 		? `${connectionDetails?.images?.basePath}/${connectionDetails?.images?.directoryName}/${connectionDetails?.images?.fileName}`
								// 		: PROFILE_PLACEHOLDER
								// }
								src={profilePlaceholder(connectionDetails)}
								alt="profile image"
								height="6.4rem"
								width="6.4rem"
								objectfit="contain"
								m="auto"
								borderRadius="120px"
								overflow="hidden"
								border="1px solid #E5E7EB"
							/>
						</Box>
						<Box ml="1rem">
							{' '}
							<Text fontFamily="Archivo-Bold" fontSize="28.43px" lineHeight="110%">
								{name}
							</Text>
							<Text mt="5px" mb="1.6rem" fontSize={'1.6rem'} color="#374151">
								{organizationName || 'N/A'}
							</Text>
						</Box>
					</Flex>
				</Box>

				{/* {connectionDetails?.status !== 'completed' && (
					<Button
						className="md"
						onClick={() => {
							setBreakConnection(true);
						}}
					>
						Complete Connection
					</Button>
				)} */}
			</Flex>

			<Grid gridTemplateColumns="75% 23%" style={{ gap: '3.2rem' }} mt="2rem">
				<BodyContainer bg="transparent">
					<Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					>
						<Flex justifyContent="space-between">
							<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
								Sessions
							</Text>
							<Button variant="secondary">View all sessions</Button>
						</Flex>

						<ConnectionCard />
						<ConnectionCard />

						<Flex justifyContent="space-between">
							<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
								Messages
							</Text>
							<Button variant="secondary">View all sessions</Button>
						</Flex>

						{/* <MessageCard message={lastMessage} isOwnMessage={isOwnMessage} nonAuthor={ nonAuthor } /> */}
						{lastMessage ? (
							lastMessage?.body.startsWith('<deleted>') ? (
								<>
									<Box
										bg="#CDCDCD"
										color="#000000AA"
										padding="10px"
										borderRadius="5px"
										fontStyle="italic"
									>
										This message was deleted
									</Box>
								</>
							) : (
								<Box
									bg={isOwnMessage ? 'secondary.50' : '#F9FAFB'}
									color={isOwnMessage ? '#FFFFFF' : '#374151'}
									padding="10px"
									borderRadius="5px"
								>
									<Box>
										{parse(
											Linkify(
												lastMessage?.body?.body
													.replace(
														`<~delete for ${lastMessage.body.author}~>`,
														''
													)
													.replace(`<~delete for ${nonAuthor}~>`, '')
											) || ''
										)}
									</Box>
								</Box>
							)
						) : (
							'N/A'
						)}

						<Flex justifyContent="space-between">
							<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mt="3rem" mb="2.4rem">
								Experience
							</Text>
						</Flex>

						<Box
							p="2.4rem"
							bg="#FFF"
							boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
							borderRadius="5px"
							border="1px solid #E5E7EB"
						>
							<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mb="1rem">
								Focus areas
							</Text>
							<Flex style={{ gap: '8px' }} flexWrap="wrap">
								{focusAreas?.map((x: any) => <Tag>{x?.name}</Tag>) || 'N/A'}
							</Flex>

							<Text
								fontFamily="semibold"
								fontSize="h5"
								lineHeight="h5"
								mt="1.6rem"
								mb="1rem"
							>
								Sector experience
							</Text>
							<Flex style={{ gap: '8px' }} flexWrap="wrap">
								{sectorExperience?.map((x: any) => <Tag>{x?.name}</Tag>) || 'N/A'}
							</Flex>

							<Text
								fontFamily="semibold"
								fontSize="h5"
								lineHeight="h5"
								mt="1.6rem"
								mb="1rem"
							>
								Seniority
							</Text>
							<Flex style={{ gap: '8px' }} flexWrap="wrap">
								{seniority?.map((x: any) => <Tag>{x?.name}</Tag>) || 'N/A'}
							</Flex>

							<Text
								fontFamily="semibold"
								fontSize="h5"
								lineHeight="h5"
								mt="1.6rem"
								mb="1rem"
							>
								Bio
							</Text>
							<Text fontSize="1.6rem">
								<div
									className="vieweditorcontent"
									dangerouslySetInnerHTML={{
										__html: connectionDetails?.preferences?.coach?.bio || 'N/A',
									}}
								></div>
							</Text>
						</Box>
					</Box>
				</BodyContainer>

				<Box>
					<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
						Profile
					</Text>

					<Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						bg="#FFF"
						border="1px solid #E5E7EB"
					>
						<CoachUserCard
							item={
								userType === 'coach'
									? connectionDetails?.coachee
									: connectionDetails?.coach
							}
							userType={userType}
						/>
					</Box>
				</Box>
			</Grid>

			{showSessionModal && (
				<AddAdditionalSession
					show={showSessionModal}
					onClose={() => setSessionModal(false)}
					onSubmit={(formValues) => {}}
				/>
			)}

			{breakConnection && (
				<AskConfirmation
					title={'Complete Connection'}
					message={
						<Text>
							Are you sure you wish to complete this connection? This action is
							irreversible.
						</Text>
					}
					visible={breakConnection}
					onClose={() => {
						setBreakConnection(false);
					}}
					onOk={() => {
						updateConnection({ ...connectionDetails, status: 'completed' }, () => {
							setBreakConnection(false);
						});
					}}
					onOkText={'Complete Connection'}
					showDeleteIcon={false}
				/>
			)}
		</>
	);
};

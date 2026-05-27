import React from 'react';
import { Text, Box, Flex, Image } from 'atoms';

import dummy from 'assets/images/dummy-image.png';

interface SessionFormProps {
	defaultValue?: any;
	arrayIndex?: number;
	item?: any;
	type?: any;
	addSession?: any;
	message?: any;
	isOwnMessage?: any;
	nonAuthor?: any;
}

export const MessageCard: React.FC<SessionFormProps> = ({
	defaultValue = null,
	item,
	arrayIndex,
	addSession,
	type = 'coach',
	...props
}: SessionFormProps) => {
	const [initialValue, setInitialValue]: any = React.useState(defaultValue);
	React.useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [item, defaultValue, defaultValue?.coachee, defaultValue?.coach, defaultValue?.userId]);

	return (
		<>
			<Box
				bg="#FFF"
				p="2.4rem"
				boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
				borderRadius="5px"
				border="1px solid #E5E7EB"
			>
				<Box style={{ gap: '1rem' }}>
					{type === 'coach' ? (
						<Flex width="100%">
							<Box>
								<Image
									src={dummy}
									alt="profile image"
									height="3.2rem"
									width="3.2rem"
									objectfit="contain"
									m="auto"
									borderRadius="24px"
									overflow="hidden"
									border="1px solid #E5E7EB"
								/>
							</Box>
							<Box ml="1rem">
								{' '}
								<Text fontFamily="semibold">
									{item?.coach?.firstName || item?.firstName || 'N/A'}{' '}
									{item?.coach?.lastName || item?.lastName || ''}
								</Text>
								<Text color="#374151">2 hours ago</Text>
							</Box>
						</Flex>
					) : (
						<Flex width="100%">
							<Box>
								{' '}
								<Image
									// src={
									// 	ASSET_ENDPOINT + user?.profiles?.coach?.profileImage ||
									// 	ProfilePlaceHolderImage
									// }
									src={dummy}
									alt="profile image"
									height="3.2rem"
									width="3.2rem"
									objectfit="contain"
									m="auto"
									borderRadius="24px"
									overflow="hidden"
									border="1px solid #E5E7EB"
									//style={{ border: '1px solid #E5E7EB' }}
								/>
							</Box>
							<Box ml="1rem">
								<Text fontFamily="semibold">
									{item?.coachee?.firstName || 'N/A'}{' '}
									{item?.coachee?.lastName || ''}
								</Text>
								<Text color="#374151">2 hours ago</Text>
							</Box>
						</Flex>
					)}

					<Text mt="3rem">
						Hi Tom, just wanted to check in. Lorem ipsum dolor sit amet consectetur.
						Lectus quis cursus arcu massa sit in euismod cursus…
					</Text>
				</Box>
			</Box>
		</>
	);
};

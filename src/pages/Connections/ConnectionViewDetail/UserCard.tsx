import React from 'react';
import { Text, Box, Flex, Image } from 'atoms';
//import { PROFILE_PLACEHOLDER } from 'settings/constants';
import moment from 'moment';

import { EnumKeyFromValue, EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';
import { profilePlaceholder, phoneNumberFormat } from 'helpers/common';

interface SessionFormProps {
	defaultValue?: any;
	arrayIndex?: number;
	item?: any;
	type?: any;
	addSession?: any;
	editSessionPackage?: any;
	connectionDetails?: any;
}

export const UserCard: React.FC<SessionFormProps> = ({
	defaultValue = null,
	item,
	type = 'coach',
	editSessionPackage,
	connectionDetails,
}: SessionFormProps) => {
	const [initialValue, setInitialValue]: any = React.useState(defaultValue);

	// const [showHistory, setShowHistory] = useState(false);

	React.useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [item, defaultValue, defaultValue?.coachee, defaultValue?.coach, defaultValue?.userId]);

	return (
		<>
			<Box p="2.4rem">
				<Box style={{ gap: '1rem' }}>
					{type === 'coach' ? (
						<Flex width="100%">
							<Box>
								<Image
									// src={
									// 	item?.images?.fileName
									// 		? `${item?.images?.basePath}/${item?.images?.directoryName}/${item?.images?.fileName}`
									// 		: PROFILE_PLACEHOLDER
									// }
									src={profilePlaceholder(item)}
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
								<Text>Coach</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.coach?.firstName || item?.firstName || 'N/A'}{' '}
									{item?.coach?.lastName || item?.lastName || ''}
								</Text>
							</Box>
						</Flex>
					) : (
						<Flex width="100%">
							<Box>
								{' '}
								<Image
									// src={
									// 	item?.images?.fileName
									// 		? `${item?.images?.basePath}/${item?.images?.directoryName}/${item?.images?.fileName}`
									// 		: PROFILE_PLACEHOLDER
									// }
									src={profilePlaceholder(item)}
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
								<Text>Coachee</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.coachee?.firstName || item?.firstName || 'N/A'}{' '}
									{item?.coachee?.lastName || item?.lastName || ''}
								</Text>
							</Box>
						</Flex>
					)}

					{type === 'coach' ? (
						<>
							<Box width="100%">
								<Text>Email address</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.coach?.email || item?.email || 'N/A'}
								</Text>
							</Box>
							{item?.phone && (
								<Box width="100%">
									<Text>Phone number</Text>
									<Text fontFamily="semibold" mb="1.6rem">
										{/* {item?.coach?.countryCode || item?.countryCode ? '+' : ''}
										{item?.coach?.countryCode || item?.countryCode || ''}{' '}
										{item?.coach?.phone || item?.phone || 'N/A'} */}
										{phoneNumberFormat(
											item?.coach?.countryCode || item?.countryCode,
											item?.coach?.phone || item?.phone
										)}
									</Text>
								</Box>
							)}
							<Box width="100%">
								<Text>Training provider</Text>
								<Text fontFamily="semibold" mb="1.6rem">
									{item?.coach?.school?.name || item?.school?.name || 'N/A'}
								</Text>
							</Box>
						</>
					) : (
						<>
							<Box width="100%">
								<Text>Email address</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.coachee?.email || item?.email || 'N/A'}
								</Text>
							</Box>
							{item?.phone && (
								<Box width="100%">
									<Text>Phone number</Text>
									<Text fontFamily="semibold" mb="1.6rem">
										{/* {item?.coachee?.countryCode || item?.countryCode ? '+' : ''}
										{item?.coachee?.countryCode || item?.countryCode || ''}{' '}
										{item?.coachee?.phone || item?.phone || 'N/A'} */}
										{phoneNumberFormat(
											item?.coachee?.countryCode || item?.countryCode,
											item?.coachee?.phone || item?.phone
										)}
									</Text>
								</Box>
							)}

							<Box width="100%">
								<Text>Organisation</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.coachee?.organization?.name ||
										connectionDetails?.organization?.name ||
										connectionDetails?.organizationVerticalCode
											?.organizationVertical?.organization?.name ||
										'N/A'}
								</Text>
							</Box>

							<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />

							<Box width="100%">
								<Text>Next Session</Text>
								<Text fontFamily="semibold" mb="1.6rem">
									{connectionDetails?.nextSession?.startDateTime
										? moment(
												connectionDetails?.nextSession?.startDateTime
										  ).format('Do MMMM, hh:mm a')
										: 'TBC'}
								</Text>
							</Box>

							<Box width="100%">
								<Text>Completed sessions</Text>
								<Text fontFamily="semibold" mb="1.6rem">
									{connectionDetails?.organizationVerticalCode
										? `${
												connectionDetails?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.completed || 0
										  } / ${
												connectionDetails?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.total || 0
										  }`
										: `${
												connectionDetails?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.completed || 0
										  }`}
								</Text>
							</Box>

							<Box width="100%">
								<Text>Chemistry session</Text>
								<Text fontFamily="semibold" mb="1.6rem">
									{/* {connectionDetails?.meta?.chemistrySession ? 'Yes' : 'No'} */}
									{connectionDetails?.meta?.chemistrySession
										? 'Completed'
										: connectionDetails?.meta?.walkthroughSessionScheduled
										? 'Scheduled'
										: 'N/A'}
								</Text>
							</Box>

							<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />

							<Box width="100%">
								<Text>Session Package</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{connectionDetails?.sessionPackage?.label || 'N/A'}
								</Text>
							</Box>

							{connectionDetails?.organization &&
								connectionDetails?.organizationVerticalCode && (
									<Box width="100%" mb="1rem">
										<Text
											color="secondary.50"
											fontFamily="semibold"
											cursor="pointer"
											onClick={() => {
												editSessionPackage();
											}}
										>
											Edit Session Package
										</Text>
									</Box>
								)}
							<Box width="100%">
								<Text>Status</Text>
								<Text
									fontFamily="semibold"
									mb="1.6rem"
									wordBreak="break-word"
									textTransform="capitalize"
								>
									{EnumKeyFromValue(
										CONNECTION_STATUS,
										connectionDetails?.status
									)?.toLowerCase()}
								</Text>
							</Box>
							{connectionDetails?.reasons?.length > 0 && (
								<Box width="100%">
									<Text>Reason</Text>
									<Text
										fontFamily="semibold"
										mb="1.6rem"
										wordBreak="break-word"
										textTransform="capitalize"
									>
										{connectionDetails?.reasons?.[0] || 'N/A'}
									</Text>
								</Box>
							)}
							{connectionDetails?.description && (
								<Box width="100%">
									<Text>Description</Text>
									<Text
										fontFamily="semibold"
										mb="1.6rem"
										wordBreak="break-word"
										textTransform="capitalize"
									>
										{connectionDetails?.description || 'N/A'}
									</Text>
								</Box>
							)}
						</>
					)}
				</Box>
			</Box>
		</>
	);
};

import moment from 'moment';
import { FC, useState } from 'react';

import { Box, Button, Flex, Icon, Image, Tag, Text } from 'atoms';

import { profilePlaceholder } from 'helpers/common';
import { EnumKeyFromValue, CONNECTION_STATUS } from 'typings/enums/users';

interface ProfileCardProps {
	defaultValue: any;
	userType?: string;
	askDecline?: (values: any, type: string) => void;
	callback?: (values: any, type: string) => void;
	onSubmit?: (values: any) => void | Promise<void>;
	generalConfig?: any;
	hideSendRequestButton?: boolean;
	isConnectionNotActive?: boolean;
	user: any;
}

export const ProfileCard: FC<ProfileCardProps> = ({
	callback,
	askDecline,
	userType,
	defaultValue = null,
	isConnectionNotActive,
	user,
}: ProfileCardProps) => {
	const [showMore, setMore] = useState(false);

	let key = userType === 'coach' ? 'coachee' : 'coach';

	let userData = defaultValue[key] || defaultValue;
	let name = `${userData?.firstName || 'N/A'} ${userData?.lastName || ''}`;
	let email = `${userData?.email || 'N/A'}`;

	userData = userData?.preference[key];

	let bio = `${userData?.bio || 'N/A'}`;

	const daysRemaining = (createdAt: string) => {
		var eventdate = moment(createdAt).add(8, 'days');
		var todaysdate = moment();
		return eventdate.diff(todaysdate, 'days');
	};

	return (
		<Flex
			p="4rem"
			alignItems="flex-start"
			style={{ gap: '40px' }}
			flex="none"
			order="2"
			alignSelf="stretch"
			flexGrow="0"
			bg="white.0"
			boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
			borderRadius="5px"
			mb="3.2rem"
			display={{ xs: 'block!important', md: 'flex!important' }}
		>
			<Box
				minWidth={{ xs: '100%', md: '200px' }}
				maxWidth={{ xs: '100%', md: '200px' }}
				textAlign="center"
			>
				<Image
					src={profilePlaceholder(
						userType === 'coach'
							? defaultValue.coachee || defaultValue
							: defaultValue.coach || defaultValue
					)}
					alt="profile image"
					height="9.6rem"
					width="9.6rem"
					objectfit="cover"
					m="auto"
					borderRadius="120px"
					overflow="hidden"
					border="1px solid #E5E7EB"
				/>
				<Text
					fontSize="h4"
					lineHeight="h4"
					fontFamily="Archivo-Bold"
					mt="1.6rem"
					mb=".4rem"
					wordBreak="break-word"
				>
					{name}
				</Text>
				{/* <Text wordBreak="break-word">{email}</Text> */}
				{userData?.organization?.name && (
					<Text fontSize="1.6rem" mb="1.6rem">
						{userData?.organization?.name || 'N/A'}
					</Text>
				)}
				{defaultValue?.coachee?.organizationVerticalCodes?.[0]?.sessionPackage?.label && (
					<Box
						fontFamily="semibold"
						p="2px 12px"
						bg="secondary.50"
						borderRadius="12px"
						color="white.0"
						mt="1rem"
					>
						{defaultValue?.coachee?.organizationVerticalCodes?.[0]?.sessionPackage
							?.label || 'N/A'}
					</Box>
				)}
			</Box>
			<Box mt={{ xs: '2rem', md: 'unset' }}>
				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mb="1rem">
					Focus areas
				</Text>
				<Flex style={{ gap: '8px' }} flexWrap="wrap">
					{userData?.expectedAreas?.length > 0
						? userData?.expectedAreas?.map((x: any, key: number) => (
								<Tag key={`tag-${key}`}>{x?.name}</Tag>
						  ))
						: 'N/A'}
				</Flex>

				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mt="1.6rem" mb="1rem">
					Sector experience
				</Text>
				<Flex style={{ gap: '8px' }} flexWrap="wrap">
					{userData?.sectorExperience?.length > 0
						? userData?.sectorExperience?.map((x: any, key: number) => (
								<Tag key={`tag-${key}`}>{x?.name}</Tag>
						  ))
						: 'N/A'}
				</Flex>

				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mt="1.6rem" mb="1rem">
					Seniority
				</Text>
				<Flex style={{ gap: '8px' }} flexWrap="wrap">
					{userData?.seniorExperience?.length > 0
						? userData?.seniorExperience?.map((x: any, key: number) => (
								<Tag key={`tag-${key}`}>{x?.name}</Tag>
						  ))
						: 'N/A'}
				</Flex>

				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mt="1.6rem" mb="1rem">
					Bio
				</Text>

				<Text fontSize="1.6rem">
					<div
						className="vieweditorcontent"
						dangerouslySetInnerHTML={{
							__html: bio || 'N/A',
						}}
						style={{ height: showMore ? 'auto' : '64px', overflow: 'hidden' }}
					></div>
				</Text>

				{showMore && (
					<>
						<Text
							fontFamily="semibold"
							fontSize="h5"
							lineHeight="h5"
							mt="1.6rem"
							mb="1rem"
						>
							Pronouns
						</Text>
						<Text fontSize="1.6rem">{defaultValue?.[key]?.meta?.pronoun || 'N/A'}</Text>

						<Text
							fontFamily="semibold"
							fontSize="h5"
							lineHeight="h5"
							mt="1.6rem"
							mb="1rem"
						>
							Name Pronounciation
						</Text>
						<Text fontSize="1.6rem">
							{defaultValue?.[key]?.meta?.pronunciation || 'N/A'}
						</Text>
					</>
				)}

				{showMore ? (
					<Flex
						fontSize="1.6rem"
						fontFamily="semibold"
						color="secondary.50"
						//mt="1.6rem"
						alignItems={'center'}
						cursor="pointer"
						onClick={() => {
							setMore(!showMore);
						}}
					>
						Show {showMore ? 'Less' : 'More'}
						<Box style={{ transform: 'rotate(180deg)' }}>
							<Icon name={'ChevronDown'} height="1rem" ml="-3.5rem" />
						</Box>
					</Flex>
				) : (
					<Flex
						fontSize="1.6rem"
						fontFamily="semibold"
						color="secondary.50"
						mt="1.6rem"
						alignItems={'center'}
						cursor="pointer"
						onClick={() => {
							setMore(!showMore);
						}}
					>
						Show {showMore ? 'Less' : 'More'}
						<Icon
							name={showMore ? 'ChevronDown' : 'ChevronDown'}
							height="1rem"
							ml="0.9rem"
						/>
					</Flex>
				)}
			</Box>
			<Box minWidth="200px" marginLeft={'auto'} mt={{ xs: '2rem', md: 'unset' }}>
				{userType === 'coachee' && (
					<>
						{defaultValue?.status === CONNECTION_STATUS.INVITED ? (
							<Button
								type="button"
								className="md"
								width="100%"
								onClick={() => {}}
								disabled
							>
								Request Sent
							</Button>
						) : (
							isConnectionNotActive && (
								<Button
									type="button"
									className="md"
									width="100%"
									onClick={() => {
										if (typeof callback === 'function') {
											callback(defaultValue, 'accept');
										}
									}}
								>
									Send Connection Request
								</Button>
							)
						)}
					</>
				)}

				{userType === 'coachee' &&
				(defaultValue?.status === CONNECTION_STATUS.DECLINED ||
					defaultValue?.status === CONNECTION_STATUS.DEACTIVATED ||
					defaultValue?.status === CONNECTION_STATUS.EXPIRED) ? (
					<>
						<Button
							type="button"
							className="md"
							width="100%"
							textTransform="capitalize"
							variant="transparent"
						>
							{/* {defaultValue?.status} */}
							{defaultValue?.status?.status === CONNECTION_STATUS.DECLINED
								? 'Declined'
								: EnumKeyFromValue(CONNECTION_STATUS, defaultValue?.status)
										?.toLowerCase()
										?.replace('_', '')}
						</Button>
					</>
				) : (
					''
				)}

				{/* Coach start */}
				{userType === 'coach' && (
					<>
						{defaultValue?.createdBy === user?._id ? (
							<Button type="button" className="md" width="100%" disabled>
								Invite Sent
							</Button>
						) : defaultValue?.status === CONNECTION_STATUS.ACTIVE ||
						  defaultValue?.status === CONNECTION_STATUS.INACTIVE ? (
							<Button type="button" className="md" width="100%">
								{defaultValue?.status === CONNECTION_STATUS.INACTIVE
									? 'Declined'
									: 'Accepted'}
							</Button>
						) : (
							<>
								{' '}
								<>
									{defaultValue?.status !== CONNECTION_STATUS.REQUESTED ? (
										<>
											<Button
												type="button"
												className="md"
												width="100%"
												disabled
												textTransform="capitalize"
											>
												{defaultValue?.status?.status ===
												CONNECTION_STATUS.DECLINED
													? 'Declined'
													: EnumKeyFromValue(
															CONNECTION_STATUS,
															defaultValue?.status
													  )
															?.toLowerCase()
															?.replace('_', '')}
											</Button>
										</>
									) : (
										<>
											<Button
												type="button"
												className="md"
												width="100%"
												onClick={() => {
													if (typeof callback === 'function') {
														callback(defaultValue, 'accept');
													}
												}}
											>
												Accept
											</Button>

											<Button
												type="button"
												variant="secondary"
												className="md"
												width="100%"
												mt="1rem"
												onClick={() => {
													if (typeof askDecline === 'function') {
														askDecline(defaultValue, 'decline');
													}
												}}
											>
												Decline
											</Button>
										</>
									)}

									{defaultValue?.status !== CONNECTION_STATUS.EXPIRED &&
										defaultValue?.status !== CONNECTION_STATUS.DECLINED && (
											<Text mt="1.2rem" textAlign={'center'}>
												on{' '}
												{moment(defaultValue?.createdAt).format(
													'DD/MM/YYYY'
												)}
												<br />
												{daysRemaining(defaultValue?.createdAt) >= 0 && (
													<>
														({daysRemaining(defaultValue?.createdAt)}{' '}
														days left)
													</>
												)}
											</Text>
										)}
								</>
							</>
						)}
					</>
				)}
				{/* Coach end */}
			</Box>
		</Flex>
	);
};

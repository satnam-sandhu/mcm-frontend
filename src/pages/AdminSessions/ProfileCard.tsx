import { FC, useState } from 'react';

import { Box, Button, Flex, Image, Text, Tag, Icon } from 'atoms';

//import { PROFILE_PLACEHOLDER } from 'settings/constants';
import { profilePlaceholder } from 'helpers/common';

interface SchoolFormProps {
	defaultValue: any;
	userType?: string;
	askDecline?: (values: any, type: string) => void;
	callback?: (values: any, type: string) => void;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const ProfileCard: FC<SchoolFormProps> = ({
	onSubmit,
	callback,
	askDecline,
	userType,
	defaultValue = null,
}: SchoolFormProps) => {
	const [showMore, setMore] = useState(false);

	let key = userType === 'coach' ? 'coachee' : 'coach';

	let userData = defaultValue[key] || defaultValue;

	let TagTypes = userData?.preference?.[key]?.tagTypes;

	let focusAreas = TagTypes?.[2]?.tags;
	// let sectorExperience = CareerExperienceOptions?.filter(
	// 	(x: any) => parseInt(x?.value) === userData?.preferences?.[key]?.experienceInYears
	// );
	let sectorExperience = TagTypes?.[0]?.tags;
	let seniority = TagTypes?.[1]?.tags;

	let name = `${userData?.firstName || 'N/A'} ${userData?.lastName || ''}`;

	return (
		<Flex
			//gridTemplateColumns="25% 50% 25%" gridRowGap="10px" gridColumnGap="10px"
			p="4rem"
			//justifyContent="space-between"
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
		>
			<Box minWidth={'200px'} maxWidth={'200px'} textAlign="center">
				<Image
					// src={
					// 	userData?.images?.fileName
					// 		? `${userData?.images?.basePath}/${userData?.images?.directoryName}/${userData?.images?.fileName}`
					// 		: PROFILE_PLACEHOLDER
					// }
					src={profilePlaceholder(userData)}
					//src={dummy}
					alt="profile image"
					height="9.6rem"
					width="9.6rem"
					objectfit="contain"
					m="auto"
					borderRadius="120px"
					overflow="hidden"
					border="1px solid #E5E7EB"
					//style={{ border: '1px solid #E5E7EB' }}
				/>
				<Text
					fontSize="h4"
					lineHeight="h4"
					fontFamily="Archivo-Bold"
					mt="1.6rem"
					mb=".4rem"
				>
					{name}
				</Text>
				<Text fontSize="1.6rem" mb="1.6rem">
					Acme Corporation
				</Text>
				<Box
					fontFamily="semibold"
					p="2px 12px"
					bg="secondary.50"
					borderRadius="12px"
					color="white.0"
				>
					6 x 90 minute sessions
				</Box>
			</Box>
			<Box>
				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mb="1rem">
					Focus areas
				</Text>
				<Flex style={{ gap: '8px' }} flexWrap="wrap">
					{focusAreas?.length > 0
						? focusAreas?.map((x: any) => <Tag>{x?.name}</Tag>)
						: 'N/A'}
				</Flex>

				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mt="1.6rem" mb="1rem">
					Sector experience
				</Text>
				<Flex style={{ gap: '8px' }} flexWrap="wrap">
					{sectorExperience?.length > 0
						? sectorExperience?.map((x: any) => <Tag>{x?.name}</Tag>)
						: 'N/A'}
				</Flex>

				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mt="1.6rem" mb="1rem">
					Seniority
				</Text>
				<Flex style={{ gap: '8px' }} flexWrap="wrap">
					{seniority?.length > 0
						? seniority?.map((x: any) => <Tag>{x?.name}</Tag>)
						: 'N/A'}
				</Flex>

				<Text fontFamily="semibold" fontSize="h5" lineHeight="h5" mt="1.6rem" mb="1rem">
					Bio
				</Text>

				<Text fontSize="1.6rem">
					<div
						className="vieweditorcontent"
						dangerouslySetInnerHTML={{
							__html: defaultValue?.coach?.preference?.coach?.bio || 'N/A',
						}}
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
						<Text fontSize="1.6rem">{userData?.meta?.pronoun || 'N/A'}</Text>

						<Text
							fontFamily="semibold"
							fontSize="h5"
							lineHeight="h5"
							mt="1.6rem"
							mb="1rem"
						>
							Name Pronounciation
						</Text>
						<Text fontSize="1.6rem">{userData?.meta?.pronounciation || 'N/A'}</Text>
					</>
				)}

				{!showMore && (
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
						Show More{' '}
						<Icon
							name={showMore ? 'ChevronDown' : 'ChevronDown'}
							height="1rem"
							ml="0.9rem"
						/>
					</Flex>
				)}
			</Box>
			<Box minWidth="200px" marginLeft={'auto'}>
				{userType === 'coachee' ? (
					<>
						{defaultValue?.status === 'invited' ? (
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
								Send request
							</Button>
						)}

						{/* <Button
							type="button"
							variant="secondary"
							className="md"
							width="100%"
							mt="1rem"
							onClick={() => {
								if (typeof callback === 'function') {
									callback(defaultValue, 'decline');
								}
							}}
						>
							Cancel
						</Button> */}
					</>
				) : (
					<>
						{defaultValue?.status === 'active' ||
						defaultValue?.status === 'inactive' ? (
							<Button
								type="button"
								className="md"
								width="100%"
								// onClick={() => {
								// 	if (typeof callback === 'function') {
								// 		callback(defaultValue, 'accept');
								// 	}
								// }}
							>
								{defaultValue?.status === 'inactive' ? 'Declined' : 'Accepted'}
							</Button>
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

						<Text mt="1.2rem" textAlign={'center'}>
							on 12/12/2023 <br />
							(3 days left)
						</Text>
					</>
				)}
			</Box>
		</Flex>
	);
};

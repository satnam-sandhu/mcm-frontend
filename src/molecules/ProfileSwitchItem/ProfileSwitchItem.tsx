import MemoTickIcon from 'assets/icons/TickIcon';
import { Box, Flex, Grid, Image, Text } from 'atoms';
import React from 'react';
import { PROFILE_PLACEHOLDER } from 'settings/constants';

interface ProfileProps {
	name: string;
	description: string;
	isselected?: boolean;
	user?: any;
	isNew?: boolean;
	showIcon?: boolean;
	profileImage?: string;
	onClick?: () => void;
}

export const ProfileSwitchItem: React.FC<ProfileProps> = ({
	description,
	isselected = false,
	name,
	isNew = false,
	showIcon = true,
	profileImage = PROFILE_PLACEHOLDER,
	onClick,
}: ProfileProps) => {
	return (
		<Grid
			gridAutoFlow="column"
			gridTemplateColumns="0.2fr 0.7fr 0.1fr"
			mt="20px"
			cursor="pointer"
			onClick={onClick}
		>
			<Flex justifyContent="center" alignItems="left" flexDirection="column">
				{showIcon && (
					<Image
						src={isNew ? require('assets/icons/+.svg') : profileImage}
						alt="profile image"
						height="3rem"
						width="3rem"
						objectfit={isNew ? 'none' : `cover`}
						borderRadius="10rem"
						overflow="hidden"
						bg={isNew ? 'secondary.0' : 'transparent'}
					/>
				)}
			</Flex>
			<Box display="flex" justifyContent="center" flexDirection="column" alignItems="left">
				<Text
					as="h4"
					m="0px"
					p="0px"
					fontWeight={isNew ? '600' : '500'}
					textTransform="capitalize"
					color={isNew ? 'secondary.0' : 'primary.600'}
				>
					{name}
				</Text>
				{!isNew && (
					<Text
						as="p"
						fontSize="h2"
						m="0px"
						mt="5px"
						p="0px"
						fontWeight="400"
						color="grey.900"
					>
						{description}
					</Text>
				)}
			</Box>
			<Flex justifyContent="center" alignItems="center" flexDirection="column">
				{isselected && <MemoTickIcon />}
			</Flex>
		</Grid>
	);
};

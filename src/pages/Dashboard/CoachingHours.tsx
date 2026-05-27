import { Box, Flex, Text } from 'atoms';
import { FC } from 'react';

export type CoachingHoursProps = {
	type: string;
	hours: number;
};

export const CoachingHours: FC<CoachingHoursProps> = ({ hours = 0, type }) => {
	return (
		<Box>
			<Flex alignItems="flex-end">
				<Text color="secondary.50" fontSize="40px" fontWeight="600">
					{hours}
				</Text>
				<Text color="secondary.50" fontWeight="600" lineHeight="42px" paddingLeft="5px">
					hrs.
				</Text>
			</Flex>
			<Text color="primary.50" fontWeight="600" position="relative" top="-10px">
				{type}
			</Text>
		</Box>
	);
};

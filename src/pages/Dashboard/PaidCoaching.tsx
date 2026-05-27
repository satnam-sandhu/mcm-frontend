import { Box, Flex, Text, Icon } from 'atoms';
//import { CoachingHours } from 'pages/Coach';
import { FC } from 'react';

interface CoachingHoursStatsProps {
	stats: any;
}

export const PaidCoaching: FC<CoachingHoursStatsProps> = ({ stats }) => {
	return (
		<Box padding="24px 28px" className="box-shadow">
			<Box>
				<Text
					color="primary.50"
					fontFamily="Archivo-Bold"
					fontSize="37.9px"
					lineHeight="110%"
				>
					{stats}
				</Text>
			</Box>
			<Flex mt=".8rem">
				<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
					Paid coaching
				</Text>{' '}
				<Icon name="info" width="1.6rem" />
			</Flex>
		</Box>
	);
};

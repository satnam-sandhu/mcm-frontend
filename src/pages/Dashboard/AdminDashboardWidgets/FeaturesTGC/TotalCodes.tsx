import { Box, Flex, Text, Icon } from 'atoms';
//import { CoachingHours } from 'pages/Coach';
import { FC } from 'react';
import { DonutChart } from 'organisms/Charts';

interface TotalCodesStatsProps {
	stats?: any;
}

export const TotalCodes: FC<TotalCodesStatsProps> = ({ stats }) => {
	const data: any = [
		{
			type: 'Corporate',
			value: 27,
		},
		{
			type: 'Other',
			value: 25,
		},
		{
			type: 'Good Cause',
			value: 18,
		},
		{
			type: 'Charity',
			value: 15,
		},
	];

	return (
		<Box padding="24px 28px" className="box-shadow">
			<Box>
				<Text
					color="primary.50"
					fontFamily="Archivo-Bold"
					fontSize="h2"
					lineHeight="41.69px"
					mb="10px"
				>
					1050
				</Text>
				<Text color="primary.50" fontFamily="Archivo-Bold" fontSize="h5" lineHeight="110%">
					Total Codes
				</Text>
			</Box>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<DonutChart data={data} />
		</Box>
	);
};

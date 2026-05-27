import { FC } from 'react';
import { Box, Flex, Text } from 'atoms';
//import { DonutChart } from 'organisms/Charts';
import FluentUIDonutChart from 'organisms/Charts/FluentUIDonutChart';

interface TotalCoachingHoursProps {
	data?: any;
}

export const TotalCoachingHours: FC<TotalCoachingHoursProps> = ({ data }) => {
	let manipulateData = data?.analytics?.map((x: any) => ({
		...x,
		value: x?.count,
	}));

	return (
		<Box padding="24px 28px" className="box-shadow">
			<Flex justifyContent={'space-between'}>
				<Box>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h2"
						lineHeight="41.69px"
						mb="10px"
					>
						{data?.total?.toFixed(2) || 0}
					</Text>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						Total coaching hours
					</Text>
				</Box>
				<Box>
					<Flex alignItems={'center'} fontFamily={'semibold'} color="primary.150">
						<Text>
							Average
							<br /> supervision
							<br /> to coaching ratio
						</Text>
						<Text ml="5px">
							={' '}
							{data?.supervisionToCoachingRatio
								? data?.supervisionToCoachingRatio
								: 0}
						</Text>
					</Flex>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			{/* <DonutChart data={manipulateData || []} legendTitle="By type" /> */}
			<FluentUIDonutChart data={manipulateData} legendTitle="By type" />
		</Box>
	);
};

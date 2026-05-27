import { FC } from 'react';
import { Box, Flex, Text, ProgressCircle } from 'atoms';
//import { DonutChart } from 'organisms/Charts';
import FluentUIDonutChart from 'organisms/Charts/FluentUIDonutChart';

interface TotalCoachesProps {
	data?: any;
}

export const TotalCoaches: FC<TotalCoachesProps> = ({ data }) => {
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
						{data?.total || 0}
					</Text>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						Subscribed Coaches
					</Text>
				</Box>
				<Box textAlign={'center'}>
					<Flex alignItems={'center'} justifyContent={'center'}>
						<ProgressCircle data={data?.subscribedPercent || 0} />
					</Flex>
					<Text fontFamily={'semibold'}>
						% of Coaches that <br />
						purchased credits
					</Text>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			{/* <DonutChart data={manipulateData || []} legendTitle="By type" /> */}
			<FluentUIDonutChart data={manipulateData} legendTitle="By type" />
		</Box>
	);
};

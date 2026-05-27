import { FC } from 'react';
import { Box, Flex, Text, ProgressCircle } from 'atoms';
//import { DonutChart } from 'organisms/Charts';
import FluentUIDonutChart from 'organisms/Charts/FluentUIDonutChart';

interface TotalCreditsProps {
	data?: any;
}

export const TotalCredits: FC<TotalCreditsProps> = ({ data }) => {
	let manipulateData = data?.analytics?.map((x: any) => ({
		...x,
		type: x?.creditType,
		value: x?.credits,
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
						Total credits
					</Text>
				</Box>
				<Box textAlign={'center'}>
					<Flex alignItems={'center'}>
						<ProgressCircle data={data?.purchasedPercentage || 0} />
					</Flex>
					<Text fontFamily={'semibold'}>Purchased</Text>
				</Box>
			</Flex>

			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			{/* <DonutChart data={manipulateData || []} legendTitle="By type" /> */}
			<FluentUIDonutChart data={manipulateData} legendTitle="By type" />
		</Box>
	);
};

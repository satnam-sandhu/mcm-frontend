import { FC } from 'react';
import { Box, Text } from 'atoms';
//import { DonutChart } from 'organisms/Charts';
import FluentUIDonutChart from 'organisms/Charts/FluentUIDonutChart';

interface TotalCodesStatsProps {
	data?: any;
}

export const TotalConnectionRequests: FC<TotalCodesStatsProps> = ({ data }) => {
	// let manipulateData1 = data?.analytics?.map((x: any) => ({
	// 	...x,
	// 	type: x?.connectionStatus,
	// 	value: x?.count,
	// }));

	let manipulateData = data?.analytics?.map((x: any) => ({
		...x,
		type: x?.connectionStatus,
		value: x?.count,
	}));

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
					{data?.total || 0}
				</Text>
				<Text color="primary.50" fontFamily="Archivo-Bold" fontSize="h5" lineHeight="110%">
					Total connection requests
				</Text>
			</Box>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			{/* <DonutChart data={manipulateData1 || []} legendTitle="Type" /> */}
			<FluentUIDonutChart data={manipulateData} legendTitle="Type" />
		</Box>
	);
};

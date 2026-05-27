import { Box, Flex, Text } from 'atoms';
import { DualLineChart } from 'organisms/Charts';
import { FC } from 'react';
import moment from 'moment';

interface TotalSubscribersProps {
	data?: any;
}

export const TotalSubscribers: FC<TotalSubscribersProps> = ({ data }) => {
	let currentMonth = parseInt(moment().format('M'));

	let manipulateData = data?.analytics?.map((x: any, key: number) => {
		if (currentMonth >= key + 1)
			return {
				unSubscribed: x?.unSubscribed,
				subscribed: x?.subscribed,
				month: x?.month,
				type: 'Subscribed',
			};
		else
			return {
				month: x?.month,
				type: 'Subscribed',
			};
	});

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
						{data?.total ? parseFloat(data?.total)?.toFixed(2) : 0}
					</Text>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						Total Subscribers
					</Text>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<DualLineChart data={manipulateData || []} type="line" />
		</Box>
	);
};

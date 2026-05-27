import { FC } from 'react';
import { Box, Flex, Text } from 'atoms';
//import { DonutChart } from 'organisms/Charts';
import FluentUIDonutChart from 'organisms/Charts/FluentUIDonutChart';

interface TotalTGCInvitedCoacheesProps {
	data?: any;
}

export const TotalTGCInvitedCoachees: FC<TotalTGCInvitedCoacheesProps> = ({ data }) => {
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
						Personal Coachees invited <br />
						by matching coaches
					</Text>
				</Box>
				<Flex alignItems={'center'} fontFamily={'semibold'} color="primary.150">
					<Text>
						Average <br />
						coachee
						<br />
						count per coach
					</Text>
					<Text ml="5px">= {data?.avgCoacheesCountPerCoach || '0'}</Text>
				</Flex>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			{/* <DonutChart data={manipulateData || []} legendTitle="Status" /> */}
			<FluentUIDonutChart data={manipulateData} legendTitle="Status" />
		</Box>
	);
};

import { Box, Flex, Text } from 'atoms';
import { BarChart } from 'organisms/Charts';
import { FC } from 'react';

interface TotalCreditsProps {
	data?: any;
}

export const TotalRevenue: FC<TotalCreditsProps> = ({ data }) => {
	let manipulateData = data?.analytics?.map((x: any) => ({
		...x,
		count: parseFloat(x?.count?.toFixed(2)),
		value: parseFloat(x?.count?.toFixed(2)),
	}));

	return (
		<Box padding="24px 28px" className="box-shadow">
			<Flex
				justifyContent={'space-between'}
				display={{ xs: 'block!important', md: 'flex!important' }}
			>
				<Box>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h2"
						lineHeight="41.69px"
						mb="10px"
					>
						£ {data?.total ? parseFloat(data?.total)?.toFixed(2) : 0}
					</Text>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						Total revenue
					</Text>
				</Box>
				<Flex alignItems={'center'} fontFamily={'semibold'} color="primary.150">
					<Text>Average revenue</Text>
					<Text ml="5px">= £ {data?.averageRevenue}</Text>
				</Flex>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<BarChart data={manipulateData || []} />
		</Box>
	);
};

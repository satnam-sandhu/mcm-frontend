import { FC } from 'react';
import { Box, Flex, Text } from 'atoms';
import { DualLineChart } from 'organisms/Charts';

interface TotalResourcesProps {
	data?: any;
}

export const TotalResources: FC<TotalResourcesProps> = ({ data }) => {
	let signupManipulateData: any = data?.analytics?.map((x: any) => ({
		time: x?.resource,
		value: x?.resourceTgcCoachCount,
		type: 'Matching',
	}));

	let subscribedManipulateData: any = data?.analytics?.map((x: any) => ({
		time: x?.resource,
		value: x?.resourceNonTgcCoachCount,
		type: 'Personal',
	}));

	let manipulateData: any = signupManipulateData?.concat(subscribedManipulateData);
	let average: any =
		data && data.totalCoaches > 0
			? (parseFloat(data.totalResources) / parseInt(data.totalCoaches)).toFixed(2)
			: '0';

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
						{data?.totalResources || 0}
					</Text>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						Total number of resources used
					</Text>
				</Box>
				<Flex alignItems={'center'} fontFamily={'semibold'} color="primary.150">
					<Text>Average</Text>
					<Text ml="5px">= {average || 0}</Text>
				</Flex>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<DualLineChart data={manipulateData || []} type="double-bar" />
		</Box>
	);
};

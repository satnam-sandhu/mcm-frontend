import { FC } from 'react';
import { Box, Flex, Text } from 'atoms';
import { DualLineChart } from 'organisms/Charts';

interface TotalUserLoginProps {
	data?: any;
}

export const TotalUserLogin: FC<TotalUserLoginProps> = ({ data }) => {
	let withCouponData: any = data?.analytics?.map((x: any) => ({
		time: x?.month,
		value: x?.tgcCoaches,
		type: 'Matching',
	}));

	let withoutCouponData: any = data?.analytics?.map((x: any) => ({
		time: x?.month,
		value: x?.nonTgcCoaches,
		type: 'Personal',
	}));

	let manipulateData: any = withCouponData?.concat(withoutCouponData);

	return (
		<Box padding="24px 28px" className="box-shadow">
			<Flex justifyContent={'space-between'}>
				<Box>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						Coach Sign ups
					</Text>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<DualLineChart data={manipulateData || []} type="stack-bar" />
		</Box>
	);
};

import { FC } from 'react';
import { Box, Flex, Text, ProgressCircle } from 'atoms';
import { DualLineChart } from 'organisms/Charts';

interface UsersSignupProps {
	data?: any;
}

export const TotalPurchases: FC<UsersSignupProps> = ({ data }) => {
	let withCouponData: any = data?.analytics?.map((x: any) => ({
		time: x?.plan,
		value: x?.withCoupon,
		type: 'With discount code',
	}));

	let withoutCouponData: any = data?.analytics?.map((x: any) => ({
		time: x?.plan,
		value: x?.withoutCoupon,
		type: 'Without discount code',
	}));

	let manipulateData: any = withCouponData?.concat(withoutCouponData);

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
						Total Purchases
					</Text>
				</Box>
				<Flex alignItems={'center'}>
					<ProgressCircle data={data?.bundlePercent || 0} />
					<Text ml="1rem" fontFamily={'semibold'}>
						Bundle
					</Text>
				</Flex>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<DualLineChart data={manipulateData || []} type="stack-bar" />
		</Box>
	);
};

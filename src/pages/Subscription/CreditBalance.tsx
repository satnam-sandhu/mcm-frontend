import { FC } from 'react';
import { Row, Col } from 'antd';
import { Box, Text } from 'atoms';
import { formatDate } from 'helpers/date-helpers';

interface SchoolFormProps {
	creditInfo?: any;
	isPricingDetails?: boolean;
}

export const CreditBalance: FC<SchoolFormProps> = ({
	creditInfo = null,
	isPricingDetails = false,
}: SchoolFormProps) => {
	return (
		<Box
			p="24px"
			mb="32px"
			borderRadius="5px"
			border="1px solid #E5E7EB"
			boxShadow="0px 0px 20px 0px rgba(0, 0, 0, 0.05)"
		>
			<Row>
				<Col span={isPricingDetails ? 24 : 8}>
					<Box>
						<Text>Total available credits</Text>
						<Text as="h3" fontWeight="bold">
							{creditInfo?.availableCredits == 2147483647
								? 'UNLIMITED'
								: creditInfo?.availableCredits ?? '0'}
						</Text>
					</Box>
				</Col>
				<Col span={isPricingDetails ? 24 : 8}>
					<Box>
						<Text>Used credits</Text>
						<Text as="h3" fontWeight="bold">
							{creditInfo?.usedCredits || '0'}
						</Text>
					</Box>
				</Col>
				<Col span={isPricingDetails ? 24 : 8}>
					<Box>
						<Text>Purchased credits</Text>
						<Text as="h3" fontWeight="bold">
							{creditInfo?.purchasedCredits || '0'}
						</Text>
					</Box>
				</Col>
			</Row>
			{!isPricingDetails && <Box mt="32px" mb="32px" borderBottom="1px solid #E5E7EB" />}
			<Row>
				{/* {!isPricingDetails && (
					<>
						<Col span={isPricingDetails ? 24 : 8}>
							<Box>
								<Text>Free credits</Text>
								<Text as="h3" fontWeight="bold">
									{creditInfo?.freeCredits || '0'}
								</Text>
							</Box>
						</Col>
						<Col span={isPricingDetails ? 24 : 8}>
							<Box>
								<Text>Earned credits</Text>
								<Text as="h3" fontWeight="bold">
									{creditInfo?.earnedCredits || '0'}
								</Text>
							</Box>
						</Col>
					</>
				)} */}
				<Col span={isPricingDetails ? 24 : 8}>
					<Box>
						<Text>Expired credits</Text>
						<Text as="h3" fontWeight="bold">
							{/* {creditInfo?.expiredCredits || '0'} */}
							{creditInfo?.expiredCredits == 2147483647
								? 'UNLIMITED'
								: creditInfo?.expiredCredits ?? '0'}
						</Text>
					</Box>
				</Col>

				<Col span={isPricingDetails ? 24 : 8}>
					<Box>
						<Text>Expired date</Text>
						<Text as="h3" fontWeight="bold">
							{formatDate(creditInfo?.expiryDateTime)}
						</Text>
					</Box>
				</Col>
			</Row>
		</Box>
	);
};

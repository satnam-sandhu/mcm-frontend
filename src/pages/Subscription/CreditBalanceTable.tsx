import { Table } from 'antd';
import { FC } from 'react';
import { Text, Box } from 'atoms';
import styled from 'styled-components';

interface SchoolFormProps {
	userCredits?: any;
	isPricingDetails?: boolean;
}

const StyledTable = styled(Table)`
	border: 1px solid #e8edf2;
	background: #fff;
	.ant-table-thead > tr > th {
		background: #fff;
	}
	@media (max-width: 700px) {
		.ant-table-content {
			overflow-x: scroll;
		}

		.ant-table-content::-webkit-scrollbar {
			height: 8px;
			width: 8px;
		}

		thead {
			th {
				width: 150px;
				white-space: nowrap;
			}
		}
	}
`;

export const CreditBalanceTable: FC<SchoolFormProps> = ({
	userCredits = [],
	isPricingDetails = false,
}: SchoolFormProps) => {
	// Define the desired order of credit values
	const desiredOrder = ['Free', 'Earned', 'Purchased', 'Total'];

	// Sort the data array based on the desired order
	const sortedData = userCredits?.sort((a: any, b: any) => {
		const indexA = desiredOrder.indexOf(a.credit);
		const indexB = desiredOrder.indexOf(b.credit);
		return indexA - indexB;
	});

	const columns = [
		{
			title: 'Credit Types',
			dataIndex: 'credit',
			key: 'credit',
			render: (_i: any, item: any) => <Text fontWeight="bold">{item?.credit || ''}</Text>,
		},
		{
			title: 'Received Credit',
			dataIndex: 'totalCredits',
			key: 'totalCredits',
			render: (_i: any, item: any) => (
				<Text>
					{item?.usedCredits >= 2147483647 ? 'UNLIMITED' : item?.totalCredits ?? '0'}
				</Text>
			),
		},
		{
			title: 'Used Credit',
			dataIndex: 'usedCredits',
			key: 'usedCredits',
			render: (_i: any, item: any) => (
				<Text>
					{item?.usedCredits >= 2147483647 ? 'UNLIMITED' : item?.usedCredits ?? '0'}
				</Text>
			),
		},
		{
			title: 'Expired Credit',
			dataIndex: 'expiredCredits',
			key: 'expiredCredits',
			render: (_i: any, item: any) => (
				<Text>
					{item?.expiredCredits >= 2147483647 ? 'UNLIMITED' : item?.expiredCredits ?? '0'}
				</Text>
			),
		},
		{
			title: 'Pending Credit',
			dataIndex: 'pendingCredits',
			key: 'pendingCredits',
			render: (_i: any, item: any) => (
				<Text>
					{item?.pendingCredits >= 2147483647 ? 'UNLIMITED' : item?.pendingCredits ?? '0'}
				</Text>
			),
		},
		{
			title: 'Available Credit',
			dataIndex: 'availableCredits',
			key: 'availableCredits',
			render: (_i: any, item: any) => (
				<Text>
					{item?.availableCredits >= 2147483647
						? 'UNLIMITED'
						: item?.availableCredits ?? '0'}
				</Text>
			),
		},
	];

	return (
		<Box>
			<StyledTable
				rowKey={'credit'}
				className="creditTable"
				dataSource={sortedData}
				columns={columns}
				pagination={false}
			/>
			<br />
		</Box>
	);
};

[{ credit: 'Free' }, { credit: 'Purchased' }, { credit: 'Total' }, { credit: 'Purchased' }];

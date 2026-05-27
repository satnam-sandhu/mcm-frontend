import { Column, G2 } from '@ant-design/plots';
import { Box } from 'atoms';
import { FC } from 'react';

export type DonutChartProps = {
	type?: string;
	data?: any;
};

const { registerTheme } = G2;
registerTheme('custom-theme', {
	colors10: ['#4BB7BA', '#265C7E'],
});

export const BarChart: FC<DonutChartProps> = ({ data }) => {
	const config = {
		data,
		color: '#4BB7BA',
		theme: 'custom-theme',
		xField: 'type',
		yField: 'count',
		label: {
			position: 'middle',
			style: {
				fill: '#FFFFFF',
				opacity: 0.6,
			},
		},
		xAxis: {
			label: {
				autoHide: true,
				autoRotate: false,
			},
		},
	}; // @ts-ignore
	return (
		<Box height="194px">
			{/* 
// @ts-ignore */}
			<Column {...config} data={data} />
		</Box>
	);
};

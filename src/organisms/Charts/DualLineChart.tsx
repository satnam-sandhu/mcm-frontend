import { FC } from 'react';
import { G2, DualAxes } from '@ant-design/plots';

//import { Line } from '@ant-design/plots';

import { Box } from 'atoms';

export type DualLineChartProps = {
	type?: string;
	data?: any;
};

const { registerTheme } = G2;
registerTheme('custom-theme', {
	colors10: ['#4BB7BA', '#265C7E', '#96C93C'],
});

export const DualLineChart: FC<DualLineChartProps> = ({ data, type = 'line' }) => {
	let config;

	if (type === 'stack-bar') {
		const transformData: any = [];
		config = {
			data: [data, transformData],
			theme: 'custom-theme',
			xField: 'time',
			yField: ['value', 'count'],
			legend: {
				position: 'top-right',
			},
			geometryOptions: [
				{
					geometry: 'column',
					isStack: true,
					seriesField: 'type',
				},
				{
					geometry: 'line',
				},
			],
		};
	} else if (type === 'double-bar') {
		let transformData: any = [];
		config = {
			data: [data, transformData],
			theme: 'custom-theme',
			xField: 'time',
			yField: ['value', 'count'],
			legend: {
				position: 'top-right',
			},
			geometryOptions: [
				{
					geometry: 'column',
					isGroup: true,
					seriesField: 'type',
				},
				{
					geometry: 'line',
					lineStyle: {
						lineWidth: 2,
					},
				},
			],
		};
	} else {
		config = {
			data: [data, data],
			theme: 'custom-theme',
			xField: 'month',
			yField: ['subscribed', 'unSubscribed'],
			geometryOptions: [
				{
					geometry: 'line',
					color: '#4BB7BA',
				},
				{
					geometry: 'line',
					color: '#265C7E',
				},
			],
		};
	}
	// @ts-ignore
	return (
		<Box height="194px">
			{/* 
// @ts-ignore */}
			<DualAxes {...config} />
		</Box>
	);
};

import React, { useEffect, FC } from 'react';
import { Chart as ChartJS } from 'react-chartjs-2';
import 'chartjs-plugin-outerlabels';

const options = {
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		outerLabels: {
			color: 'black',
			font: 14,
			imageWidth: 20,
			imageHeight: 20,
			drawImages: true,
		},
	},
};

export type DonutChartProps = {
	type?: string;
	data?: any;
	legendTitle?: string;
};

export const New1DonutChart: FC<DonutChartProps> = ({ legendTitle }) => {
	// @ts-ignore */}
	ChartJS.defaults.global.defaultFontFamily = 'Arial, sans-serif'; // @ts-ignore */}
	ChartJS.defaults.global.defaultFontSize = 14;

	const data = {
		labels: ['Red', 'Yellow', 'Blue', 'Green'],
		datasets: [
			{
				data: [85, 2, 8, 20],
				backgroundColor: ['red', 'yellow', 'blue', 'green'],
			},
		],
	};

	useEffect(() => {
		const canvas = document.getElementById('donut-chart') as HTMLCanvasElement;
		const ctx = canvas.getContext('2d');
		console.log('canvas', canvas);
		console.log('ctx', ctx);
		if (ctx && canvas)
			// @ts-ignore */}
			new ChartJS(ctx, {
				type: 'doughnut',
				data: data,
				options: options,
			});
	}, []);

	return (
		<div style={{ position: 'relative', width: '400px', height: '400px' }}>
			<canvas id="donut-chart"></canvas>
		</div>
	);
};

//export default New1DonutChart;

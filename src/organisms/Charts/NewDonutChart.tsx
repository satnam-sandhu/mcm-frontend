import React, { FC } from 'react';
import { Box, Text } from 'atoms';
import { isMobile } from 'react-device-detect';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, ChartOptions } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import 'chartjs-plugin-datalabels';

ChartJS.register(ArcElement, Tooltip, Legend);

export type DonutChartProps = {
	type?: string;
	data?: any;
	legendTitle?: string;
};

export const NewDonutChart: FC<DonutChartProps> = ({ data, legendTitle }) => {
	ChartJS.defaults.plugins.tooltip.backgroundColor = '#374151';
	ChartJS.defaults.plugins.legend.position = 'left';
	ChartJS.defaults.plugins.legend.title.display = true;
	ChartJS.defaults.plugins.legend.title.text = legendTitle || '60 of 100 Done';
	ChartJS.defaults.plugins.legend.maxWidth = 200;
	ChartJS.defaults.plugins.legend.fullSize = true;
	ChartJS.defaults.plugins.legend.labels.usePointStyle = true;
	ChartJS.defaults.plugins.legend.labels.boxHeight = 6;
	ChartJS.defaults.plugins.legend.labels.boxWidth = 6;
	ChartJS.defaults.responsive = true;
	//ChartJS.defaults.aspectRatio = 0.5;

	let options: ChartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		//cutoutPercentage: 80,
		//percentageInnerCutout: 10,
		// legend: {
		// 	position: 'bottom',
		// 	labels: {
		// 		boxWidth: 20,
		// 	},
		// },
		// tooltips: {
		// 	enabled: false,
		// },

		plugins: {
			datalabels: {
				formatter: (value, ctx) => {
					let dataArr = ctx.chart.data.datasets[0].data;
					let total = 20;
					let percentage = ((value * 100) / total).toFixed(2) + '%';
					return percentage;
				},
				color: 'black',
				anchor: 'end',
			},
		},
	};
	// const options = {
	// 	plugins: {
	// 		datalabels: {
	// 			formatter: (value: any, context: any) => {
	// 				return context.chart.data.labels[context.dataIndex];
	// 			},
	// 			color: '#fff', // Label text color
	// 			anchor: 'end', // Position of the label relative to the data point (start, end, center, or auto)
	// 			align: 'end', // Alignment of the label text (start, end, center, or auto)
	// 			offset: 5, // Distance from the data point
	// 		},
	// 	},
	// };

	const newdata = {
		labels: data?.map((x: any) => x?.type),
		datasets: [
			{
				label: '# of Votes',
				data: data?.map((x: any) => x?.count),
				backgroundColor: [
					'#4BB7BA',
					'#265C7E',
					'#96C93C',
					'#F17961',
					'#FECE8C',
					'#D7AB6E',
					'#F8BCB0',
					'#6F9D1C',
					'#7D9DB2',
					'#93D4D6',
				],
				borderColor: [
					'#4BB7BA',
					'#265C7E',
					'#96C93C',
					'#F17961',
					'#FECE8C',
					'#D7AB6E',
					'#F8BCB0',
					'#6F9D1C',
					'#7D9DB2',
					'#93D4D6',
				],
				borderWidth: 1,
			},
		],
		percentageInnerCutout: 50,
		//plugins,
		options,
	};

	// @ts-ignore
	return (
		<Box height={'194px'}>
			{/* 
// @ts-ignore */}
			{/* <Pie {...config} data={data?.filter((x: any) => x?.value)} /> */}
			<Doughnut
				data={newdata}
				options={options}
				height={'194x'}
				//plugins={[ChartDataLabels]}
			/>
		</Box>
	);
};

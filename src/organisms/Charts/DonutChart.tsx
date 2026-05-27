import React, { FC } from 'react';
import { Box, Text } from 'atoms';
import { Pie, G2, measureTextWidth } from '@ant-design/plots';
import { isMobile } from 'react-device-detect';

export type DonutChartProps = {
	type?: string;
	data?: any;
	legendTitle?: string;
};

const { registerTheme } = G2;
registerTheme('custom-theme', {
	colors10: [
		'#4BB7BA',
		'#265C7E',
		'#96C93C',
		'#F17961',
		//'#FECE8C',
		// '#D7AB6E',
		// '#F8BCB0',
		// '#6F9D1C',
		// '#7D9DB2',
		// '#93D4D6',
	],
});

export const DonutChart: FC<DonutChartProps> = ({ data, legendTitle }) => {
	function renderStatistic(containerWidth: any, text: any, style: any) {
		const { width: textWidth, height: textHeight } = measureTextWidth(text, style);
		const R = containerWidth / 2; // r^2 = (w / 2)^2 + (h - offsetY)^2

		let scale = 1;

		if (containerWidth < textWidth) {
			scale = Math.min(
				Math.sqrt(
					Math.abs(
						Math.pow(R, 2) / (Math.pow(textWidth / 2, 2) + Math.pow(textHeight, 2))
					)
				),
				1
			);
		}

		const textStyleStr = `width:${containerWidth}px;`;
		return `<div style="${textStyleStr};font-size:${scale}em;line-height:${
			scale < 1 ? 1 : 'inherit'
		};">${text}</div>`;
	}

	let config = {
		theme: 'custom-theme',
		smooth: true,
		appendPadding: 10,
		angleField: 'value',
		colorField: 'type',
		color: [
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
		radius: 1,
		innerRadius: 0.7,
		legend: {
			position: isMobile ? 'bottom-left' : 'left',
			fontFamily: 'Inter',
			fontWeight: 600,
			title: {
				text: legendTitle || '',
				spacing: 12,
				size: 30,
			},
			//html: `<div class="ant-legend-item-text">"fsdfsdfsdfsdf"</div>`,
		},
		meta: {
			value: {
				formatter: (v: any) => `${v}`,
			},
		},
		label: {
			style: {
				textAlign: 'center',
				fontSize: 16,
				FontFace: 'Inter',
			},
		},
		interactions: [
			{
				type: 'element-selected',
			},
			{
				type: 'element-active',
			},
		],
		statistic: {
			title: {
				offsetY: -4,
				customHtml: (container: any, view: any, datum: any) => {
					const { width, height } = container.getBoundingClientRect();
					const d = Math.sqrt(Math.pow(width / 2, 2) + Math.pow(height / 2, 2));
					const text = datum ? datum.type : '';
					return renderStatistic(d, text, {
						fontSize: 18,
					});
				},
			},
			content: '',
		},
		tooltip: {
			customContent: (index: any, data: any) => {
				return (
					<div style={{ padding: '10px', display: 'flex', alignItems: 'center' }}>
						<span
							style={{
								marginRight: '5px',
								color: data?.[0]?.color,
								fontSize: '2.5rem',
							}}
						>
							●
						</span>
						{data?.[0]?.data?.type}:{' '}
						<span style={{ paddingLeft: '1rem' }}>{data?.[0]?.data?.percent}%</span>
					</div>
				);
			},
		},
	};

	// @ts-ignore
	return (
		<Box height={'194px'}>
			{/* 
// @ts-ignore */}
			<Pie {...config} data={data?.filter((x: any) => x?.value)} />
		</Box>
	);
};

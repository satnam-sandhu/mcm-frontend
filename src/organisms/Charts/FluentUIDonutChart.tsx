import React, { useState } from 'react';
import { Box } from 'atoms';

import {
	DonutChart,
	IChartProps,
	IChartDataPoint,
	DataVizPalette,
	getColorFromToken,
} from '@fluentui/react-charting';

export interface FluentUIDonutChartProps {
	data?: any;
	legendTitle?: string;
}

const FluentUIDonutChart = (props: FluentUIDonutChartProps) => {
	const { legendTitle, data } = props;
	const colors = [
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
	];

	let dynamicData = [
		{ legend: 'first', data: 40, color: getColorFromToken(DataVizPalette.color1) },
		{ legend: 'second', data: 20, color: getColorFromToken(DataVizPalette.color2) },
		{ legend: 'third', data: 30, color: getColorFromToken(DataVizPalette.color3) },
		{ legend: 'fourth', data: 10, color: getColorFromToken(DataVizPalette.color4) },
	];

	const [hideLabels, setHideLabels] = useState(false);
	const [showLabelsInPercent, setShowLabelsInPercent] = useState(false);
	const [innerRadius, setInnerRadius] = useState(60);

	dynamicData = data?.map(
		(x: any, key: number) =>
			(x = { ...x, color: colors[key], legend: x?.type, data: x?.count || x?.value })
	);

	return (
		<div>
			<div>
				<Box
					display={'flex'}
					flexDirection={{ xs: 'column-reverse', sm: 'unset' }}
					style={{ alignItems: 'center' }}
				>
					<Box
						width={{ xs: '100%', sm: '50%' }}
						style={{ flex: 1, fontFamily: 'Inter-Regular' }}
						textAlign={{ xs: 'center', sm: 'unset' }}
					>
						<div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '1rem' }}>
							{legendTitle || 'Organisation Type'}
						</div>
						<div style={{ fontSize: '12px' }}>
							{dynamicData?.map((item: any, index: number) => (
								<div key={index} style={{ marginBottom: '0.6rem' }}>
									<span style={{ color: item.color, marginRight: '5px' }}>
										&#9679;
									</span>
									{item.legend}{' '}
									<span>
										<b>{`${item?.percent?.toFixed(1) || 0}%`}</b>
									</span>
								</div>
							))}
						</div>
					</Box>
					<Box width={{ xs: '100%', sm: '50%' }} style={{ flex: 2 }}>
						<DonutChart
							data={{
								chartData: dynamicData,
							}}
							innerRadius={innerRadius}
							enabledLegendsWrapLines={true}
							legendProps={{
								allowFocusOnLegends: true,
							}}
							width={280}
							hideTooltip={true}
							hideLegend={true}
							hideLabels={hideLabels}
							showLabelsInPercent={showLabelsInPercent}
						/>
					</Box>
				</Box>
			</div>
		</div>
	);
};

export default FluentUIDonutChart;

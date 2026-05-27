import * as React from 'react';
import {
	DonutChart,
	IDonutChartProps,
	IChartProps,
	IChartDataPoint,
	DataVizPalette,
	getColorFromToken,
} from '@fluentui/react-charting';

export interface IExampleState {
	dynamicData: IChartDataPoint[];
	hideLabels: boolean;
	showLabelsInPercent: boolean;
	innerRadius: number;
	data?: any;
	legendTitle?: string;
}

export class FluentUIDonutChart extends React.Component<IDonutChartProps, IExampleState> {
	private _colors = [
		[
			DataVizPalette.color3,
			DataVizPalette.color4,
			DataVizPalette.color5,
			DataVizPalette.color6,
			DataVizPalette.color7,
		],
		[
			DataVizPalette.color8,
			DataVizPalette.color9,
			DataVizPalette.color10,
			DataVizPalette.color11,
		],
		[
			DataVizPalette.color12,
			DataVizPalette.color13,
			DataVizPalette.color14,
			DataVizPalette.color15,
		],
		[DataVizPalette.color16, DataVizPalette.color17, DataVizPalette.color18],
	];

	constructor(props: IDonutChartProps) {
		super(props);
		this.state = {
			dynamicData: [
				{ legend: 'first', data: 40, color: getColorFromToken(DataVizPalette.color1) },
				{ legend: 'second', data: 20, color: getColorFromToken(DataVizPalette.color2) },
				{ legend: 'third', data: 30, color: getColorFromToken(DataVizPalette.color3) },
				{ legend: 'fourth', data: 10, color: getColorFromToken(DataVizPalette.color4) },
			],
			hideLabels: false,
			showLabelsInPercent: false,
			innerRadius: 40,
		};

		this._changeData = this._changeData.bind(this);
		this._changeColors = this._changeColors.bind(this);
	}

	public render(): JSX.Element {
		const data: IChartProps = {
			chartTitle: 'Donut chart dynamic example',
			chartData: this.state.dynamicData,
		};

		return (
			<div>
				<div>
					<div style={{ display: 'flex', alignItems: 'center' }}>
						<div style={{ flex: 1, width: '50%', fontFamily: 'Inter-Regular' }}>
							{/* Your custom legend here */}
							<div
								style={{
									fontSize: '12px',
									fontWeight: 'bold',
									marginBottom: '1rem',
								}}
							>
								{'Organisation Type'}
							</div>
							<div style={{ fontSize: '12px' }}>
								{data?.chartData?.map((item: any, index: any) => (
									<div key={index}>
										<span style={{ color: item.color, marginRight: '3px' }}>
											&#9679;
										</span>
										{item.legend}
									</div>
								))}
							</div>
						</div>
						<div style={{ flex: 2, width: '50%' }}>
							{/* Your chart rendering here */}
							<DonutChart
								data={data}
								innerRadius={this.state.innerRadius}
								enabledLegendsWrapLines={true}
								legendProps={{
									allowFocusOnLegends: true,
								}}
								hideTooltip={true}
								hideLegend={true}
								hideLabels={this.state.hideLabels}
								showLabelsInPercent={this.state.showLabelsInPercent}
							/>
						</div>
					</div>
				</div>
			</div>
		);
	}

	private _changeData(): void {
		this.setState({
			dynamicData: [
				{
					legend: 'first',
					data: this._randomY(),
					color: getColorFromToken(DataVizPalette.color1),
				},
				{
					legend: 'second',
					data: this._randomY(),
					color: getColorFromToken(DataVizPalette.color2),
				},
				{
					legend: 'third',
					data: this._randomY(),
					color: getColorFromToken(DataVizPalette.color3),
				},
				{
					legend: 'fourth',
					data: this._randomY(),
					color: getColorFromToken(DataVizPalette.color4),
				},
			],
		});
	}

	private _changeColors(): void {
		this.setState({
			dynamicData: [
				{ legend: 'first', data: 40, color: this._randomColor(0) },
				{ legend: 'second', data: 20, color: this._randomColor(1) },
				{ legend: 'third', data: 30, color: this._randomColor(2) },
				{ legend: 'fourth', data: 10, color: this._randomColor(3) },
			],
		});
	}

	private _randomY(max = 300): number {
		return Math.floor(Math.random() * max + 5);
	}

	private _randomColor(index: number): string {
		return getColorFromToken(
			this._colors[index][Math.floor(Math.random() * this._colors[index].length)]
		);
	}
}

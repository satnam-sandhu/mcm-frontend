import { TimePicker, TimeProps, InputFieldBase, Text } from 'atoms';
import React from 'react';
import { Error } from 'atoms/Error';
import { Warning } from 'atoms/Warning';
import { Merge } from 'typings/utils';

interface FieldProps {
	label?: string;
	error?: string;
	warning?: string;
	marginBottom?: string;
}

export type TimePickerFieldProps = Merge<FieldProps, TimeProps>;

export const TimePickerField: React.FC<TimePickerFieldProps> = ({
	label,
	error,
	warning,
	marginBottom,
	...props
}: TimePickerFieldProps) => {
	let bottom = marginBottom ? marginBottom : '30px';

	return (
		<InputFieldBase>
			<Text
				textTransform="uppercase"
				as="label"
				fontSize="h3"
				color="primary.50"
				fontFamily="medium"
			>
				{label}
			</Text>
			<TimePicker
				style={{
					border: `1px solid ${error ? '#9B3634' : '#DEE4E5'}`,
					width: '100%',
					marginBottom: bottom,
					backgroundColor: error ? '#FFF1F1' : '#fcfcfc',
				}}
				{...props}
			/>
			{error && <Error text={error} />}
			{warning && <Warning text={warning} />}
		</InputFieldBase>
	);
};

import { InputFieldBase, Text } from 'atoms';
import { AutoComplete, AutoCompleteProps } from 'atoms/AutoComplete';
import { Error } from 'atoms/Error';
import { Warning } from 'atoms/Warning';
import React from 'react';
interface AutoCompleteFieldProps extends AutoCompleteProps {
	label?: string;
	error?: string;
	warning?: string;
	marginBottom?: string;
	labelSpace?: string;
}

export const AutoCompleteField: React.FC<AutoCompleteFieldProps> = ({
	label,
	error,
	warning,
	marginBottom,
	labelSpace,
	...props
}: AutoCompleteFieldProps) => {
	let bottom = marginBottom ? marginBottom : '30px';

	return (
		<InputFieldBase>
			<Text
				//textTransform="uppercase"
				as="label"
				fontSize="1.6rem"
				color="primary.50"
				fontFamily="semibold"
			>
				{label}
			</Text>
			<AutoComplete
				style={{
					border: `1px solid ${error ? '#9B3634' : '#DEE4E5'}`,
					width: '100%',
					marginBottom: `${bottom}`,
					...(labelSpace && { marginTop: labelSpace }),
				}}
				{...props}
				error={error}
			/>
			{error && <Error text={error} bottom="-10%" />}
			{warning && <Warning text={warning} />}
		</InputFieldBase>
	);
};

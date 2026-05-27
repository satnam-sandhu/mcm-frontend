import { AutoCompleteProps } from 'atoms/AutoComplete';
import { AutoCompleteField } from 'atoms/AutoCompleteField/AutoCompleteField';
import { useField } from 'formik';
import { FC } from 'react';
export interface FormAutoCompleteProps extends AutoCompleteProps {
	name: string;
	onOptionsChange?: (option: any) => void;
	marginBottom?: string;
	labelSpace?: string;
}

export const FormAutoComplete: FC<FormAutoCompleteProps> = ({
	name,
	onOptionsChange = (options) => {},
	...props
}) => {
	const [field, meta] = useField(name);
	const error = (meta.touched && meta.error) || '';

	return (
		<AutoCompleteField
			// {...field}
			{...props}
			error={error}
			onSelect={(value, option) => {
				field.onChange({ target: { name, value: option.key } });
				onOptionsChange(option);
			}}
		/>
	);
};

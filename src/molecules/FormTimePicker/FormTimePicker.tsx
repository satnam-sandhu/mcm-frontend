import { TimePickerField, TimePickerFieldProps } from 'atoms/TimePickerField';
import { useField } from 'formik';
import { FC } from 'react';
import { Merge } from 'typings/utils';

interface FormProps {
	name: string;
}
export type FormTimePickerProps = Merge<FormProps, TimePickerFieldProps>;

export const FormTimePicker: FC<TimePickerFieldProps> = ({ name = '', ...props }) => {
	const [field, meta] = useField(name);
	const error = (meta.touched && meta.error) || '';
	return (
		<TimePickerField
			{...field}
			error={error}
			onChange={(date, dateStrings) => field.onChange({ target: { name, value: date } })}
			onSelect={(date) => field?.onChange({ target: { name, value: date } })}
			clearIcon={false}
			{...props}
		/>
	);
};

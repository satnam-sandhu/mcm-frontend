import { InputFieldBase, Text } from 'atoms';
import styled from 'styled-components';

export interface ReadOnlyProps {
	label?: string;
	value?: string;
	customStyles?: string;
}

const StyledText = styled(Text)<ReadOnlyProps & any>`
	min-height: 46px;
	border: 1px solid #dee4e5;
	border-radius: 5px;
	background-color: #f5f5f5;
	text-transform: capitalize;
	font-size: 1.25rem;
	font-weight: 600;
	padding: 12px;
	position: relative;
	cursor: not-allowed;
`;

export const ReadOnlyField: React.FC<ReadOnlyProps> = ({
	value,
	label,
	customStyles,
	...props
}: ReadOnlyProps) => {
	return (
		<InputFieldBase
			width="100%"
			// minHeight="105px"
			position="relative"
			className={customStyles}
			mb="30px"
		>
			<Text
				textTransform="capitalize"
				as="label"
				fontSize="h5"
				color="primary.50"
				top="0"
				mb="0px"
				pb="0px"
				fontFamily="medium"
			>
				{label}
			</Text>
			<StyledText fontFamily="medium">{value}</StyledText>
		</InputFieldBase>
	);
};

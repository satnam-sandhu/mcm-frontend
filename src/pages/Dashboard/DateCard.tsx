import { Flex, Text } from 'atoms';
import { FC } from 'react';

export type DateCardProps = {
	data: any;
	selected?: boolean;
	disabled?: boolean;
	onClick: (date?: any) => void;
};

export const DateCard: FC<DateCardProps> = ({ data, selected = false, disabled, onClick }) => {
	const color = selected ? 'white.0' : 'primary.50';
	let bg = selected ? '#1582A4' : '#F5F5F5';
	bg = disabled ? '#eae8e8' : bg;

	return (
		<Flex
			justifyContent="center"
			alignItems="center"
			flexDirection="column"
			margin="10px 0 20px"
			width="40px"
			height="45px"
			fontWeight="600"
			cursor={disabled ? 'not-allowed' : 'pointer'}
			borderRadius="5px"
			backgroundColor={bg}
			color={color}
			onClick={() => onClick(data)}
		>
			<Text fontSize="10px">{data.format('ddd')}</Text>
			<Text>{data.format('DD')}</Text>
		</Flex>
	);
};

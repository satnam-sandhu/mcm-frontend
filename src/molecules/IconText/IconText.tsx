import { Box, BoxProps, Text } from 'atoms';
import { Flex } from 'atoms/Flex';
import { FC } from 'react';

export interface IconTextProps extends BoxProps {
	label?: string;
	color?: string;
	isselected: boolean;
	keyIndex: string;
	onClick: (key: string) => void;
}

export const IconText: FC<IconTextProps> = ({
	children,
	label = '',
	color = '#000',
	isselected,
	keyIndex,
	onClick,
}) => {
	return (
		<Box
			overflowX="hidden"
			overflowY="auto"
			p="2rem"
			border="1px solid"
			borderColor={isselected ? '#1582A4' : color}
			mx={5}
			width={110}
			borderRadius={5}
			minHeight={120}
			cursor="pointer"
			onClick={() => {
				onClick(keyIndex);
			}}
		>
			<Flex flexDirection="column" justifyContent="center" alignItems="center" fontSize={2}>
				{children}
				<Text
					textAlign="center"
					fontSize={12}
					color={isselected ? '#1582A4' : color}
					mt={5}
				>
					{label}
				</Text>
			</Flex>
		</Box>
	);
};

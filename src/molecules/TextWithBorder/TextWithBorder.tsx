import { Box, BoxProps, Flex, Text } from 'atoms';
import { FC } from 'react';

export interface TextWithBorderProps extends BoxProps {
	bg?: string;
}

export const TextWithBorder: FC<TextWithBorderProps> = () => {
	return (
		<Flex flexDirection="row" justifyContent="center" alignItems="center" my="1.4rem">
			<Box flex="1" width="100%" bg="grey.200" height="1px"></Box>
			<Text
				as="h2"
				flex="auto"
				p="0"
				m="0"
				maxWidth="50px"
				fontSize="14px"
				textAlign="center"
				fontFamily="medium"
			>
				Or
			</Text>
			<Box flex="1" width="max-content" bg="grey.200" height="1px"></Box>
		</Flex>
	);
};

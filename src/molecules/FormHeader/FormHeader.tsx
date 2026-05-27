import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Flex, Text, Box } from 'atoms';

interface FormHeaderProps {
	label: string;
	onClose?: () => void;
	paddingY?: string;
}

export const FormHeader: React.FC<FormHeaderProps> = ({
	label,
	onClose,
	paddingY = '30px',
}: FormHeaderProps) => {
	return (
		<Flex justifyContent="space-between" alignItems="center" paddingY={paddingY}>
			<Box>
				<Text
					as="h3"
					fontSize="h3"
					color="primary.50"
					fontWeight="semibold"
					fontFamily={'Archivo-Bold'}
					lineHeight={'h3'}
					pb="0px"
					mb="0px"
					wordBreak="break-word"
				>
					{label}
				</Text>
			</Box>
			{onClose && (
				<MemoCloseIcon
					fill="black"
					stroke="black"
					style={{ cursor: 'pointer' }}
					onClick={onClose}
				/>
			)}
		</Flex>
	);
};

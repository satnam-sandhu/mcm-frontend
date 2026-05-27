import { Box, Button, Flex, Modal, Text } from 'atoms';
import { Link } from 'react-router-dom';

export type NoCardsErrorMessageProps = {
	title?: string;
	message?: string | any;
	visible: boolean;
	onClose: () => void;
};

export const NoCardsErrorMessage = ({
	title,
	message,
	onClose,
	visible,
}: NoCardsErrorMessageProps) => {
	return (
		<Modal isOpen={visible} onClose={onClose} minWidthPct={30} zIndex={10000}>
			<Box p="30px">
				<Flex alignItems="center">
					<Box>
						<Text
							as="h4"
							fontSize="h4"
							mb="0"
							fontFamily="Inter-Bold"
							color="primary.50"
						>
							Please add new card or select one card
						</Text>
					</Box>
				</Flex>
				<Flex alignItems="center" mt="2rem">
					{' '}
					<Link to={'/coach/add-payment-method'}>
						<Button>Add Card</Button>
					</Link>
				</Flex>
			</Box>
		</Modal>
	);
};

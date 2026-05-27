import { Box, Button, Flex, Modal, Text, Icon } from 'atoms';

export type PaymentSuccessProps = {
	title?: string;
	message?: string | any;
	visible: boolean;
	onClose: () => void;
};

export const PaymentSuccess = ({ title, message, onClose, visible }: PaymentSuccessProps) => {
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
							Payment Successful
						</Text>
					</Box>
				</Flex>
				{/* <Flex flexDirection="column">
					<Text mt="15px" fontSize="16px" mb="3rem">
						{message}
					</Text>
				</Flex> */}
			</Box>
		</Modal>
	);
};

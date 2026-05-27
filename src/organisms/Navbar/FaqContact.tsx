import MemoHelpCircleIcon from 'assets/icons/HelpCircleIcon';
import { Box, Text } from 'atoms';
import useVisibleState from 'hooks/useVisibleStates';
import useAuth from 'pages/Auth/context/Authentication';
import React, { useState } from 'react';
import { ContactForm } from './ContactForm';

interface FaqContactProps {}

export const FaqContact: React.FC<FaqContactProps> = () => {
	const { visible, toggle } = useVisibleState();
	const [showForm, setShowForm] = useState(false);
	const {
		state: { user },
	} = useAuth();

	return (
		<Box mt="6px" mr="10">
			<MemoHelpCircleIcon cursor="pointer" onClick={() => toggle()} />
			{user && visible && (
				<Box
					position="absolute"
					background="white.0"
					right="-10px"
					top="95%"
					p="2rem"
					minWidth="15rem"
					boxShadow="0 0 20px rgba(179,179,179,0.19)"
					borderRadius="5px"
					onMouseLeave={toggle}
				>
					<Text
						as="p"
						fontSize="h2"
						fontFamily="medium"
						color="primary.50"
						cursor="pointer"
						onClick={() => setShowForm(true)}
					>
						Contact Us!
					</Text>
					<Text
						as="p"
						fontSize="h2"
						fontFamily="medium"
						color="primary.50"
						mb="0"
						onClick={() =>
							window.open('https://mcp.freshdesk.com/support/home', '_blank')
						}
					>
						FAQ
					</Text>
				</Box>
			)}
			<ContactForm visible={showForm} onClose={() => setShowForm(false)} />
		</Box>
	);
};

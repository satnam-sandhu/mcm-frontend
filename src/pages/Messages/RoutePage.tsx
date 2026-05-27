import React from 'react';
import { ConnectionProvider } from 'pages/Connections/context/connections';
import { Message } from './MessagePage';
import { MessageProvider } from './context/messages';

export interface MessageProps {}

export const RoutePage: React.FC<MessageProps> = (
	_props: MessageProps
) => {
	return (
		<ConnectionProvider>
			<MessageProvider>
				<Message />
			</MessageProvider>
		</ConnectionProvider>
	);
};

export default RoutePage
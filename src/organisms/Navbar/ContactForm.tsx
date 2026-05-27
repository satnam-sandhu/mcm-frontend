import { Box, Modal } from 'atoms';
import { FormHeader } from 'molecules/FormHeader';
import useAuth from 'pages/Auth/context/Authentication';
import React, { useEffect } from 'react';
import { FRESHDESK_CONTACT_URL } from 'settings/constants';
interface ContactFormProps {
	visible: boolean;
	onClose: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ visible, onClose }) => {
	const {
		state: { user },
	} = useAuth();

	return (
		<Modal isOpen={visible} onClose={onClose}>
			<Box paddingX="20px" marginBottom="50px">
				<FormHeader label="Submit a ticket" onClose={onClose} />
				<Box width="400px">
					<iframe
						title="Feedback Form"
						className="freshwidget-embedded-form"
						id="freshwidget-embedded-form"
						src={`${FRESHDESK_CONTACT_URL}/widgets/feedback_widget/new?&widgetType=embedded&formTitle=Help+%26+Support&submitTitle=Submit&submitThanks=Thank+you+for+the+your+feedback&searchArea=no&helpdesk_ticket[requester]=${user?.email}`}
						scrolling="no"
						height="525px"
						width="100%"
						frameBorder="0"
					/>
				</Box>
			</Box>
		</Modal>
	);
};

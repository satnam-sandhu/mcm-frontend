import React from 'react';
import { useParams } from 'react-router';

import { Box, Image, Text } from 'atoms';

import useOrganizations from './context/organizations';
import { profilePlaceholder, phoneNumberFormat } from 'helpers/common';

export interface ContactDetailsProps {
	contacts: any;
}

export const ContactDetails: React.FC<ContactDetailsProps> = ({
	contacts,
	..._props
}: ContactDetailsProps) => {
	const { id }: any = useParams();
	let ddd = false;
	const {
		actions: { getOne },
	} = useOrganizations();

	React.useEffect(() => {
		if (id && ddd) getOne(id);
	}, []);

	return (
		<>
			<Box>
				<Text mt="4rem" mb="3.1rem" fontFamily="Archivo-Bold" fontSize="h4">
					Contact
				</Text>
				{contacts?.map((x: any, index: number) => {
					return (
						<Box
							key={`contact-${index}`}
							background="white.0"
							mb="2rem"
							p="2.4rem"
							borderRadius="5px"
							boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						>
							<Image
								src={profilePlaceholder(x?.coachee)}
								alt="profile image"
								height="9.6rem"
								width="9.6rem"
								objectfit="contain"
								m="auto"
								borderRadius="48px"
								overflow="hidden"
								border="1px solid #E5E7EB"
							/>

							<Text
								fontFamily="Archivo-Bold"
								fontSize="h4"
								mt="1.6rem"
								textAlign="center"
							>
								{x?.firstName || 'N/A'} {x?.lastName || ''}
							</Text>

							<Box height="1px" bg="grey.200" my="2.4rem" />

							<Text>Email Address</Text>
							<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
								{x?.email || 'N/A'}
							</Text>

							<Text>Phone Number</Text>
							{x?.phone ? (
								<Text fontFamily="semibold" mb="1.6rem">
									{phoneNumberFormat(x?.countryCode, x?.phone)}
								</Text>
							) : (
								<Text fontFamily="semibold" mb="1.6rem">
									N/A
								</Text>
							)}

							<Text>Role</Text>
							<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
								{x?.role || 'N/A'}
							</Text>

							{/* <Button width="100%">Send welcome email</Button> */}
						</Box>
					);
				})}
			</Box>
		</>
	);
};

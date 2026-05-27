import { FC } from 'react';
import { Text, Box } from 'atoms';
import { phoneNumberFormat } from 'helpers/common';

interface CoachUserCardProps {
	item?: any;
	userType: string;
	connectionDetails?: any;
}

export const CoachUserCard: FC<CoachUserCardProps> = ({
	item,
	userType,
	connectionDetails,
}: CoachUserCardProps) => {
	return (
		<>
			<Box p="2.4rem">
				<Box style={{ gap: '1rem' }}>
					<Box width="100%">
						<Text>Email address</Text>
						<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
							{item?.email || 'N/A'}
						</Text>
					</Box>
					{item?.phone && (
						<Box width="100%">
							<Text>Phone number</Text>
							<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
								{phoneNumberFormat(item?.countryCode, item?.phone)}
								{/* {item?.countryCode ? '+' : ''}
								{item?.countryCode || ''} {item?.phone || 'N/A'} */}
							</Text>
						</Box>
					)}
					<Box width="100%">
						<Text>Pronouns</Text>
						<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
							{item?.meta?.pronoun || 'N/A'}
						</Text>
					</Box>

					<Box width="100%">
						<Text>Name Pronounciation</Text>
						<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
							{item?.meta?.pronounciation || 'N/A'}
						</Text>
					</Box>
					{userType === 'coach' && (
						<>
							<Box width="100%">
								<Text>Completed sessions</Text>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.organizationVerticalCode
										? `${
												item?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.completed || 0
										  } / ${
												item?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.total || 0
										  }`
										: `${
												item?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.completed || 0
										  }`}
								</Text>
							</Box>
						</>
					)}
				</Box>
			</Box>
		</>
	);
};

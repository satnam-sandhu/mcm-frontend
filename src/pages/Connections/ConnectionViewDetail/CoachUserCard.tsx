import { FC } from 'react';
import { Link } from 'react-router-dom';

import { Text, Box, Button } from 'atoms';

import { EnumKeyFromValue, CONNECTION_STATUS } from 'typings/enums/users';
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
						{item?.email ? (
							<>
								<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
									{item?.email || 'N/A'}
								</Text>
								<Link
									to={`/${userType}/other-profile/${item?._id}?previousPage=/${userType}/connections/view/${connectionDetails?._id}`}
								>
									<Button
										fontFamily="semibold"
										mb="1.6rem"
										wordBreak="break-word"
										color="#4BB7BA"
										variant="secondary"
										display="flex"
									>
										View Profile
									</Button>
								</Link>
							</>
						) : (
							<Text
								fontFamily="semibold"
								mb="1.6rem"
								wordBreak="break-word"
								color="#4BB7BA"
							>
								{item?.email || 'N/A'}
							</Text>
						)}
					</Box>
					{item?.phone && (
						<Box width="100%">
							<Text>Phone number</Text>
							<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
								{/* {item?.countryCode ? '+' : ''}
								{item?.countryCode || ''}{' '}
								{item?.phone?.replace(new RegExp(`^${item?.countryCode}`), '') ||
									'N/A'} */}
								{phoneNumberFormat(item?.countryCode, item?.phone)}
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
						<Text>Pronunciation</Text>
						<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
							{item?.meta?.pronunciation || 'N/A'}
						</Text>
					</Box>

					{userType === 'coach' && (
						<>
							{item?.anonymousOrganization && (
								<Box width="100%">
									<Text>Organisation</Text>
									<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
										{item?.anonymousOrganization || 'N/A'}
									</Text>
								</Box>
							)}

							{item?.clientRole && (
								<Box width="100%">
									<Text>Role</Text>
									<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
										{item?.clientRole || 'N/A'}
									</Text>
								</Box>
							)}

							{connectionDetails?.sessionType && (
								<Box width="100%">
									<Text>Session Type</Text>
									<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
										{connectionDetails?.sessionType?.sessionType || 'N/A'}{' '}
										{connectionDetails?.coachee?.organizationVerticalCodes
											?.length > 0 &&
										connectionDetails?.sessionType?.sessionType === 'Paid'
											? `( Paid in Session credits )`
											: ''}
									</Text>
								</Box>
							)}

							{connectionDetails?.coachingType && (
								<Box width="100%">
									<Text>Coaching Type</Text>
									<Text fontFamily="semibold" mb="1.6rem" wordBreak="break-word">
										{connectionDetails?.coachingType?.coachingType || 'N/A'}
									</Text>
								</Box>
							)}

							<Box width="100%">
								<Text>Completed sessions</Text>

								{connectionDetails?.organizationVerticalCode ? (
									<Text fontSize="14px" fontWeight="600" mb="24px">
										{`${
											connectionDetails?.meetingSessionsMeta?.find(
												(x: any) => x?.type === 2
											)?.completed || 0
										} / ${
											connectionDetails?.meetingSessionsMeta?.find(
												(x: any) => x?.type === 2
											)?.total || 0
										}`}
									</Text>
								) : (
									<Text fontSize="14px" fontWeight="600" mb="24px">
										{`${
											connectionDetails?.meetingSessionsMeta?.find(
												(x: any) => x?.type === 2
											)?.completed || 0
										}`}
									</Text>
								)}
							</Box>
						</>
					)}

					<Box width="100%">
						<Text>Status</Text>
						<Text
							fontFamily="semibold"
							mb="1.6rem"
							wordBreak="break-word"
							textTransform="capitalize"
						>
							{EnumKeyFromValue(
								CONNECTION_STATUS,
								connectionDetails?.status
							)?.toLowerCase()}
						</Text>
					</Box>

					{connectionDetails?.reasons?.length > 0 && (
						<Box width="100%">
							<Text>Reason</Text>
							<Text
								fontFamily="semibold"
								mb="1.6rem"
								wordBreak="break-word"
								textTransform="capitalize"
							>
								{connectionDetails?.reasons?.[0] || 'N/A'}
							</Text>
						</Box>
					)}
				{connectionDetails?.description &&
					![8, 9, 10].includes(connectionDetails?.status) && (
					<Box width="100%">
						<Text>Description</Text>
						<Text
							fontFamily="semibold"
							mb="1.6rem"
							wordBreak="break-word"
							textTransform="capitalize"
						>
							{connectionDetails?.description || 'N/A'}
						</Text>
					</Box>
				)}
				</Box>
			</Box>
		</>
	);
};

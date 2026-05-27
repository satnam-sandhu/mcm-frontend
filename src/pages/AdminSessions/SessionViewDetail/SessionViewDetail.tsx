import { FC, useState, useEffect } from 'react';
import { useParams } from 'react-router';
import moment from 'moment';

import { Box, Grid, Text } from 'atoms';
import PageHeader from 'molecules/PageHeader';
import BodyContainer from 'molecules/BodyContainer';

import { UserCard } from './UserCard';
import { AddAdditionalSession } from './AddAdditionalSession';
import { SessionFeedbacks } from './SessionFeedbacks';

import useSessions from 'pages/Session/context/sessions';

export interface SessionsDetailProps {}

export const SessionViewDetail: FC<SessionsDetailProps> = (_props: SessionsDetailProps) => {
	const { id, page }: any = useParams();

	const [showSessionModal, setSessionModal] = useState<boolean>(false);

	const {
		state: { currentSession, feedback },
		actions: { getSessionById, getFeedback },
	} = useSessions();

	useEffect(() => {
		if (id) {
			getSessionById(id);
			getFeedback(id);
		}
	}, [id]);

	return (
		<>
			<PageHeader title={`${currentSession?.title || 'N/A'}`} pl="10px" mb="1rem" />
			<Text>
				{/* 17th November, 11:00 to 13:00  */}
				{moment(currentSession?.startDateTime).format('Do MMM YYYY [at] hh:mm a')}
			</Text>

			<Grid
				gridTemplateColumns={{ xs: '100%', md: '66% 33%' }}
				mt="3.5rem"
				style={{ gap: '3.2rem' }}
			>
				<BodyContainer bg="transparent">
					{/* <Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					>
						<Box
							bg="#FFF"
							p="3.2rem"
							mb="3.2rem"
							boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
							borderRadius="5px"
						>
							<Text fontFamily="Archivo-Bold" fontSize={'h4'} mb="1rem">
								Session summary
							</Text>
							<Text>{currentSession?.summary || 'N/A'}</Text>
						</Box>
						<ConnectionCard item={currentSession} />
					</Box> */}

					<Box bg="#fff" p="24px" border="1px solid #E5E7EB">
						<Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
							Session Feedback
						</Text>
						{Array.isArray(feedback) && feedback.length > 0 ? (
							<SessionFeedbacks feedback={feedback} />
						) : (
							<Box
								height="calc(100vh - 330px)"
								borderRadius="5px"
								border="2px dashed #9CA3AF"
								display="flex"
								alignItems="center"
								justifyContent="center"
							>
								<Box textAlign="center">
									<Text
										as="span"
										fontSize="20px"
										fontFamily="medium"
										marginTop="24px"
									>
										No feedback available
									</Text>
								</Box>
							</Box>
						)}
					</Box>
				</BodyContainer>

				<Box>
					{/* <Text fontSize={'h4'} fontFamily={'Archivo-Bold'} mb="2.4rem">
						Information
					</Text> */}
					<Box
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						bg="#FFF"
						border="1px solid #E5E7EB"
					>
						<UserCard item={currentSession?.coach} />
						<Box height="1px" bg="grey.200" mx="2.4rem" />
						<UserCard
							type="coachee"
							item={currentSession?.coachee}
							addSession={() => {
								//setSessionModal(true);
							}}
							editSessionPackage={() => {
								//setSessionPackageModal(true);
							}}
							connectionDetails={{
								...currentSession?.connection,
								sessionPackage: currentSession?.sessionPackage,
							}}
						/>
					</Box>
				</Box>
			</Grid>
			{showSessionModal && (
				<AddAdditionalSession
					show={showSessionModal}
					onClose={() => setSessionModal(false)}
					onSubmit={(formValues) => {}}
				/>
			)}
		</>
	);
};

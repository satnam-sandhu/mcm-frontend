import { FC } from 'react';

import { Box, Button, Flex, Image, Text, Icon } from 'atoms';
//import { PROFILE_PLACEHOLDER } from 'settings/constants';
import { EnumKeyFromValue, EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';
import moment from 'moment';
import { profilePlaceholder } from 'helpers/common';

interface SchoolFormProps {
	defaultValue: any;
	callback?: (values: any, mode?: any) => void;
	onSubmit?: (values: any) => void | Promise<void>;
	userType?: string;
}

export const CoachCard: FC<SchoolFormProps> = ({
	onSubmit,
	callback,
	defaultValue = null,
	userType,
}: SchoolFormProps) => {
	let organizationName =
		userType === 'coach'
			? defaultValue?.coachee?.organizationVerticalCodes?.[0]?.organizationVertical
					?.organization?.name ||
			  defaultValue?.coachee?.anonymousOrganization ||
			  null
			: null;

	let name =
		userType === 'coach'
			? `${defaultValue?.coachee?.firstName || 'N/A'} ${defaultValue?.coachee?.lastName}`
			: `${defaultValue?.coach?.firstName || 'N/A'} ${defaultValue?.coach?.lastName}`;

	return (
		<Box
			width={{
				xs: '100%',
				sm: '50%',
				md: '33.3%',
				xl: '25%',
			}}
			p="1.2rem 1.6rem"
		>
			<Box
				p="4rem"
				justifyContent="space-between"
				alignItems="flex-start"
				style={{ gap: '40px' }}
				flex="none"
				order="2"
				alignSelf="stretch"
				flexGrow="0"
				bg="white.0"
				minWidth="300px"
				height="100%"
				boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
				borderRadius="5px"
			>
				<Flex justifyContent="center">
					{userType === 'coach' ? (
						<>
							<Box
								height="9.6rem"
								width="9.6rem"
								borderRadius="120px"
								overflow="hidden"
							>
								<Image
									// src={
									// 	defaultValue?.coachee?.images?.fileName
									// 		? `${defaultValue?.coachee?.images?.basePath}/${defaultValue?.coachee?.images?.directoryName}/${defaultValue?.coachee?.images?.fileName}`
									// 		: PROFILE_PLACEHOLDER
									// }
									height="9.6rem"
									width="9.6rem"
									src={profilePlaceholder(defaultValue?.coachee)}
									alt="profile image"
									objectfit="cover"
									border="1px solid #E5E7EB"
								/>
							</Box>
							{defaultValue?.meta?.firstMessage && (
								<Box
									background="#4BB7BA"
									borderRadius="12px"
									color={'#FFF'}
									fontFamily={'semibold'}
									as="span"
									p="2px 12px"
									position="absolute"
									zIndex={1}
									bottom="-1rem"
								>
									{/* {defaultValue?.coachee?.organization?.name ? 'New' : 'Invited'} */}
									New
								</Box>
							)}
						</>
					) : (
						<>
							<Box
								height="9.6rem"
								width="9.6rem"
								borderRadius="120px"
								overflow="hidden"
							>
								<Image
									// src={
									// 	defaultValue?.coach?.images?.fileName
									// 		? `${defaultValue?.coach?.images?.basePath}/${defaultValue?.coach?.images?.directoryName}/${defaultValue?.coach?.images?.fileName}`
									// 		: PROFILE_PLACEHOLDER
									// }
									height="9.6rem"
									width="9.6rem"
									src={profilePlaceholder(defaultValue?.coach)}
									alt="profile image"
									objectfit="cover"
									border="1px solid #E5E7EB"
								/>
							</Box>
						</>
					)}
				</Flex>

				<Box textAlign={'center'} mt="1.5rem">
					{' '}
					<Text
						fontSize="h4"
						lineHeight="h4"
						fontFamily="Archivo-Bold"
						mt="1.6rem"
						mb=".4rem"
						tooltip={true}
						whiteSpace="nowrap"
						overflow={'hidden'}
						style={{ 'text-overflow': 'ellipsis' }} // eslint-disable-line no-eval
					>
						{name}
					</Text>
					{organizationName ? (
						<Text fontSize="1.6rem" mb="1.6rem">
							{organizationName}
						</Text>
					) : (
						<Box mb="4.2rem" />
					)}
				</Box>
				<Box>
					<Text>Next Session</Text>
					<Text fontFamily="semibold" mb="1.6rem">
						{defaultValue?.nextSession?.startDateTime
							? moment(defaultValue?.nextSession?.startDateTime).format(
									'Do MMMM, hh:mm a'
							  )
							: 'TBC'}
					</Text>

					<Text>Completed sessions</Text>
					<Text fontFamily="semibold" mb="1.6rem">
						{defaultValue?.organizationVerticalCode
							? `${
									defaultValue?.meetingSessionsMeta?.find(
										(x: any) => x?.type === 2
									)?.completed || 0
							  }/${
									defaultValue?.meetingSessionsMeta?.find(
										(x: any) => x?.type === 2
									)?.total || 0
							  }` || 0
							: defaultValue?.meetingSessionsMeta?.find((x: any) => x?.type === 2)
									?.completed || 0}
					</Text>
				</Box>

			<Box>
				{defaultValue?.status !== CONNECTION_STATUS.ACTIVE && defaultValue?.status !== CONNECTION_STATUS.IDLE && (
					<>
						{(userType === 'coach' &&
							defaultValue?.status === CONNECTION_STATUS.INVITED) ||
						defaultValue?.status === CONNECTION_STATUS.INACTIVE ? (
								<>
									<Button
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'send-notification');
											}
										}}
									>
										<Flex justifyContent="center">
											<Icon
												name="messages"
												type="single"
												width="2rem"
												height={'2rem'}
												mr="1.3rem"
											/>{' '}
											{defaultValue?.meta?.remainderSent
												? 'Resend sign-up notification'
												: 'Send sign-up notification'}
										</Flex>
									</Button>
									<Button
										mt="1rem"
										variant="secondary"
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'view');
											}
										}}
									>
										View connection details
									</Button>
								</>
							) : defaultValue?.status === CONNECTION_STATUS.COMPLETED ? (
								<>
									<Text>Status</Text>
									<Text
										fontFamily="semibold"
										mb="1.6rem"
										textTransform="capitalize"
									>
										{EnumKeyFromValue(
											CONNECTION_STATUS,
											defaultValue?.status
										)?.toLowerCase()}
									</Text>
									<Button
										mt="1rem"
										variant="secondary"
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'view');
											}
										}}
									>
										View connection details
									</Button>
								</>
							) : (
								<>
									{' '}
									<Text>Status</Text>
									<Text
										fontFamily="semibold"
										mb="1.6rem"
										textTransform="capitalize"
									>
										{EnumKeyFromValue(
											CONNECTION_STATUS,
											defaultValue?.status
										)?.toLowerCase()}
									</Text>
									<Button
										mt="1rem"
										variant="secondary"
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'view');
											}
										}}
									>
										View connection details
									</Button>
								</>
							)}
						</>
					)}

				{(defaultValue?.status === CONNECTION_STATUS.ACTIVE || defaultValue?.status === CONNECTION_STATUS.IDLE) && (
					<>
						{userType === 'coach' && !defaultValue?.meta?.firstMessage && (
								<Button
									type="button"
									className="md"
									width="100%"
									onClick={() => {
										if (typeof callback === 'function') {
											callback(defaultValue, 'send-message');
										}
									}}
								>
									<Flex justifyContent="center">
										<Icon
											name="messages"
											type="single"
											width="2rem"
											height={'2rem'}
											mr="1.3rem"
										/>{' '}
										Send introductory message
									</Flex>
								</Button>
							)}

							{userType === 'coach' &&
								defaultValue?.meta?.firstMessage &&
								!defaultValue?.meta?.walkthroughSessionScheduled && (
									<Button
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'session-redirect');
											}
										}}
									>
										<Flex justifyContent="center">
											<Icon
												name="calendarIcon"
												stroke="white"
												width="2rem"
												mr="1.3rem"
											/>{' '}
											{defaultValue?.coachee?.organization?.name
												? 'Schedule chemistry session'
												: 'Schedule a session'}
										</Flex>
									</Button>
								)}

							{userType === 'coach' &&
								defaultValue?.meta?.firstMessage &&
								defaultValue?.meta?.walkthroughSessionScheduled && (
									<Button
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'session-redirect');
											}
										}}
									>
										<Flex justifyContent="center">
											<Icon
												name="calendarIcon"
												stroke="white"
												width="2rem"
												mr="1.3rem"
											/>{' '}
											Schedule next session
										</Flex>
									</Button>
								)}

							{userType === 'coach' &&
								defaultValue?.meta?.firstMessage &&
								defaultValue?.meta?.walkthroughSession && (
									<Button
										type="button"
										className="md"
										width="100%"
										onClick={() => {
											if (typeof callback === 'function') {
												callback(defaultValue, 'goto-sessions');
											}
										}}
									>
										<Flex justifyContent="center">
											<Icon
												name="tasks"
												stroke="white"
												width="2rem"
												mr="1.3rem"
											/>{' '}
											Go to session summary
										</Flex>
									</Button>
								)}

							{userType === 'coachee' && (
								<Button
									type="button"
									className="md"
									width="100%"
									onClick={() => {
										if (typeof callback === 'function') {
											callback(defaultValue, 'send-message');
										}
									}}
								>
									<Flex justifyContent="center">
										<Icon
											name="messages"
											type="single"
											width="2rem"
											height={'2rem'}
											mr="1.3rem"
										/>{' '}
										Send message
									</Flex>
								</Button>
							)}

							<Button
								mt="1rem"
								variant="secondary"
								type="button"
								className="md"
								width="100%"
								onClick={() => {
									if (typeof callback === 'function') {
										callback(defaultValue, 'view');
									}
								}}
							>
								View connection details
							</Button>
						</>
					)}
				</Box>
			</Box>
		</Box>
	);
};

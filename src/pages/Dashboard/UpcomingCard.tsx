import { MemoVideo } from 'assets/icons/Conference';
import { Box, Flex, Text } from 'atoms';
import moment from 'moment';
// import { getMeetingParams, joinSession } from 'pages/Schedules/AvailablitySetting.controller';
// import useSchedules from 'pages/Schedules/context/schedulesContext';
import { FC } from 'react';
import { useNavigate } from 'react-router';

export type UpcomingCardProps = {
	data?: any;
	selected?: boolean;
};

export const UpcomingCard: FC<UpcomingCardProps> = ({ data = {}, selected = false }) => {
	// let {
	// 	actions: { createMeeting },
	// } = useSchedules();

	const navigate = useNavigate();
	const color = selected ? 'white.0' : 'primary.50';
	const bg = selected ? '#1582A4' : '#F4F9FA';
	const roundBg = selected
		? 'linear-gradient(0deg, #19587B, #19587B), #C4C4C4'
		: 'linear-gradient(0deg, #C4DADE, #C4DADE), #C4C4C4';
	const iconColor = selected ? '#fff' : '#0C0442';

	function initiateMeeting() {
		// const params = getMeetingParams(data, currentPortal, getRefInviteeId);
		// createMeeting(params);
	}

	return (
		<Box
			padding="10px"
			backgroundColor={bg}
			borderRadius="5px"
			margin="10px 0 20px"
			color={color}
			cursor="pointer"
			onClick={() => {
				navigate(`/coach/schedules?sId=${data?._id}&selectedDate=${data?.fromDate}`);
			}}
		>
			<Flex justifyContent="space-between" alignItems="center">
				<Box
					width="45px"
					height="45px"
					fontWeight="600"
					fontSize="15px"
					lineHeight="45px"
					textAlign="center"
					background={roundBg}
					borderRadius="50%"
				>
					<Text fontWeight="600" fontSize="15px" textTransform="uppercase">
						{data?.coach?.firstName?.charAt(0)}
					</Text>
				</Box>
				<Box width="85%">
					<Flex justifyContent="space-between">
						<Text fontWeight="600">
							{data?.coach?.firstName} {data?.coach?.lastName} - Client :{' '}
							{data?.client?.alias ?? ''}
						</Text>
						<MemoVideo
							enabled={false}
							width="24px"
							height="24px"
							stroke={iconColor}
							cursor="pointer"
							onClick={initiateMeeting}
						/>
					</Flex>
					<Flex justifyContent="space-between" marginTop="10px">
						<Text fontWeight="500" fontSize="12px" maxWidth="200px">
							{data?.title}
						</Text>
						<Text fontSize="12px">
							{moment(data?.fromDate).local().format('MMM DD')}
							{' | '}
							{moment(data?.fromDate).local().format('hh:mm a')}
							{' - '}
							{moment(data?.toDate).local().format('hh:mm a')}
						</Text>
					</Flex>
				</Box>
			</Flex>
		</Box>
	);
};

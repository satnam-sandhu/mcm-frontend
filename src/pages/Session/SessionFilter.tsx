import React, { useState, useEffect } from 'react';
import { Form, Formik } from 'formik';
import { Box, Calendar, Button, Text } from 'atoms';
import { FormSelect } from 'molecules';
import _ from 'lodash';
import moment from 'moment';
import useAuth from 'pages/Auth/context/Authentication';
import useSessions from 'pages/Session/context/sessions';
import useConnections from 'pages/Connections/context/connections';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	markedDates?: any;
}

export const SessionFilter: React.FC<FilterProps> = ({
	onClose,
	onFilter,
	markedDates,
	initialValues = {
		meetingSessionTypes: [],
		connectionTypes: [],
		coachees: [],
	},
}: FilterProps) => {
	const {
		state: { currentPortal: userType, user },
	} = useAuth();

	const {
		state: { sessionUserData },
		actions: { getSessionUserData },
	} = useSessions();

	const {
		state: { list: connectionsList },
		actions: { fetchAllConnections },
	} = useConnections();

	const { meetingSessionTypes } = sessionUserData;
	const [date, setDate] = useState<any>(moment());

	useEffect(() => {
		if (userType == 'coach') {
			getSessionUserData(user?._id);
			fetchAllConnections({
				all: true,
				coach: user?._id,
			});
		}
	}, [userType]);

	const dateCellRender = (date: any) => {
		const dateString = date.format('YYYY-MM-DD');
		const hasMarker = markedDates[dateString];

		return (
			<div className="calendar-cell">
				{hasMarker && <span className="dot-marker" />}
				{/* {date.date()} */}
			</div>
		);
	};

	return (
		<Box>
			<Formik
				initialValues={initialValues}
				onSubmit={(values) => {
					//onFilter(values);
				}}
				enableReinitialize
			>
				{() => (
					<Form>
						<Box
							className="sessionCalendar"
							mb="24px"
							p={{ xs: '0px 10px', md: '0 32px' }}
						>
							<Calendar
								value={date}
								onSelect={(newDate: any) => {
									setDate(moment(newDate));
									if (newDate && onFilter)
										onFilter({
											startDate: moment(newDate.format()).startOf('day'),
											endDate: moment(newDate.format()).endOf('day'),
										});
								}}
								onChangeMonth={(newDate: any) => {
									setDate(moment(newDate));
									if (newDate && onFilter)
										onFilter({
											startDate: moment(newDate.format()).startOf('month'),
											endDate: moment(newDate.format()).endOf('month'),
										});
								}}
								dateCellRender={dateCellRender}
							/>
						</Box>
						{userType === 'coach' && (
							<Box p="0 32px">
								{meetingSessionTypes && (
									<>
										<Text
											fontWeight="semibold"
											fontSize="16px"
											color="primary.50"
											mb="8px"
										>
											Session type
										</Text>
										<FormSelect
											name="meetingSessionTypes"
											label="Session Type"
											placeholder="Filter by session type"
											labelHide={true}
											allowClear={true}
											mode="multiple"
											options={meetingSessionTypes?.map((obj: any) => {
												return {
													key: obj?._id,
													label: obj?.name,
													value: obj?._id,
												};
											})}
											mb="24px"
											onChangeCustom={(val) => {
												if (val && onFilter)
													onFilter({ meetingSessionTypes: val });
												else if (onFilter)
													onFilter({ meetingSessionTypes: [] });
											}}
										/>
									</>
								)}
								{connectionsList?.connections && (
									<>
										<Text
											fontWeight="semibold"
											fontSize="16px"
											color="primary.50"
											mb="8px"
										>
											Participants
										</Text>
										<FormSelect
											name="coachees"
											label="Participants"
											placeholder="Filter by participants"
											labelHide={true}
											allowClear={true}
											mode="multiple"
											options={_.uniqBy(
												connectionsList?.connections,
												'coachee._id'
											)?.map((obj: any) => {
												return {
													label: `${obj?.coachee?.firstName} ${obj?.coachee?.lastName}`,
													value: obj?.coachee?._id,
												};
											})}
											mb="24px"
											onChangeCustom={(val) => {
												if (val && onFilter) onFilter({ coachees: val });
												else if (onFilter) onFilter({ coachees: [] });
											}}
										/>
									</>
								)}
								{
									<>
										<Text
											fontWeight="semibold"
											fontSize="16px"
											color="primary.50"
											mb="8px"
										>
											Connection Type
										</Text>
										<FormSelect
											name="connectionTypes"
											label="Connection Type"
											placeholder="Filter by connection type"
											labelHide={true}
											allowClear={true}
											mode="multiple"
											options={[
												{
													label: 'Invited',
													value: 1,
												},
												{
													label: 'Matched',
													value: 2,
												},
											]}
											mb="24px"
											onChangeCustom={(val) => {
												if (val && onFilter)
													onFilter({ connectionTypes: val });
												else if (onFilter)
													onFilter({ connectionTypes: [] });
											}}
										/>
									</>
								}
								{((initialValues.connectionTypes &&
									initialValues.connectionTypes.length > 0) ||
									(initialValues.coachees && initialValues.coachees.length > 0) ||
									moment(initialValues?.startDate?.format())
										.utc()
										.format('YYYY-MM-DD') ===
										moment(
											moment(initialValues?.endDate?.format())?.startOf('day')
										)
											.utc()
											.format('YYYY-MM-DD') ||
									(initialValues.meetingSessionTypes &&
										initialValues.meetingSessionTypes.length > 0)) && (
									<Button
										width="100%"
										className="md"
										variant="secondary"
										onClick={() => {
											onFilter({
												startDate: moment().startOf('month'),
												endDate: moment().endOf('month'),
												meetingSessionTypes: [],
												coachees: [],
												connectionTypes: [],
											});
										}}
									>
										Clear Filter
									</Button>
								)}
							</Box>
						)}
					</Form>
				)}
			</Formik>
		</Box>
	);
};

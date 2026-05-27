//import { Box } from 'atoms';
import { useLocationQuery } from 'hooks/useLocationQuery';
//import BodyContainer from 'molecules/BodyContainer';
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
//import tutorialHeader from '../../assets/images/tutorials/reports/header.png';
// import { ImportExcel } from '../Reports';
import { Box, Button, Flex, Text, Icon } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import moment from 'moment';

import { NewCoachingLog } from './Coaching/NewCoachingLog';
import { NewSupervisionLog } from './Supervision/NewSupervisionLog';
import { UploadReportLog } from './Coaching/UploadReportLog';

import useConnections from 'pages/Connections/context/connections';
import useAuth from 'pages/Auth/context/Authentication';
import useReports from 'pages/Reports/context/reports';

export interface ListProps {}

export const ReportAddEditDetail: React.FC<ListProps> = ({}: ListProps) => {
	//const { ...restParams } = useLocationQuery();
	const DefaultCoachingType = 'Executive Coaching';
	const DefaultSessionType = 'Paid';
	const navigate = useNavigate();
	const searchParams = useLocationQuery();
	//const [currentTab, setCurrentTab] = React.useState<any>(type);
	const { type, page, mode, id } = useParams();
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	//const setQuery = useLocationQuerySet();

	// React.useEffect(() => {
	// 	if (type !== '') {
	// 		//setCurrentTab(type);
	// 		setQuery({ ...restParams, type: '' });
	// 	}
	// }, [useLocationQuery, type]);

	const {
		state: { user },
	} = useAuth();

	const {
		state: { currentReport, reportDropdownOptions },
		actions: {
			createOne,
			getOne,
			deleteReports,
			downloadSampleReport,
			fetchDropdownOptions,
			uploadReport,
		},
	} = useReports();

	const {
		//state: { currentTask },
		actions: { sendInvite },
	} = useConnections();

	useEffect(() => {
		if (type !== '' && id) {
			getOne(id, page, (data) => {});
		}
	}, []);

	useEffect(() => {
		fetchDropdownOptions({
			types: ['clientType', 'coachingType', 'reportSessionType', 'tag'],
		});
	}, []);

	const title = () => {
		return mode === 'view'
			? `View ${page || ''} report entry`
			: id
			? `Edit ${page || ''} report entry`
			: `Add ${page || ''} report entry`;
	};

	return (
		<>
			{mode !== 'upload' && (
				<PageHeader title={title()} pl="10px">
					{' '}
					{mode === 'view' && (
						<Flex>
							<Button
								id="view"
								variant="primary"
								cursor="pointer"
								onClick={() =>
									navigate(
										`/coach/reports/${page}/edit/${id}?previousPage=/coach/reports&previousText=Reports`
									)
								}
							>
								Edit
							</Button>
							<Button
								id="view"
								variant="secondary"
								cursor="pointer"
								ml="1rem"
								onClick={() => setAskDeleteConfirmation(true)}
							>
								<Flex alignItems="center">
									<Icon
										name="deleteIcon"
										width="1.7rem"
										height="1.7rem"
										mr="1.2rem"
										fill="#000000"
									/>
									Delete entry
								</Flex>
							</Button>

							{currentReport?.meetingSessionId && (
								<Button
									id="view"
									variant="secondary"
									cursor="pointer"
									ml="1rem"
									onClick={() => {
										navigate(
											`/coach/sessions/${currentReport?.meetingSessionId}?previousPage=/coach/reports/${page}/view/${currentReport?._id}&previousText=Back`
										);
									}}
								>
									View session history
								</Button>
							)}
						</Flex>
					)}
				</PageHeader>
			)}

			{(mode === 'add' || ((mode === 'edit' || mode === 'view') && currentReport?._id)) &&
				page === 'coaching' && (
					<NewCoachingLog
						//existingValue={selectedReport}
						defaultValue={
							id && currentReport?._id
								? {
										...currentReport,
										sessionDate: moment(
											currentReport?.sessionDate,
											'YYYY-MM-DD'
										).format('YYYY-MM-DD'), // Next day date changing issue fixed
								  }
								: {
										sessionDate: moment().format('YYYY-MM-DDThh:mm:ss'),
										sessionEndDate: moment().format('YYYY-MM-DDThh:mm:ss'),
										coachingType: reportDropdownOptions?.coachingType?.find(
											(x: any) => x?.coachingType === DefaultCoachingType
										)?._id,
										sessionType: reportDropdownOptions?.reportSessionType?.find(
											(x: any) => x?.sessionType === DefaultSessionType
										)?._id,
								  }
						}
						isEdit={mode === 'edit'}
						mode={mode}
						onClose={() => {
							//setSelectedReport(null);
						}}
						onSubmit={(report: any) => {
							let newData = {
								...report,
								reportType: 'coaching',
							};
							if (id) {
								newData.payload._id = id;
								newData.payload.reSendSignupNotification =
									report?.payload?.sendSignupNotification;
								newData.payload.sendSignupNotification = false;
							} else {
								newData.payload.sendSignupNotification =
									report?.payload?.sendSignupNotification;
							}

							createOne(
								newData,
								() => {
									navigate(`/coach/reports`);
								},
								id ? 'Report updated successfully' : ''
							);
						}}
						clientId={searchParams?.clientId}
						duration={searchParams?.duration}
						resendSignupNotification={(report: any) => {
							let newData: any;
							if (report?.sendSignupNotification)
								newData = {
									payload: {
										...report,
										resendSignupNotification: true,
										coachee: report?.coachee?._id,
										_id: id,
									},
									resendSignupNotification: true,
									reportType: 'coaching',
								};
							else
								newData = {
									payload: {
										...report,
										sendSignupNotification: true,
										resendSignupNotification: true,
										coachee: report?.coachee?._id,
										_id: id,
									},
									sendSignupNotification: true,
									resendSignupNotification: true,
									reportType: 'coaching',
								};
							sendInvite(
								{
									coach: newData?.payload?.coach,
									coachee: currentReport?.coachee?._id,
									_id: newData?.payload?.connection?._id,
								},
								() => {
									getOne(id, page, (data) => {});
								}
							);
						}}
						userId={user?._id}
					/>
				)}
			{(mode === 'add' || mode === 'edit' || mode === 'view') && page === 'supervision' && (
				<NewSupervisionLog
					defaultValue={
						id && currentReport?._id
							? currentReport
							: {
									sessionDate: moment().format('YYYY-MM-DDThh:mm:ss'),
									sessionEndDate: moment().format('YYYY-MM-DDThh:mm:ss'),
							  }
					}
					isEdit={mode === 'edit'}
					mode={mode}
					onClose={() => {
						//setSelectedReport(null);
					}}
					onSubmit={(report: any) => {
						let newData = {
							...report,
							sendSignupNotification: report?.payload?.sendSignupNotification,
							reportType: 'supervision',
						};
						if (id) {
							newData.payload._id = id;
						}
						createOne(newData, () => {
							navigate(`/coach/reports/supervision`);
						});
					}}
				/>
			)}

			{mode === 'upload' && (
				<UploadReportLog
					page={page}
					downloadSampleReport={() => {
						downloadSampleReport(page);
					}}
				/>
			)}

			{askDeleteConfirmation && (
				<AskConfirmation
					title={'Delete report entry?'}
					message={
						<Text>
							Are you sure you wish to delete this report entry? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
					}}
					onOk={() => {
						deleteReports(id, page, () => {
							setAskDeleteConfirmation(false);
							navigate('/coach/reports');
						});
					}}
					onOkText={'Delete'}
				/>
			)}
		</>
	);
};

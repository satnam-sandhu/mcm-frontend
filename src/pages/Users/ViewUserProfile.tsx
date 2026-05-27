import { Modal } from 'antd';
import { Link } from 'react-router-dom'
import { Box, Button, Flex, Grid, Image, Input, Select, Text } from 'atoms';
import { profilePlaceholder, phoneNumberFormat } from 'helpers/common';
import { ViewField } from 'molecules/ViewField';
import { FC, useEffect, useState } from 'react';
import useUsers from './context/users';
import { formatDate, formatDateTime } from 'helpers/date-helpers';
import { CONNECTION_STATUS_UI } from 'typings/enums/users';

interface UserFormProps {
	defaultValue: any;
	listType?: string;
}

const STATUS = ['Created', 'Verified', '', 'Inactive'];

export const ViewUserProfile: FC<UserFormProps> = ({
	defaultValue = null,
	listType,
}: UserFormProps) => {
	const {
		actions: { updateAdminUserFreeCredit, updateOne, getAdminUserById },
	} = useUsers();

	const [initialValue, setInitialValue]: any = useState({});
	const [mode, setMode]: any = useState('view');
	const [activeConnection, setActiveConnections]: any = useState([]);
	const [brokenConnection, setBrokenConnections]: any = useState([]);
	const [completedConnection, setCompletedConnection]: any = useState([]);
	const [showModal, setShowModal]: any = useState(false);
	const [showConnections, setShowConnections]: any = useState({});
	const [freeCredit, setFreeCredit]: any = useState(0);
	const [matchingEligibility, setMatchingEligibility]: any = useState('no');

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
			});
			setFreeCredit(defaultValue?.credits?.freeCredits);
			setMatchingEligibility(
				defaultValue?.preference?.coach?.matchingEligiblity !== null &&
				defaultValue?.preference?.coach?.matchingEligiblity !== undefined
					? defaultValue?.preference?.coach?.matchingEligiblity
						? 'yes'
						: 'no'
					: 'no'
			);
			setActiveConnections(defaultValue?.activeEngagement);
			setBrokenConnections(defaultValue?.brokenEngagement);
			setCompletedConnection(defaultValue?.completeEngagement);
		}
	}, [defaultValue]);

	return (
		<>
			<Box>
				<Box display={{ md: 'flex', xs: 'block' }} justifyContent="space-between">
					<Text fontFamily="Archivo-Bold" fontSize="h3" mb="1rem" fontWeight="400">
						Profile
					</Text>
					{listType !== 'coachees' && mode === 'view' && (
						<Button
							mb={{ xs: '2rem', sm: 'unset' }}
							variant="secondary"
							className="md"
							onClick={() => {
								setMode('edit');
								setMatchingEligibility(
									defaultValue?.preference?.coach?.matchingEligiblity !== null &&
									defaultValue?.preference?.coach?.matchingEligiblity !== undefined
										? defaultValue?.preference?.coach?.matchingEligiblity
											? 'yes'
											: 'no'
										: 'no'
								);
							}}
						>
							{' '}
							Edit{' '}
						</Button>
					)}
					{listType !== 'coachees' && mode === 'edit' && (
						<Flex>
							<Button
								variant="secondary"
								className="md"
								onClick={() => {
									setMode('view');
									setMatchingEligibility(
										defaultValue?.preference?.coach?.matchingEligiblity !== null &&
										defaultValue?.preference?.coach?.matchingEligiblity !== undefined
											? defaultValue?.preference?.coach?.matchingEligiblity
												? 'yes'
												: 'no'
											: 'no'
									);
								}}
							>
								{' '}
								Cancel{' '}
							</Button>
							<Button
								variant="primary"
								className="md"
								ml="8px"
								onClick={() => {
									const newDefault = { ...defaultValue };
									if (freeCredit > 0) {
										newDefault.credits.freeCredits = freeCredit;
										setInitialValue(newDefault);
										updateAdminUserFreeCredit(
											newDefault._id,
											{
												freeCredits: +freeCredit,
											},
											listType
										);
									}
									// Update matching eligibility (only for non-tgcCoaches)
									if (listType !== 'tgcCoaches') {
										const payload = {
											isAdmin: true,
											preference: {
												coach: {
													matchingEligiblity: matchingEligibility == 'yes',
												},
											},
										};
										updateOne(defaultValue?._id, payload, () => {
											getAdminUserById(listType, defaultValue?._id);
										});
									}
									setMode('view');
								}}
							>
								{' '}
								Save{' '}
							</Button>
						</Flex>
					)}
				</Box>
				<Grid
					p="2.4rem"
					border="1px solid"
					borderColor="grey.200"
					borderRadius="0.5rem"
					boxShadow=" 0px 0px 20px rgba(0, 0, 0, 0.05)"
					bg="#ffffff"
					mb="2rem"
				>
					<ViewField
						label="Profile completed"
						value={defaultValue?.meta?.profileCompleted ? 'Yes' : 'No'}
					/>
					<ViewField
						label="Email address"
						value={defaultValue?.email || ''}
						textType="lowercase"
					/>
					{listType !== 'coachees' && listType !== 'tgcCoaches' && (
						<>
							{mode === 'view' ? (
								<ViewField
									label="Matching Eligibility"
									value={
										defaultValue?.preference?.coach?.matchingEligiblity !== null &&
										defaultValue?.preference?.coach?.matchingEligiblity !== undefined
											? defaultValue?.preference?.coach?.matchingEligiblity
												? 'Yes'
												: 'No'
											: 'N/A'
									}
								/>
							) : (
								<>
									<Text mt="1rem" fontWeight="semi-bold">Matching Eligibility</Text>
									<Select
										labelHide={true}
										label="Matching Eligibility"
										placeholder="Select an option"
										options={[
											{ label: 'Yes', value: 'yes' },
											{ label: 'No', value: 'no' },
										]}
										showSearch={true}
										value={matchingEligibility}
										onChange={(value) => {
											setMatchingEligibility(value);
										}}
									/>
								</>
							)}
						</>
					)}

					{listType !== 'coachees' && (
						<>
							{mode === 'view' ? (
								<ViewField
									label="Free credits"
									value={defaultValue?.credits?.freeCredits || '0'}
								/>
							) : (
								<>
									<Text fontWeight="semi-bold">Free credits</Text>
									<Input
										value={freeCredit}
										onInput={(e: any) => {
											setFreeCredit(e?.target?.value);
										}}
									/>
									{freeCredit <= 0 && (
										<Text color="#f00" mb="1rem">
											Free Credit should be greater than 0
										</Text>
									)}
								</>
							)}
							<ViewField
								label="Available credits"
								value={
									defaultValue?.credits?.availableCredits >= 2147483647
										? 'UNLIMITED'
										: defaultValue?.credits?.availableCredits || '0'
								}
							/>
							<ViewField
								label="Earned credits"
								value={defaultValue?.credits?.earnedCredits || '0'}
							/>
							<ViewField
								label="Pending credits"
								value={defaultValue?.credits?.pendingCredits || '0'}
							/>
							<ViewField
								label="Purchased credits"
								value={
									defaultValue?.credits?.purchasedCredits >= 2147483647
										? 'UNLIMITED'
										: defaultValue?.credits?.purchasedCredits || '0'
								}
							/>
							<ViewField
								label="Used credits"
								value={defaultValue?.credits?.usedCredits || '0'}
							/>
						</>
					)}

					<ViewField
						label="Phone number"
						value={
							defaultValue?.phone
								? phoneNumberFormat(defaultValue?.countryCode, defaultValue?.phone)
								: '-'
						}
					/>
					<ViewField label="Status" value={STATUS[defaultValue?.status] || ''} />
					<Box height="1px " bg="grey.200" mb="1.6rem" />
					<ViewField
						label="Pronouns"
						value={defaultValue?.meta?.pronoun || 'Not specified'}
					/>
					<ViewField
						label="Pronunciation"
						value={defaultValue?.meta?.pronunciation || 'Not specified'}
					/>
					<Box height="1px " bg="grey.200" mb="1.6rem" />
					{listType !== 'coachees' ? (
						<>
							<ViewField label="School" value={defaultValue?.school?.name || 'N/A'} />
							<ViewField label="Cohort" value={defaultValue?.cohort?.name || 'N/A'} />
							<Box height="1px " bg="grey.200" mb="1.6rem" />

							{/* Connections */}
							<Box
								display={{ md: 'flex', xs: 'block' }}
								justifyContent="space-between"
							>
								<ViewField
									label="Active engagements"
									value={activeConnection?.length || '0'}
								/>
								{activeConnection?.length > 0 && (
									<Button
										variant="transparent"
										onClick={() => {
											setShowModal(true);
											setShowConnections({
												text: 'Active Connections',
												connections: activeConnection,
											});
										}}
									>
										View Details
									</Button>
								)}
							</Box>
							<Box
								display={{ md: 'flex', xs: 'block' }}
								justifyContent="space-between"
							>
								<ViewField
									label="Completed engagements"
									value={completedConnection?.length || '0'}
								/>
								{completedConnection?.length > 0 && (
									<Button
										variant="transparent"
										onClick={() => {
											setShowModal(true);
											setShowConnections({
												text: 'Completed Connections',
												connections: completedConnection,
											});
										}}
									>
										View Details
									</Button>
								)}
							</Box>
							{/* Connections */}

							<Box height="1px " bg="grey.200" mb="1.6rem" />
							<ViewField
								label="Joining Date"
								value={formatDate(defaultValue?.createdAt) || '-'}
							/>
							<ViewField
								label="Last Active Date"
								value={formatDate(defaultValue?.meta?.lastActiveAt) || '-'}
							/>
						</>
					) : (
						<>
							{activeConnection?.length > 0 ? (
								<>
									<Box display="flex" mb="1rem">
										<Image
											src={profilePlaceholder(activeConnection[0]?.coach)}
											alt="profile image"
											height="48px"
											width="48px"
											objectfit="contain"
											borderRadius="50%"
											overflow="hidden"
										/>

										<Box ml="8px">
											<ViewField
												label="Coach"
												value={
													`${activeConnection[0]?.coach?.firstName} ${activeConnection[0]?.coach?.lastName}` ||
													''
												}
											/>
										</Box>
									</Box>
									<ViewField
										label="Email address"
										value={activeConnection[0]?.coach?.email || 'N/A'}
										textType="lowercase"
									/>
									<ViewField
										label="Phone number"
										value={` ${activeConnection[0]?.coach?.preference?.coach?.phone ||
											'-'
											}`}
									/>
									<ViewField
										label="Completed sessions"
										value={
											defaultValue.organizationVerticalCodes?.[0]
												? `${activeConnection[0]?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.completed || 0
												}/${activeConnection[0]?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.total || 0
												}`
												: activeConnection[0]?.meetingSessionsMeta?.find(
													(x: any) => x?.type === 2
												)?.completed || 0
										}
									/>

									<Box pb={'1.6rem'}>
										<Box>
											<Text pb="0px" mb="0px">
												Code
											</Text>
										</Box>
										<Box>
											<Link to={`/admin/organizations/${activeConnection?.[0]?.coachee
												?.organizationVerticalCodes?.[0]?.organizationVertical?.organization?._id}/codes/edit/${activeConnection?.[0]?.coachee
													?.organizationVerticalCodes?.[0]?.organizationVertical?._id}?previousPage=/admin/users/view/coachees/${defaultValue?._id}&code=${activeConnection?.[0]?.coachee?.organizationVerticalCodes?.[0]?.code}`}>
												<Text fontWeight="semibold" pb="0px" mb="0px" textTransform={'capitalize'}>
													{activeConnection?.[0]?.coachee?.organizationVerticalCodes?.[0]?.code || 'N/A'}
												</Text>
											</Link>
										</Box>
									</Box>

								</>
							) : (
								<ViewField label="Coach" value="N/A" />
							)}
						</>
					)}


					{/* Broken/Declined Connection Start */}
					{brokenConnection?.length > 0 && listType === 'coachees' && (
						<Box pb={'1.6rem'}>
							<Box>
								<Text pb="0px" mb="0px">
									<b>Broken/Declined Connections</b>
								</Text>
							</Box>
							<Box style={{ marginTop: '1rem' }}>
								<table style={{
									width: '100%',
									borderCollapse: 'collapse',
									fontFamily: 'Arial, sans-serif',
									boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
								}}>
									<thead>
										<tr>
											<th style={{
												padding: '12px 16px',
												borderBottom: '1px solid #ddd',
												backgroundColor: '#f5f5f5',
												textAlign: 'left'
											}}>Coach Name</th>
											<th style={{
												padding: '12px 16px',
												borderBottom: '1px solid #ddd',
												backgroundColor: '#f5f5f5',
												textAlign: 'left'
											}}>Date</th>
											<th style={{
												padding: '12px 16px',
												borderBottom: '1px solid #ddd',
												backgroundColor: '#f5f5f5',
												textAlign: 'left'
											}}>Status</th>
										</tr>
									</thead>
									<tbody>
										{brokenConnection?.map((x: any) => {
											return <tr key={x?._id}>
												<td style={{
													padding: '12px 16px',
													borderBottom: '1px solid #eee'
												}}>{x?.coach?.firstName || 'N/A'} {x?.coach?.lastName || ''}</td>
												<td style={{
													padding: '12px 16px',
													borderBottom: '1px solid #eee'
												}}>{x?.updatedAt ? formatDateTime(x?.updatedAt, 'DD/MM/YYYY hh:mm A') : 'N/A'}</td>
												<td style={{
													padding: '12px 16px',
													borderBottom: '1px solid #eee',
													textTransform: "capitalize"
												}}>
													{CONNECTION_STATUS_UI[Number(x?.status) as keyof typeof CONNECTION_STATUS_UI]?.toLowerCase()}
												</td>
											</tr>
										})}
									</tbody>
								</table>

							</Box>
						</Box>)}
					{/* Broken/Declined Connection End */}
				</Grid>
			</Box>
			<Modal
				onCancel={() => {
					setShowModal(false);
				}}
				centered
				open={showModal}
				footer={false}
				width={600}
			>
				<Text as="h2" mb="2rem" fontWeight="semibold">
					{showConnections?.text}
				</Text>
				<Box p="8px" height="350px" overflow="auto">
					{showConnections?.connections?.map((conn: any) => (
						<Box key={conn?._id}>
							<Box display="flex" mb="1rem">
								<Image
									src={profilePlaceholder(conn.coachee)}
									alt="profile image"
									height="32px"
									width="32px"
									objectfit="contain"
									borderRadius="50%"
									overflow="hidden"
								/>
								<Box ml="4px">
									<Text
										as="h3"
										fontWeight="semibold"
									>{`${conn?.coachee?.firstName} ${conn?.coachee?.lastName}`}</Text>
									<Box display="flex" flexWrap="wrap">
										<Box width="50%" mb="1rem">
											<Text as="h3">Completed sessions</Text>
											<Text
												as="h3"
												fontWeight="semibold"
											>{conn?.organizationVerticalCode
												? `${conn?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.completed || 0}/${conn?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.total || 0}`
												: conn?.meetingSessionsMeta?.find((x: any) => x?.type === 2)?.completed || 0}</Text>
										</Box>
										<Box width="50%" mb="1rem">
											<Text as="h3">Code</Text>
											<Text as="h3" fontWeight="semibold">{`${conn?.coachee?.organizationVerticalCodes[0]?.code ||
												'N/A'
												}`}</Text>
										</Box>
										<Box width="50%" mb="1rem">
											<Text as="h3">Feedback</Text>
											<Text as="h3" fontWeight="semibold">
												{conn?.meta?.rating?.toFixed(2) || '0'}
											</Text>
										</Box>
										<Box width="50%" mb="1rem">
											<Text as="h3">Organisation</Text>
											<Text as="h3" fontWeight="semibold">{`${conn?.coachee?.organizationVerticalCodes?.[0]
												?.organizationVertical?.organization?.name ||
												conn?.coachee?.anonymousOrganization ||
												'N/A'
												}`}</Text>
										</Box>
									</Box>
									<Box height="1px " bg="grey.200" mb="1.6rem" />
								</Box>
							</Box>
						</Box>
					))}
				</Box>
			</Modal>
		</>
	);
};

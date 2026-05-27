import { Box, Button, Flex, Grid, Input, Select, Text } from 'atoms';
import { ViewField } from 'molecules/ViewField';
import { FC, useEffect, useState } from 'react';
// import { Input } from 'antd';
import { MentoringCoachingOptions, MentoringOptions, SupervisionOptions } from 'settings/constants';
import useUsers from './context/users';
interface UserFormProps {
	defaultValue: any;
	listType?: string;
}

export const MatchingPreference: FC<UserFormProps> = ({
	defaultValue = null,
	listType,
}: UserFormProps) => {
	const {
		actions: { updateOne, getAdminUserById },
	} = useUsers();

	const [mode, setMode]: any = useState('view');
	const [capacity, setCapacity]: any = useState(0);
	const [matchingInterested, setMatchingInterested]: any = useState(false);
	const [matchingEligibility, setMatchingEligibility]: any = useState('no');
	const [mentoring, setMentoring]: any = useState(0);
	const [supervision, setSupervision]: any = useState(null);
	const [mentorshipInterested, setMentorshipInterested]: any = useState(0);

	useEffect(() => {
		if (defaultValue) {
			setCapacity(defaultValue?.preference?.coach?.capacity);
			setMatchingInterested(
				defaultValue?.preference?.coach?.matchingInterested ? 'yes' : 'no'
			);
			setMatchingEligibility(
				defaultValue?.preference?.coach?.matchingEligiblity !== null &&
				defaultValue?.preference?.coach?.matchingEligiblity !== undefined
					? defaultValue?.preference?.coach?.matchingEligiblity
						? 'yes'
						: 'no'
					: 'no'
			);
			setMentoring(defaultValue?.preference?.coach?.mentoring?.toString());
			setSupervision(defaultValue?.preference?.coach?.supervision?.toString());
			setMentorshipInterested(
				defaultValue?.preference?.coach?.mentorshipInterested ? '1' : '0'
			);
		}
	}, []);

	const handleSave = () => {
		const payload = {
			isAdmin: true,
			preference: {
				coach: {
					capacity: +capacity,
					matchingInterested: matchingInterested == 'yes',
					matchingEligiblity: matchingEligibility == 'yes',
					mentoring: +mentoring,
					supervision: +supervision,
					mentorshipInterested: parseInt(mentorshipInterested) === 1,
				},
			},
		};
		updateOne(defaultValue?._id, payload, () => {
			getAdminUserById(listType, defaultValue?._id);
		});
		setMode('view');
	};

	return (
		<Box>
			<Box display={{ md: 'flex', xs: 'block' }} justifyContent="space-between">
				<Text fontFamily="Archivo-Bold" fontSize="h3" mb="1rem" fontWeight="400">
					Matching Preferences
				</Text>
				{listType !== 'coachees' && mode === 'view' && (
					<Button
						variant="secondary"
						className="md"
						onClick={() => {
							setMode('edit');
							setCapacity(defaultValue?.preference?.coach?.capacity || 0);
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
								setCapacity(defaultValue?.preference?.coach?.capacity);
								setMatchingInterested(
									defaultValue?.preference?.coach?.matchingInterested
										? 'yes'
										: 'no'
								);
								setMatchingEligibility(
									defaultValue?.preference?.coach?.matchingEligiblity !== null &&
									defaultValue?.preference?.coach?.matchingEligiblity !== undefined
										? defaultValue?.preference?.coach?.matchingEligiblity
											? 'yes'
											: 'no'
										: 'no'
								);
								setMentoring(
									defaultValue?.preference?.coach?.mentoring?.toString()
								);
								setSupervision(
									defaultValue?.preference?.coach?.supervision?.toString()
								);
								setMentorshipInterested(
									defaultValue?.preference?.coach?.mentorshipInterested
										? '1'
										: '0'
								);
							}}
						>
							{' '}
							Cancel{' '}
						</Button>
						<Button variant="primary" className="md" ml="8px" onClick={handleSave}>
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
				{mode === 'view' ? (
					<>
						<ViewField
							label="Availability"
							value={
								defaultValue?.preference?.coach?.matchingInterested ? 'Yes' : 'No'
							}
						/>
						<ViewField
							label="Max capacity"
							value={defaultValue?.preference?.coach?.capacity || '0'}
						/>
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

						<ViewField
							label="Supervision"
							value={
								defaultValue?.preference?.coach?.supervision !== null &&
								defaultValue?.preference?.coach?.supervision !== undefined &&
								defaultValue?.preference?.coach?.supervision !== ''
									? `${
											SupervisionOptions?.find(
												(mI: any) =>
													mI.value ===
													parseInt(
														defaultValue?.preference?.coach?.supervision
													)
											)?.label
									  }`
									: 'N/A'
							}
							textType="normal"
						/>

						<Box height="1px " bg="grey.200" mb="1.6rem" />
						<ViewField
							label="Mentoring"
							value={
								defaultValue?.preference?.coach?.mentoring !== null &&
								defaultValue?.preference?.coach?.mentoring !== undefined &&
								defaultValue?.preference?.coach?.mentoring !== ''
									? `${
											MentoringOptions?.find(
												(mI: any) =>
													mI.value ==
													defaultValue?.preference?.coach?.mentoring
											)?.label
									  }`
									: 'N/A'
							}
							textType="normal"
						/>

						<ViewField
							label="Mentor Coaching"
							value={
								defaultValue?.preference?.coach?.mentorshipInterested === null
									? 'NA'
									: `${
											MentoringCoachingOptions?.find((mI: any) =>
												mI.value ==
												defaultValue?.preference?.coach
													?.mentorshipInterested
													? 1
													: 0
											)?.label
									  }`
							}
							textType="normal"
						/>
					</>
				) : (
					<>
						<Text mt="1rem">Availability</Text>
						<Select
							labelHide={true}
							label="Availability"
							placeholder="Select an option"
							options={[
								{ label: 'Yes', value: 'yes' },
								{ label: 'No', value: 'no' },
							]}
							showSearch={true}
							value={matchingInterested}
							onChange={(value) => {
								setMatchingInterested(value);
							}}
						/>
						<Text>Max capacity</Text>
						<Input
							value={capacity}
							onInput={(e: any) => {
								setCapacity(e?.target?.value);
							}}
						/>
						<Text mt="1rem">Matching Eligibility</Text>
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
						<Text mt="2rem">Supervision</Text>
						<Select
							labelHide={true}
							label="Supervision"
							placeholder="Select an option"
							options={SupervisionOptions}
							showSearch={true}
							value={supervision}
							onChange={(value) => {
								setSupervision(value);
							}}
						/>
						<Text mt="1rem">Mentoring</Text>
						<Select
							labelHide={true}
							label="Mentoring"
							placeholder="Select an option"
							options={MentoringOptions}
							showSearch={true}
							value={mentoring}
							onChange={(value) => {
								setMentoring(value);
							}}
						/>
						<Text mt="1rem">Mentor coaching</Text>
						<Select
							labelHide={true}
							label="Mentor coaching"
							placeholder="Select an option"
							options={MentoringCoachingOptions}
							value={mentorshipInterested}
							onChange={(value) => {
								setMentorshipInterested(value);
							}}
						/>
					</>
				)}
			</Grid>
		</Box>
	);
};

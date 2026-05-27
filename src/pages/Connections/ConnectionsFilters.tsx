import React, { useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex, Text } from 'atoms';
import { FormSelect } from 'molecules/FormSelect';
import { Sessions } from 'settings/constants';
import { SearchBar } from 'molecules/SearchBar/SearchBar';
import { PageFooter } from 'molecules/PageFooter';
import { CONNECTION_STATUS_UI } from 'typings/enums/users';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	usersList?: any;
	isCoachingPage?: boolean;
}

export const ConnectionsFilters: React.FC<FilterProps> = ({
	onClose,
	onFilter,
	initialValues,
	usersList = [],
	isCoachingPage,
}: FilterProps) => {
	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);

	// Create unique status options from CONNECTION_STATUS_UI, removing duplicates
	const uniqueStatuses = [...new Set(Object.values(CONNECTION_STATUS_UI))];
	
	// Create options list with unique statuses
	let optionsList: Array<{label: string, value: string}> = uniqueStatuses.map((status) => ({
		label: status,
		value: status
	}));

	// Sort alphabetically for consistent order
	optionsList = optionsList.sort((a, b) => a.label.localeCompare(b.label));

	// Add "All" option at the beginning
	optionsList = [{ label: 'All', value: 'all' }, ...optionsList];

	// Helper function to map UI status to backend status numbers
	const getStatusNumbers = (uiStatus: string): number[] => {
		const statusMap: { [key: string]: number[] } = {};
		
		// Build reverse mapping from CONNECTION_STATUS_UI
		Object.entries(CONNECTION_STATUS_UI).forEach(([key, value]) => {
			const statusNumber = parseInt(key);
			if (!statusMap[value]) {
				statusMap[value] = [];
			}
			statusMap[value].push(statusNumber);
		});
		
		return statusMap[uiStatus] || [];
	};

	// Helper function to convert comma-separated numbers back to UI status
	const getUIStatusFromNumbers = (numbersString: string): string => {
		if (!numbersString || numbersString === 'all') return numbersString;
		
		const numbers = numbersString.split(',').map(n => parseInt(n.trim())).sort((a, b) => a - b);
		
		// Build the status mapping again for comparison
		const statusMap: { [key: string]: number[] } = {};
		Object.entries(CONNECTION_STATUS_UI).forEach(([key, value]) => {
			const statusNumber = parseInt(key);
			if (!statusMap[value]) {
				statusMap[value] = [];
			}
			statusMap[value].push(statusNumber);
		});
		
		for (const [uiStatus, statusNumbers] of Object.entries(statusMap)) {
			const sortedStatusNumbers = [...statusNumbers].sort((a, b) => a - b);
			
			if (JSON.stringify(numbers) === JSON.stringify(sortedStatusNumbers)) {
				return uiStatus;
			}
		}
		
		return numbersString; 
	};


	return (
		<Box width="300px" paddingX="20px">
			<Formik
				initialValues={initialValues}
				onSubmit={(values) => {
					//onFilter(values);
				}}
				enableReinitialize
			>
				{() => (
					<Form>
						<PageFooter>
							{visible && (
								<>
									<SearchBar
										placeholder="Filter users"
										onSearch={(e) => {
											console.log(e);
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>

									<Flex
										marginLeft={'auto'}
										style={{ gap: '1.6rem' }}
										mt={{ xs: '1rem', md: 'unset' }}
									>
										<Box width={{ xs: '100%', md: '200px' }}>
											<FormSelect
												name="statuses"
												label="Select status"
												placeholder="Select status"
												placement="topRight"
												labelHide={true}
												allowClear={true}
												showSearch={true}
												value={getUIStatusFromNumbers(initialValues?.statuses)}
												options={optionsList?.filter((x: any) => x)}
												mb="0"
												onChangeCustom={(val) => {
													if (val && val !== 'all' && onFilter) {
														const statusNumbers = getStatusNumbers(val);
														onFilter({ statuses: statusNumbers.join(',') });
													} else if (onFilter) {
														onFilter({ statuses: undefined });
													}
												}}
											/>
										</Box>

										<Box width="200px">
											<FormSelect
												showSearch
												name="coachee"
												label="Select a coachee"
												placeholder="Select a coachee"
												placement="topRight"
												labelHide={true}
												allowClear={true}
												options={usersList
													?.filter(
														(y: any) =>
															y?.roles?.[0]?.name?.toLowerCase() ===
															'coachee' &&
															y?.organizationVerticalCodes?.length > 0
													)
													?.map((x: any) => ({
														label: `${x?.firstName || 'N/A'} ${x?.lastName || 'N/A'
															}`,
														value: x?._id,
													}))}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) onFilter({ coachee: val });
													else if (onFilter)
														onFilter({ coachee: undefined });
												}}
											/>
										</Box>
										<Box width="200px">
											<FormSelect
											showSearch
											name="sessions"
											label="Number of sessions"
											placeholder="Number of sessions"
											placement="topRight"
											labelHide={true}
											allowClear={true}
											sortRequired={false}
											options={Sessions.map((o: any) => {
												const [value, label] = Object.entries(o)[0] as [string, any];
												return { label: String(label).trim(), value: Number(value) };
											})}
											mb="0"
											onChangeCustom={(val) => {
												if (val && onFilter) onFilter({ sessions: val });
												else if (onFilter)
													onFilter({ sessions: undefined });
											}}
											/>
										</Box>
										<Box width="200px">
											<FormSelect
												showSearch
												name="coach"
												label="Select a coach"
												placeholder="Select a coach"
												placement="topRight"
												labelHide={true}
												allowClear={true}
												options={usersList
													?.filter(
														(y: any) =>
															y?.roles?.[0]?.name?.toLowerCase() ===
															'coach' && y?.school
													)
													.map((x: any) => ({
														label: `${x?.firstName || 'N/A'} ${x?.lastName || 'N/A'
															}`,
														value: x?._id,
													}))}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) onFilter({ coach: val });
													else if (onFilter)
														onFilter({ coach: undefined });
												}}
											/>
										</Box>
									</Flex>
								</>
							)}
							<Text
								mt={{ xs: '1rem', md: 'unset' }}
								display={{ xd: 'block', md: 'none' }}
								cursor="pointer"
								onClick={() => {
									setVisible(!visible);
								}}
							>
								{visible ? 'Hide' : 'Show'} Filter
							</Text>
						</PageFooter>
					</Form>
				)}
			</Formik>
		</Box>
	);
};

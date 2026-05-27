import React, { useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex, Text } from 'atoms';
import { FormSelect } from 'molecules/FormSelect';
import { SearchBar } from 'molecules/SearchBar/SearchBar';
import { PageFooter } from 'molecules/PageFooter';

interface FilterProps {
	initialValues?: any;
	sessionTypes?: any[];
	onFilter?: (values: any) => void;
	onClose?: () => void;
	usersList?: any;
	isCoachingPage?: boolean;
}

export const SessionsFilters: React.FC<FilterProps> = ({
	onClose,
	onFilter,
	initialValues,
	usersList = [],
	sessionTypes = [],
	isCoachingPage,
}: FilterProps) => {
	initialValues.coaches = initialValues.coaches !== '' ? initialValues.coaches : undefined;
	initialValues.coachees = initialValues.coachees !== '' ? initialValues.coachees : undefined;
	initialValues.meetingSessionTypes =
		initialValues.meetingSessionTypes !== '' ? initialValues.meetingSessionTypes : undefined;
	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);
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
										onSearch={(e: any) => {
											console.log(e);
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>

									<Flex
										marginLeft={'auto'}
										style={{ gap: '1.6rem' }}
										mt={{ xs: '1rem', md: '0px' }}
									>
										<Box width={{ xs: '100%', md: '200px' }}>
											{sessionTypes.length > 0 && (
												<FormSelect
													name="meetingSessionTypes"
													label="Session Type"
													placeholder="Session Type"
													placement="topRight"
													labelHide={true}
													allowClear={true}
													options={sessionTypes}
													mb="0"
													onChangeCustom={(val) => {
														if (val && onFilter)
															onFilter({ meetingSessionTypes: val });
														else if (onFilter)
															onFilter({ meetingSessionTypes: '' });
													}}
												/>
											)}
										</Box>

										<Box width={{ xs: '100%', md: '200px' }}>
											{usersList.length > 0 && (
												<FormSelect
													showSearch
													name="coachees"
													label="Select a coachee"
													placeholder="Select a coachee"
													placement="topRight"
													labelHide={true}
													allowClear={true}
													options={usersList
														.filter(
															(y: any) =>
																y?.roles?.[0]?.name == 'Coachee' &&
																y?.organizationVerticalCodes
																	?.length > 0
														)
														?.map((x: any) => ({
															label: `${x?.firstName || 'N/A'} ${
																x?.lastName || 'N/A'
															}`,
															value: x?._id,
														}))}
													mb="0"
													onChangeCustom={(val) => {
														if (val && onFilter)
															onFilter({ coachees: val });
														else if (onFilter)
															onFilter({ coachees: '' });
													}}
												/>
											)}
										</Box>

										<Box width={{ xs: '100%', md: '200px' }}>
											{usersList.length > 0 && (
												<FormSelect
													showSearch
													name="coaches"
													label="Select a coach"
													placeholder="Select a coach"
													placement="topRight"
													labelHide={true}
													allowClear={true}
													options={usersList
														?.filter(
															(y: any) =>
																y?.roles?.[0]?.name == 'Coach' &&
																y?.school
														)
														.map((x: any) => ({
															label: `${x?.firstName || 'N/A'} ${
																x?.lastName || 'N/A'
															}`,
															value: x?._id,
														}))}
													mb="0"
													onChangeCustom={(val) => {
														if (val && onFilter)
															onFilter({ coaches: val });
														else if (onFilter)
															onFilter({ coaches: '' });
													}}
												/>
											)}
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

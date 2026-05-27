import React, { useState } from 'react';
import { Form, Formik } from 'formik';
import { uniqBy } from 'lodash';

import { Box, Flex, Text } from 'atoms';
import { SearchBar, FormSelect, PageFooter } from 'molecules';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	usersList?: any;
	reportDropdownOptions?: any;
}

export const CoachingFilters: React.FC<FilterProps> = ({
	onClose,
	onFilter,
	initialValues,
	usersList,
	reportDropdownOptions,
}: FilterProps) => {
	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);

	return (
		<Box paddingX="20px">
			<Formik
				initialValues={{
					...initialValues,
					sessionType: initialValues?.sessionType || undefined,
				}}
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
										placeholder="Filter names"
										onSearch={(e) => {
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>

									<Flex
										marginLeft={'auto'}
										style={{ gap: '1.6rem' }}
										mt={{ xs: '1rem', md: '0px' }}
									>
										<Box width={{ xs: '100%', md: '200px' }}>
											<FormSelect
												name="users"
												placeholder="Select a client"
												labelHide={true}
												allowClear={true}
												showSearch={true}
												options={
													uniqBy(
														usersList
															?.filter(
																(y: any) => y?.coachee?.firstName
															)
															?.map((x: any, key: any) => ({
																label: `${
																	x?.coachee?.firstName || ''
																} ${x?.coachee?.lastName || ''}`,
																value: x?.coachee?._id,
															})),
														(val: any) => val?.value
													) || []
												}
												// options={
												// 	usersList?.map((x: any, key: any) => ({
												// 		label: `${x?.firstName || ''} ${
												// 			x?.lastName || ''
												// 		}`,
												// 		value: x?._id,
												// 	})) || []
												// }
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) onFilter({ users: val });
													else if (onFilter) onFilter({ users: '' });
												}}
											/>
										</Box>

										<Box width={{ xs: '100%', md: '200px' }}>
											<FormSelect
												name="sessionType"
												placeholder="Select a session type"
												labelHide={true}
												allowClear={true}
												showSearch={true}
												options={
													reportDropdownOptions?.reportSessionType
														?.filter((y: any) => !y?.isSupervisionType)
														?.map((x: any, key: any) => ({
															label: x?.sessionType,
															value: x?._id,
														})) || []
												}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter)
														onFilter({ sessionType: val });
													else if (onFilter)
														onFilter({ sessionType: '' });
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

import React, { useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex, Text } from 'atoms';
import { FormSelect, PageFooter, SearchBar } from 'molecules';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	schoolsList?: any;
}

export const CohortsFilters: React.FC<FilterProps> = ({
	onFilter,
	initialValues,
	schoolsList,
}: FilterProps) => {
	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);
	return (
		<Box paddingX="20px">
			<Formik initialValues={initialValues} onSubmit={() => {}} enableReinitialize>
				{() => (
					<Form>
						<PageFooter>
							{visible && (
								<>
									<SearchBar
										placeholder="Filter Cohorts"
										onSearch={(e) => {
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>

									<Flex
										marginLeft={'auto'}
										style={{ gap: '1.6rem' }}
										mt={{ xs: '1rem', md: 'unset' }}
										mr={{ xs: 'unset', md: '5rem' }}
									>
										<Box
											minWidth={{ xs: '100%', md: '200px' }}
											width={{ xs: '100%', md: '200px' }}
										>
											<FormSelect
												name="schools"
												label="Select a Training Provider"
												placeholder="Select a Training Provider"
												placement="topRight"
												labelHide={true}
												allowClear={true}
												showSearch={true}
												options={
													schoolsList?.schools?.map(
														(x: any, key: any) => ({
															label: x?.name,
															value: x?._id,
														})
													) || []
												}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) onFilter({ schools: val });
													else if (onFilter)
														onFilter({ schools: undefined });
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

import React, { useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex, Text } from 'atoms';
import { SearchBar, FormSelect, PageFooter } from 'molecules';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	usersList?: any;
	reportDropdownOptions?: any;
}

export const SupervisionFilters: React.FC<FilterProps> = ({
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
										{/* <Box width={{ xs: '100%', md: 'unset' }}>
											<FormSelect
												name="client"
												placeholder="Select a supervisor/mentor coach"
												labelHide={true}
												allowClear={true}
												showSearch={true}
												options={
													usersList?.map((x: any, key: any) => ({
														label: `${x?.firstName} ${x?.lastName}`,
														value: x?._id,
													})) || []
												}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) onFilter({ client: val });
													else if (onFilter)
														onFilter({ client: undefined });
												}}
											/>
										</Box> */}

										<Box width={{ xs: '100%', md: '200px' }}>
											<FormSelect
												name="sessionType"
												placeholder="Select a session type"
												labelHide={true}
												allowClear={true}
												showSearch={true}
												options={
													reportDropdownOptions?.reportSessionType
														?.filter((y: any) => y?.isSupervisionType)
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
														onFilter({ sessionType: undefined });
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

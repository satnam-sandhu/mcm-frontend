import React, { useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex, Text } from 'atoms';
import { FormSelect, SearchBar, PageFooter } from 'molecules';

import { EnumKeyFromValue, EnumToArrayNames, TASK_TYPES, TASK_STATUS } from 'typings/enums/users';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
}

export const TasksFilters: React.FC<FilterProps> = ({ onFilter, initialValues }: FilterProps) => {
	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);

	let options = EnumToArrayNames(TASK_TYPES);

	let statuses = EnumToArrayNames(TASK_STATUS);

	statuses = statuses?.filter((x: any) => x?.value !== 5); // Removed sign completed status, If select completed status now will apply 3,5

	return (
		<Box width="300px" paddingX="20px">
			<Formik
				initialValues={{
					...initialValues,
					statuses:
						initialValues?.statuses !== undefined &&
						initialValues?.statuses !== '' &&
						typeof initialValues?.statuses === 'string'
							? initialValues?.statuses?.split(',')
							: undefined,
					types:
						initialValues?.types !== undefined &&
						initialValues?.types !== '' &&
						typeof initialValues?.types === 'string'
							? initialValues?.types?.split(',')
							: initialValues?.types || undefined,
				}}
				onSubmit={() => {}}
				enableReinitialize
			>
				{() => (
					<Form>
						<PageFooter>
							{visible && (
								<>
									<SearchBar
										placeholder="Filter tasks"
										onSearch={(e) => {
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>

									<Flex
										marginLeft={'auto'}
										style={{ gap: '10px' }}
										mt={{ xs: '1rem', md: 'unset' }}
									>
										<Box width={{ xs: '100%', md: '200px' }}>
											<FormSelect
												mode="multiple"
												name="statuses"
												label="Select status"
												placeholder="Select status"
												labelHide={true}
												placement="topRight"
												allowClear={true}
												options={statuses}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter)
														onFilter({ statuses: val });
													else if (onFilter)
														onFilter({ statuses: undefined });
												}}
											/>
										</Box>
										<Box width={{ xs: '100%', md: '200px' }}>
											<FormSelect
												mode="multiple"
												name="types"
												label="Select a type"
												placeholder="Select a type"
												labelHide={true}
												allowClear={true}
												placement="topRight"
												options={options}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) onFilter({ types: val });
													else if (onFilter)
														onFilter({ types: undefined });
												}}
											/>
										</Box>
									</Flex>
								</>
							)}{' '}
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

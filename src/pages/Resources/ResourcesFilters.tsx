import React, { useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex, Text } from 'atoms';
import { FormSelect, SearchBar, PageFooter } from 'molecules';
import { EnumKeyFromValue, EnumToArrayNames, RESOURCE_TYPES } from 'typings/enums/users';

interface FilterProps {
	userType?: string;
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
}

export const ResourcesFilters: React.FC<FilterProps> = ({
	onFilter,
	initialValues,
}: FilterProps) => {
	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);

	let options = EnumToArrayNames(RESOURCE_TYPES);

	if (options?.length > 0) {
		options = options?.map((x: any) =>
			x?.value === RESOURCE_TYPES.CONTRACT ? (x = { ...x, label: 'Agreement' }) : x
		);
	}
	return (
		<Box width="300px" paddingX="20px">
			<Formik
				initialValues={{
					...initialValues,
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
										placeholder="Filter resources"
										onSearch={(e) => {
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>

									<Flex
										marginLeft={'auto'}
										style={{ gap: '1.6rem' }}
										//style={{ gap: '10px' }}
										mt={{ xs: '1rem', md: 'unset' }}
									>
										<FormSelect
											name="types"
											label="Select a type"
											placeholder="Select a type"
											labelHide={true}
											options={options}
											style={{ width: '200px' }}
											mb="0"
											placement="topRight"
											allowClear
											onClear={() => {
												if (onFilter) onFilter({ types: undefined });
											}}
											onChangeCustom={(val) => {
												if (val && onFilter) onFilter({ types: val });
												else if (onFilter) onFilter({ types: undefined });
											}}
										/>

										{/* {userType === 'coach' && (
									<FormSelect
										name="type"
										label="Select an author"
										placeholder="Select an author"
										labelHide={true}
										options={[{ label: 'Client', value: '1' }]}
										style={{ width: '200px' }}
										mb="0"
									/>
								)} */}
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

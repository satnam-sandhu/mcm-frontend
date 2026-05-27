import React from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex } from 'atoms';
import { FormSelect, PageFooter, SearchBar } from 'molecules';

interface FilterProps {
	initialValues?: any;
	tagTypes: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
}

export const CouponsFilters: React.FC<FilterProps> = ({
	tagTypes,
	onFilter,
	initialValues,
}: FilterProps) => {
	return (
		<Box width="300px" paddingX="20px">
			<Formik initialValues={initialValues} onSubmit={() => {}} enableReinitialize>
				{() => (
					<Form>
						<PageFooter>
							<SearchBar
								placeholder="Filter tags"
								onSearch={(e) => {
									if (onFilter) onFilter({ q: e });
								}}
							></SearchBar>

							<Flex marginLeft={'auto'} style={{ gap: '1.6rem' }}>
								<FormSelect
									name="type"
									label="Select a type"
									placeholder="Select a type"
									labelHide={true}
									style={{ width: '200px' }}
									mb="0"
									allowClear={true}
									showSearch={true}
									options={
										tagTypes?.map((x: any, key: any) => ({
											label: x?.name,
											value: x?._id,
										})) || []
									}
									onChangeCustom={(val) => {
										if (val && onFilter) onFilter({ type: val });
										else if (onFilter) onFilter({ type: '' });
									}}
								/>
							</Flex>
						</PageFooter>
					</Form>
				)}
			</Formik>
		</Box>
	);
};

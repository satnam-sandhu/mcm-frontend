import React from 'react';
import { Form, Formik } from 'formik';

import { Box, Flex } from 'atoms';
import { FormSelect, SearchBar, PageFooter } from 'molecules';
import { EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	usersList?: any;
	isCoachingPage?: boolean;
}

export const CoachingConnectionsFilters: React.FC<FilterProps> = ({
	onFilter,
	initialValues,
}: FilterProps) => {
	let showOptions = [1, 2, 7, 10];
	let optionsList = EnumToArrayNames(CONNECTION_STATUS);

	optionsList = optionsList?.filter((x: any) => showOptions.includes(x?.value));

	optionsList = [{ label: 'All', value: 'all' }, ...optionsList];

	return (
		<Box width="300px" paddingX="20px">
			<Formik
				initialValues={{
					...initialValues,
					statuses:
						initialValues?.statuses !== undefined &&
						initialValues?.statuses !== '' &&
						typeof initialValues?.statuses === 'number'
							? initialValues?.statuses === 'all' ||
							  initialValues?.statuses?.includes('all')
								? 'all'
								: initialValues?.statuses?.toString()
							: initialValues?.statuses?.toString() || '1',
				}}
				onSubmit={(values) => {
					//onFilter(values);
				}}
				enableReinitialize
			>
				{({ initialValues }) => (
					<Form>
						<PageFooter>
							<Flex>
								<Box width={{ xs: '100%', md: '200px' }}>
									<FormSelect
										//mode="multiple"
										//defaultValue={initialValues?.statuses}
										name="statuses"
										label="Select status"
										placeholder="Select status"
										labelHide={true}
										options={optionsList?.filter((x: any) => x)}
										mb="0"
										onChangeCustom={(val) => {
											if (val && onFilter) onFilter({ statuses: val });
											else if (onFilter) onFilter({ statuses: undefined });
										}}
									/>
								</Box>
							</Flex>
							<Box
								marginLeft={'auto'}
								style={{ gap: '1.6rem' }}
								mt={{ xs: '1rem', md: 'unset' }}
							>
								<SearchBar
									placeholder="Search"
									onSearch={(e) => {
										if (onFilter) onFilter({ q: e });
									}}
								></SearchBar>
							</Box>
						</PageFooter>
					</Form>
				)}
			</Formik>
		</Box>
	);
};

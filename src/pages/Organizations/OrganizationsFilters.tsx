import React from 'react';
import { Form, Formik } from 'formik';

import { Box } from 'atoms';
import { PageFooter, SearchBar } from 'molecules';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
}

export const OrganizationsFilters: React.FC<FilterProps> = ({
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
								placeholder="Filter organisations"
								onSearch={(e) => {
									if (onFilter) onFilter({ q: e });
								}}
							></SearchBar>
						</PageFooter>
					</Form>
				)}
			</Formik>
		</Box>
	);
};

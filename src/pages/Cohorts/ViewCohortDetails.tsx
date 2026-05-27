import { FC, useState, useEffect } from 'react';

import { Grid } from 'atoms';
import { ViewField } from 'molecules';

interface ViewCohortDetailsProps {
	defaultValue: any;
}

export const ViewCohortDetails: FC<ViewCohortDetailsProps> = ({
	defaultValue = null,
}: ViewCohortDetailsProps) => {
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		isMatchingAlgorithim: '0',
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	return (
		<>
			<Grid
				gridTemplateColumns="50%"
				gridTemplateRows="auto"
				gridRowGap="10px"
				gridColumnGap="10px"
				p="14px"
			>
				<ViewField label="Cohort Name" value={defaultValue?.name || '-'} />
				<ViewField
					label="Training Provider Name"
					value={defaultValue?.school?.name || '-'}
				/>
			</Grid>
		</>
	);
};

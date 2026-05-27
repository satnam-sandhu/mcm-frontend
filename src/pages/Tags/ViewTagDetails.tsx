import { FC, useState, useEffect } from 'react';

import { Box, Grid } from 'atoms';
import { ViewField } from 'molecules';

interface ViewTagDetailsProps {
	defaultValue: any;
}

export const ViewTagDetails: FC<ViewTagDetailsProps> = ({
	defaultValue = null,
}: ViewTagDetailsProps) => {
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		type: '',
		description: '',
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	return (
		<>
			<Grid gridTemplateRows="auto" gridRowGap="10px" gridColumnGap="10px" p="24px">
				<ViewField label="Tag Name" value={defaultValue?.name || 'N/A'} />
				<ViewField label="Type" value={defaultValue?.tagType?.name || 'N/A'} />
				<Box height="1px" bg="grey.200" mb="1.2rem"></Box>
				<ViewField label="Description" value={defaultValue?.description || 'N/A'} />
			</Grid>
		</>
	);
};

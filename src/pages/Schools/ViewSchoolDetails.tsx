import { FC } from 'react';

import { Grid } from 'atoms';
import { ViewField } from 'molecules';

interface SchoolFormProps {
	defaultValue: any;
}

export const ViewSchoolDetails: FC<SchoolFormProps> = ({
	defaultValue = null,
}: SchoolFormProps) => {
	return (
		<>
			<Grid gridTemplateRows="auto" gridRowGap="10px" gridColumnGap="10px" p="14px">
				<ViewField label="Training Provider Name" value={defaultValue?.name || '-'} />

				<ViewField
					label="Is the Training Provider eligible for matching algorithm?"
					value={defaultValue?.matchingEligiblity ? 'Yes' : 'No'}
				/>

				<ViewField label="Code" value={defaultValue?.code} />

				<ViewField label="Advanced Coach Code" value={defaultValue?.advancedCode || '-'} />

				<ViewField
					label="Number of allowed free credits"
					value={defaultValue?.meta?.numberOfFreeCredits || '0'}
				/>
			</Grid>
		</>
	);
};

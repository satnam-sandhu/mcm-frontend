import { FC, useEffect, useState } from 'react';

import { Box, Grid } from 'atoms';
import { ViewField } from 'molecules';
import moment from 'moment';
import {
	COUPON_APPLICABLE_TYPES,
	COUPON_STATUS,
	COUPON_TYPES,
	EnumKeyFromValue,
} from 'typings/enums/users';
import { formatDate } from 'helpers/date-helpers';

interface ViewCouponDetailsProps {
	defaultValue: any;
}

export const ViewCouponDetails: FC<ViewCouponDetailsProps> = ({
	defaultValue = null,
}: ViewCouponDetailsProps) => {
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
				<ViewField label="Discount Code" value={defaultValue?.code || 'N/A'} />
				<ViewField
					label="Discount value"
					value={
						defaultValue?.type === COUPON_TYPES.FIXED
							? `£ ${defaultValue?.price}`
							: `% ${defaultValue?.percent}`
					}
				/>
				<ViewField
					label="Allowed number of billing cycles"
					value={defaultValue?.numberOfBillingCycles}
				/>
				<ViewField label="Times used" value={defaultValue?.redeems} />
				<ViewField
					label="Applicable to"
					value={defaultValue?.applicableTypes
						?.map((x: any) =>
							EnumKeyFromValue(COUPON_APPLICABLE_TYPES, x)?.toLowerCase()
						)
						.join(', ')}
				/>
				<ViewField
					label="Type"
					value={EnumKeyFromValue(COUPON_TYPES, defaultValue?.type)?.toLowerCase()}
				/>
				<Box height="1px" bg="grey.200" mb="1.2rem"></Box>
				<ViewField
					label="Status"
					value={EnumKeyFromValue(COUPON_STATUS, defaultValue?.status)?.toLowerCase()}
				/>
				<ViewField
					label="Expiry Date"
					value={
						defaultValue?.expiryDateTime
							? formatDate(defaultValue?.expiryDateTime)
							: 'N/A'
					}
				/>
			</Grid>
		</>
	);
};

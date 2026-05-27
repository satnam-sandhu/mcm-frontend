import { Form, Formik } from 'formik';
import moment from 'moment';
import { FC, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as yup from 'yup';

import { Box, Button, Grid } from 'atoms';
import { disablePastDtCurrent } from 'helpers/date-helpers';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { FormDatePicker, FormInput, FormSelect, PageFooter } from 'molecules';
import { CancelButton } from 'organisms/CancelButton';
import {
	COUPON_APPLICABLE_TYPES,
	COUPON_STATUS,
	COUPON_TYPES,
	EnumToArrayNames,
} from 'typings/enums/users';

const validationSchema = {
	code: yup
		.string()
		.required('Please enter code')
		.min(3, 'Code should accept the minimum character of 3')
		.max(25, 'Code should accept the maximum character of 25'),
	type: yup.string().required('Please select type'),
	price: yup.string().when('type', {
		is: '1',
		then: yup
			.string()
			.required('Please enter price')
			// .min(1, 'Minimum price of 1')
			// .max(100, 'Maximum price of 100')
			.test(
				'len',
				'Price must be min 1 and max 100',
				(val) => parseInt(val) > 1 && parseInt(val) < 100
			),
	}),
	percent: yup.string().when('type', {
		is: '2',
		then: yup
			.string()
			.required('Please enter percent')
			.min(1, 'Minimum percent of 1')
			.max(100, 'Maximum percent of 100'),
	}),
	numberOfBillingCycles: yup
		.string()
		.test(
			'len',
			'Number of billing cycles must be min 1 and max 12',
			(val) => parseInt(val) >= 1 && parseInt(val) <= 12
		),
	applicableTypes: yup.array().min(1).required('Applicable types is a required field'),
	expiryDateTime: yup.string().required('Expiry date is required'),
};

interface CouponFormProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	onClose?: () => void;
	//tagTypes: any;
}

export const CouponForm: FC<CouponFormProps> = ({
	onSubmit,
	defaultValue = null,
}: //tagTypes,
CouponFormProps) => {
	const navigate = useNavigate();

	const [initialValue, setInitialValue]: any = useState({
		code: undefined,
		price: undefined,
		percent: undefined,
		numberOfBillingCycles: undefined,
		expiryDateTime: undefined,
		applicableTypes: [],
		type: undefined,
		status: '1',
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				type: defaultValue?.type?.toString() || '1',
				status: defaultValue?.status?.toString() || '1',
				applicableTypes: defaultValue?.applicableTypes?.map((x: any) => x?.toString()),
			});
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(formValues, actions) => {
				let data = {
					...formValues,
					price: parseInt(formValues?.price),
					percent: parseInt(formValues?.percent),
					type: parseInt(formValues?.type),
					status: parseInt(formValues?.status),
					numberOfBillingCycles: parseInt(formValues?.numberOfBillingCycles),
					applicableTypes: formValues?.applicableTypes?.map((x: any) => parseInt(x)),
					expiryDateTime: moment(formValues.expiryDateTime).endOf('day').format(),
				};
				if (parseInt(formValues?.type) === COUPON_TYPES.FIXED) {
					delete data.percent;
				} else {
					delete data.price;
				}
				onSubmitHandler(data);
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={yup.object().shape(validationSchema)}
		>
			{({ values, errors, setFieldValue, isSubmitting }) => (
				<Form>
					<Grid
						gridTemplateRows="auto auto"
						gridRowGap="10px"
						gridColumnGap="10px"
						p="32px"
						mb="8rem"
						pb={{ xs: '10rem', md: '15rem' }}
					>
						<FormInput
							label="Discount Code"
							name="code"
							placeholder="Input content"
							autoComplete="off"
							disabled={defaultValue?._id}
						/>
						<FormSelect
							name="type"
							defaultValue={'1'}
							label="Discount Type"
							placeholder="Select an option"
							showSearch={true}
							options={EnumToArrayNames(COUPON_TYPES)}
							disabled={defaultValue?._id}
						/>{' '}
						{values?.type === COUPON_TYPES.FIXED.toString() && (
							<FormInput label="Discount value £" name="price" placeholder="Price" />
						)}
						{values?.type === COUPON_TYPES.PERCENTAGE.toString() && (
							<FormInput
								label="Discount value %"
								name="percent"
								placeholder="Percentage"
							/>
						)}
						<FormInput
							label="Allowed number of billing cycles"
							name="numberOfBillingCycles"
							placeholder="Number of cycles"
						/>
						<FormSelect
							mode="multiple"
							name="applicableTypes"
							label="Applicable to"
							placeholder="Select an option"
							showSearch={true}
							options={EnumToArrayNames(COUPON_APPLICABLE_TYPES)}
							//disabled={defaultValue?._id}
						/>
						{defaultValue?.expiryDateTime ? (
							<FormDatePicker
								name="expiryDateTime"
								label="Expiry date"
								isRangePicker={false}
								allowClear={false}
								defaultValue={
									defaultValue?.expiryDateTime
										? moment(defaultValue?.expiryDateTime)
										: undefined
								}
								//defaultValue={defaultValue?.expiryDateTime}
								marginBottom="0"
								disabledDate={disablePastDtCurrent}
								//disabled={defaultValue?._id}
							/>
						) : (
							<FormDatePicker
								name="expiryDateTime"
								label="Expiry date"
								isRangePicker={false}
								allowClear={false}
								// defaultValue={
								// 	defaultValue?.expiryDateTime
								// 		? moment(defaultValue?.expiryDateTime)
								// 		: undefined
								// }
								defaultValue={undefined}
								marginBottom="0"
								disabledDate={disablePastDtCurrent}
							/>
						)}
						<Box mt="2rem">
							<FormSelect
								name="status"
								defaultValue={'1'}
								label="Status"
								placeholder="Select an option"
								showSearch={true}
								options={EnumToArrayNames(COUPON_STATUS)}
							/>
						</Box>
					</Grid>

					<PageFooter isForm={true}>
						<Button px="30px" type="submit" disabled={isSubmitting}>
							{defaultValue?._id ? 'Save Changes' : 'Add Discount code'}
						</Button>

						<CancelButton url={'/admin/coupons'} />
					</PageFooter>
				</Form>
			)}
		</Formik>
	);
};

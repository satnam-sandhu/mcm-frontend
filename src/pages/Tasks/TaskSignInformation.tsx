import { FC, useState, useEffect } from 'react';
import { Form, Formik } from 'formik';
import moment from 'moment';
import * as yup from 'yup';

import { Box, Grid, Button } from 'atoms';
import { FormInput, FormDatePicker, PageFooter } from 'molecules';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';

import { disablePastDtCurrent } from 'helpers/date-helpers';
import { TASK_STATUS } from 'typings/enums/users';

export const validationSchema = () => {
	return yup.object().shape({
		coachee_sign: yup.string().required('Coachee sign is required'),
		coachee_date: yup.string().required('Coachee date is required'),
	});
};

interface TaskSignProps {
	defaultValue: any;
	userType?: any;
	updateMainContent?: any;
	updateQuestions?: any;
	onSubmit?: (values: any) => void | Promise<void>;
}

export const TaskSignInformation: FC<TaskSignProps> = ({
	defaultValue = null,
	onSubmit,
}: TaskSignProps) => {
	const [initialValue, setInitialValue]: any = useState({
		coachee_sign: undefined,
		coachee_date: `${moment().format('YYYY-MM-DDTHH:mm:ss')}`,
	});

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	useEffect(() => {
		if (defaultValue) {
			let inputs = {};
			defaultValue?.template?.inputs?.forEach((item: any) => {
				inputs[item.id] = item.value || undefined;
			});
			setInitialValue({ ...initialValue, ...inputs });
		}
	}, [defaultValue]);

	const submitSignData = (values: any, status: number) => {
		let inputData: any = defaultValue?.template?.inputs || [];

		let checkCoacheeSignExists = defaultValue?.template?.inputs?.find(
			(x: any) => x.id === 'coachee_sign'
		);

		let checkCoacheeDateExists = defaultValue?.template?.inputs?.find(
			(x: any) => x.id === 'coachee_date'
		);

		/* Coachee sign field */
		if (values?.coachee_sign && !checkCoacheeSignExists) {
			let objectd = defaultValue?.resource?.template?.inputs?.find(
				(x: any) => x.id === 'coachee_sign'
			);

			inputData.push({
				...objectd,
				value: values?.coachee_sign,
			});
		} else {
			inputData = defaultValue?.template?.inputs?.map((x: any) =>
				x?.id === 'coachee_sign'
					? {
							...x,
							value: values?.coachee_sign,
					  }
					: x
			);
		}

		/* Coachee date field */
		if (values?.coachee_date && !checkCoacheeDateExists) {
			let objectd = defaultValue?.resource?.template?.inputs?.find(
				(x: any) => x.id === 'coachee_date'
			);

			inputData.push({
				...objectd,
				value: values?.coachee_date,
			});
		} else {
			inputData = defaultValue?.template?.inputs?.map((x: any) =>
				x?.id === 'coachee_date'
					? {
							...x,
							value: values?.coachee_date,
					  }
					: x
			);
		}

		let newdata = {
			template: {
				...defaultValue?.template,
				inputs: inputData,
			},
			status: TASK_STATUS.SIGNED_AND_COMPLETED,
		};

		onSubmitHandler(newdata);
	};

	let coacheeDateField =
		defaultValue?.template?.inputs?.find((x: any) => x?.id === 'coachee_date')?.value ||
		`${moment().format('YYYY-MM-DDTHH:mm:ss')}`;

	return (
		<Box mb="3rem" wordBreak="break-word">
			<Box background="white.0" mt="3.2rem">
				<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
					<Formik
						initialValues={{
							...initialValue,
							isCompleted: false,
						}}
						onSubmit={(values) => {}}
						enableReinitialize
						validationSchema={validationSchema}
					>
						{({ values, setFieldValue, validateForm, setSubmitting }) => (
							<Form>
								<FormInput
									label="Signed by you"
									name={`coachee_sign`}
									fontFamily={'Handlee-Regular!important'}
									className={'sign-input-field'}
								/>
								<Box mb="2rem">
									<FormDatePicker
										name="coachee_date"
										label="Date*"
										isRangePicker={false}
										allowClear={false}
										onChangeCustom={(e: any) => {
											setFieldValue(
												`coachee_date`,
												moment(e).format('YYYY-MM-DD')
											);
										}}
										marginBottom="0"
										disabledDate={disablePastDtCurrent}
										defaultValue={
											coacheeDateField ? moment(coacheeDateField) : undefined
										}
									/>
								</Box>

								{defaultValue?.status !== TASK_STATUS.COMPLETED &&
									defaultValue?.status !== TASK_STATUS.SIGNED_AND_COMPLETED && (
										<PageFooter isForm={true} ml="-80px">
											<Button
												onClick={() => {
													validateForm().then((res: any) => {
														if (_.isEmpty(res)) {
															submitSignData(
																values,
																TASK_STATUS.COMPLETED
															);

															setTimeout(() => {
																setSubmitting(false);
															}, 500);
														} else {
															// setTimeout(() => {
															// 	setErrors(res);
															// 	submitForm();
															// 	message.error('Enter required fields');
															// }, 500);
														}
													});
												}}
											>
												Sign coaching agreement
											</Button>
										</PageFooter>
									)}
							</Form>
						)}
					</Formik>
				</Grid>
			</Box>
		</Box>
	);
};

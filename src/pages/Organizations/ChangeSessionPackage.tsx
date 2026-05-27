import { FC, useState, useEffect } from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import * as yup from 'yup';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Box, Button, Flex, Modal, Text } from 'atoms';
import { FormSelect } from 'molecules';

import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
//import { sessionPackages } from 'settings/constants';

const SessionPackageValidationSchema = yup.object().shape({
	// isAccredited: yup.boolean().required(Supervisor.isAccredited.required),
});

type SessionPackageType = {
	sessionPackageType?: string;
};

export type ChangeSessionPackageProps = {
	show: boolean;
	onSubmit?: (
		values?: SessionPackageType,
		formikHelpers?: FormikHelpers<SessionPackageType>
	) => void | Promise<void>;
	onClose?: () => void;
	sessionPackages: any;
	defaultValue?: any;
};

export const ChangeSessionPackage: FC<ChangeSessionPackageProps> = ({
	onSubmit,
	show,
	onClose,
	sessionPackages,
	defaultValue,
}) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue, setInitialValue] = useState({
		sessionPackage: undefined,
	});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				sessionPackage: defaultValue?.sessionPackage?._id || defaultValue?.sessionPackage,
			});
		}
	}, [defaultValue]);

	return (
		<Modal isOpen={show} onClose={onClose}>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues: any, actions) => {
					onSubmitHandler(formValues);
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}}
				enableReinitialize
				validationSchema={SessionPackageValidationSchema}
			>
				{({ isSubmitting }) => (
					<Form>
						<Box p="10px" minWidth={'500px'}>
							{/* Actual Form */}
							<Box m="20px">
								<Text fontSize="h4" fontFamily={'Archivo-Bold'} marginBottom="3rem">
									Change your Session Package
									<MemoCloseIcon
										fill="black"
										stroke="black"
										style={{
											cursor: 'pointer',
											float: 'right',
										}}
										onClick={onClose}
									/>
								</Text>

								<FormSelect
									name="sessionPackage"
									label="Session package"
									placeholder="Session package"
									options={
										sessionPackages?.map((x: any, key: any) => ({
											label: x?.label,
											value: x?._id,
										})) || []
									}
								/>

								<Flex mt="2rem" mb="3rem">
									<Button type="submit" disabled={isSubmitting}>
										Save Changes
									</Button>
									<Button ml="1rem" variant="secondary" onClick={onClose}>
										Cancel
									</Button>
								</Flex>
							</Box>
						</Box>
					</Form>
				)}
			</Formik>
		</Modal>
	);
};

import { FC, useState } from 'react';
import * as yup from 'yup';
import { Form, Formik, FormikHelpers } from 'formik';

import { Box, Button, Flex, Modal, Text, QuillEditor } from 'atoms';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
//import TextEditor from 'molecules/TextEditor';

const ComposeMessageValidationSchema = yup.object().shape({
	//reasons: yup.array().min(1, 'Minimum one reason is required'),
	description: yup.string().trim().max(1024, 'Maximum 1024 characters allowed'),
	descriptionText: yup.string().required('Content is required'),
});

type SupervisorType = {
	reasons: [];
	description?: any;
};

export type ComposeMessageProps = {
	show: boolean;
	onSubmit?: (
		values?: SupervisorType,
		formikHelpers?: FormikHelpers<SupervisorType>
	) => void | Promise<void>;
	onClose?: () => void;
	usersList?: any;
	addUserType?: string;
	params?: any;
	email?: string;
	name?: string;
};

export const ComposeMessage: FC<ComposeMessageProps> = ({
	onSubmit,
	show,
	onClose,
	email,
	name,
}) => {
	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);
	const [initialValue] = useState({
		reasons: undefined,
		description: undefined,
	});
	const [attachments, setAttachments] = useState<any>(null);
	const [buttonLoader, setButtonLoader] = useState<boolean>(false);
	const [editorHtml, setEditorHtml] = useState('');

	return (
		<Modal
			isOpen={show}
			onClose={onClose}
			minWidthPct={window?.screen?.width < 700 ? 90 : 50}
			maxWidthPct={window?.screen?.width < 700 ? 90 : 50}
		>
			<Formik
				initialValues={initialValue}
				onSubmit={(formValues: any, actions) => {
					setButtonLoader(true);
					onSubmitHandler({ ...formValues, attachments });
					setTimeout(() => {
						actions.setSubmitting(false);
					}, 1000);
				}}
				enableReinitialize
				validationSchema={ComposeMessageValidationSchema}
			>
				{({ values, setFieldValue, isSubmitting, errors, submitCount }) => (
					<Form>
						<Box
							p="10px"
							minWidth={{ xs: '100%', md: '500px' }}
							maxWidth={{ xs: '100%', md: '952px' }}
						>
							{/* Actual Form */}
							<Box m="20px">
								<Flex
									marginBottom="1.5rem"
									fontSize="16px"
									fontFamily={'semibold'}
									style={{ gap: '1.2rem' }}
								>
									<Text>To:</Text>

									<Box
										as="span"
										background="#E5E7EB"
										borderRadius="16px"
										padding="2px 10px"
									>
										{name || email}
									</Box>
								</Flex>

								{/*<TextEditor
									initialContent=""
									onContentChange={(value, text) => {
										setFieldValue('description', value);
									}}
									onAttachmentsChanged={(attachments) => {
										setAttachments(attachments);
									}}
									isExternalAttachment={true}
									allowImageUpload={true}
								/>*/}

								<QuillEditor
									initialContent={initialValue}
									placeholder="Write something..."
									isExternalAttachment={true}
									onContentChange={(value, text) => {
										setFieldValue(
											'descriptionText',
											text.replace(/(\r\n|\n|\r)/gm, '')
										);
										setFieldValue('description', value);
									}}
									onAttachmentsChanged={(attachments) => {
										setAttachments(attachments);
									}}
									// handleReturn={() => {
									// 	sendMessage();
									// }}
								/>

								{submitCount > 0 && errors?.descriptionText && (
									<Text
										color="danger.300"
										font-family="semibold"
										marginTop="1rem"
									>
										{submitCount > 0 && errors?.descriptionText}
									</Text>
								)}

								<Flex mt="2rem" mb="3rem" justifyContent={'end'}>
									<Button variant="secondary" onClick={onClose}>
										Cancel
									</Button>
									<Button
										ml="1rem"
										type="submit"
										disabled={buttonLoader || isSubmitting}
									>
										Send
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

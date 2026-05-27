import { Box, Button, Flex, Text } from 'atoms';
import useVisibleState from 'hooks/useVisibleStates';
import parse from 'html-react-parser';
import { debounce } from 'lodash';
import TextEditor from 'molecules/TextEditor';
import { Linkify } from 'utils/helpers';
import React from 'react';

interface SessionTextBoxNewProps {
	isTextEditor: boolean;
	initialValue: string;
	onSave: (value: any, share?: boolean) => void;
	isNew: boolean;
	label: string;
	editable?: boolean;
	statusText?: boolean;
	defaultStatusText?: string;
	saveAsDraft?: boolean;
	saveText?: string;
	isFocused?: boolean;
	hideDraftBtn?: boolean; // Hide save as draft in my session summary if that is already shared
}

interface CEProps {
	initialValue: string;
	onChange: (value: string) => void;
}

const ContentEditableBox: React.FC<CEProps> = ({ initialValue, onChange }: CEProps) => {
	const editorRef = React.useRef(null);

	React.useEffect(() => {
		if (editorRef && editorRef.current) {
			const elem: any = editorRef.current;
			try {
				elem.innerHTML = initialValue;
			} catch (e) {}
		}
	}, [initialValue]);

	const debouncedInput = React.useMemo(() => debounce(onChange, 200), [onChange]);

	React.useEffect(() => {
		return debouncedInput.cancel();
	}, [debouncedInput]);

	return (
		<Box
			width={'100%'}
			minHeight="200px"
			height="inherit"
			contentEditable
			fontSize="14px"
			fontFamily="regular"
			color="grey.900"
			ref={editorRef}
			onInput={(e: any) => {
				debouncedInput(e.currentTarget.innerHTML);
			}}
			className="content-editable-parent"
			style={{
				outline: 'none',
				fontFamily: 'Inter-Regular',
			}}
		/>
	);
};

export const SessionTextBoxNew: React.FC<SessionTextBoxNewProps> = ({
	isTextEditor,
	initialValue = '',
	onSave,
	label,
	isNew,
	editable,
	statusText = false,
	saveAsDraft,
	defaultStatusText,
	saveText = 'Save',
	isFocused = false,
	hideDraftBtn = false,
}: SessionTextBoxNewProps) => {
	const { show, hide, visible } = useVisibleState();
	const [value, setValue] = React.useState(initialValue);

	React.useEffect(() => {
		setValue(initialValue);
	}, [initialValue]);

	React.useEffect(() => {
		if (isNew) {
			onSave(value);
		}
	}, [value]);

	return (
		<Box
			minHeight="200px"
			borderWidth="1px"
			borderStyle="solid"
			borderColor="#DEE4E5"
			borderRadius="6px"
			padding="20px"
			paddingBottom="30px"
			marginBottom="20px"
		>
			<Flex justifyContent="space-between" alignItems="center" mb="20px">
				<Flex justifyContent="flex-start" alignItems="center">
					<Text fontFamily="medium" fontSize="14px" color="primary.50">
						{label}
					</Text>
					{/* {typeof statusText == 'boolean' && saveAsDraft && ()} */}
					<Text fontFamily="medium" fontSize="14px" color="grey.500" pl="2rem">
						{defaultStatusText
							? defaultStatusText
							: statusText === false
							? 'Status: Not Shared'
							: 'Status: Shared'}
					</Text>
				</Flex>
				{!isNew && !visible && editable && (
					<Text
						onClick={() => show()}
						as="span"
						color="secondary.50"
						fontFamily="regular"
						fontWeight="600"
						cursor="pointer"
					>
						Edit
					</Text>
				)}
			</Flex>
			{!isNew && !visible ? (
				<Box
					minHeight="200px"
					fontFamily="regular"
					color="primary.50"
					fontSize="12px"
					className="content-editable-parent"
				>
					{parse(Linkify(value) || '')}
				</Box>
			) : isTextEditor ? (
				<TextEditor
					isFocused={isFocused}
					initialContent={initialValue}
					heightInPx="150px"
					onContentChange={(value) => setValue(value)}
				/>
			) : (
				<ContentEditableBox
					initialValue={initialValue}
					onChange={(value) => setValue(value)}
				/>
			)}
			{visible && (
				<Flex justifyContent="flex-end" mt="50px" width="100%">
					<Button
						variant="transparent"
						px="20px"
						py="8px"
						border="1px solid"
						borderColor="secondary.50"
						mr="2rem"
						fontFamily="semibold"
						onClick={() => {
							hide();
							setValue(initialValue);
						}}
						fontSize="12px"
					>
						Cancel
					</Button>
					{saveAsDraft && !hideDraftBtn && (
						<Button
							variant="transparent"
							px="20px"
							py="8px"
							border="1px solid"
							borderColor="secondary.50"
							mr="2rem"
							fontFamily="semibold"
							onClick={() => {
								onSave(value);
								hide();
							}}
							fontSize="12px"
						>
							Save as draft
						</Button>
					)}
					<Button
						variant="secondary"
						px="20px"
						py="8px"
						fontFamily="semibold"
						onClick={() => {
							onSave(value, true);
							hide();
						}}
						fontSize="12px"
					>
						{saveText}
					</Button>
				</Flex>
			)}
		</Box>
	);
};

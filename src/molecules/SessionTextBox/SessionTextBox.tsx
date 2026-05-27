import { Dropdown, Menu } from 'antd';
import MemoEditIcon from 'assets/icons/EditIcon';
import MemoMoreIcon from 'assets/icons/MoreIcon';
import { Box, Button, Flex, Text } from 'atoms';
import useVisibleState from 'hooks/useVisibleStates';
import parse from 'html-react-parser';
import { debounce } from 'lodash';
import TextEditor from 'molecules/TextEditor';
import React from 'react';
interface SessionTextBoxProps {
	isTextEditor: boolean;
	initialValue: string;
	onSave: (value: any, share?: boolean) => void;
	isNew: boolean;
	label: string;
	editable?: boolean;
	showShare?: boolean;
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
			style={{ outline: 'none' }}
		/>
	);
};

export const SessionTextBox: React.FC<SessionTextBoxProps> = ({
	isTextEditor,
	initialValue = '',
	onSave,
	label,
	isNew,
	editable,
	showShare,
}: SessionTextBoxProps) => {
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

	const menu = (
		<Menu>
			<Menu.Item>
				<Flex justifyContent="space-between" alignItems="center">
					<MemoEditIcon />{' '}
					<Text
						marginLeft="5px"
						fontFamily="regular"
						fontSize="14px"
						color="primary.50"
						onClick={() => show()}
					>
						Edit
					</Text>
				</Flex>
			</Menu.Item>
			{showShare && (
				<Menu.Item>
					<Flex justifyContent="space-between" alignItems="center">
						<Text
							marginLeft="5px"
							fontFamily="regular"
							fontSize="14px"
							color="primary.50"
							onClick={() => onSave(value, true)}
						>
							Share
						</Text>
					</Flex>
				</Menu.Item>
			)}
		</Menu>
	);

	return (
		<Box
			minHeight="200px"
			borderWidth="1px"
			borderStyle="solid"
			borderColor="#DEE4E5"
			borderRadius="6px"
			padding="20px"
			paddingBottom="50px"
			marginBottom="20px"
		>
			<Flex justifyContent="space-between" alignItems="center" mb="20px">
				<Text fontFamily="medium" fontSize="14px" color="primary.50">
					{label}
				</Text>
				{!isNew && !visible && editable && (
					<Dropdown overlay={menu} placement="bottomRight" trigger={['click']}>
						<MemoMoreIcon style={{ cursor: 'pointer' }} />
					</Dropdown>
				)}
			</Flex>
			{!isNew && !visible ? (
				<Box minHeight="200px" fontFamily="regular" color="primary.50" fontSize="12px">
					{parse(value || '')}
				</Box>
			) : isTextEditor ? (
				<TextEditor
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
						px="30px"
						py="5px"
						border="1px solid"
						borderColor="secondary.50"
						mr="2rem"
						fontFamily="semibold"
						onClick={() => {
							hide();
							setValue(initialValue);
						}}
					>
						Cancel
					</Button>
					<Button
						variant="secondary"
						px="30px"
						py="5px"
						fontFamily="semibold"
						onClick={() => {
							onSave(value);
							hide();
						}}
					>
						Save
					</Button>
				</Flex>
			)}
		</Box>
	);
};

import { useState, useEffect, useMemo } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './style.css';

import MemoCloseIcon from 'assets/icons/CloseIcon';
import { Flex, Text } from 'atoms';
import { message, Tooltip, Popconfirm } from 'antd';
import { PaperClipOutlined } from '@ant-design/icons';
import { handleRegularUpload } from 'hooks/useUploader';
import { ASSET_ENDPOINT } from 'settings/constants';
import { randomString } from 'utils/helpers';

import useAuth from 'pages/Auth/context/Authentication';

export interface EditorProps {
	id?: string;
	initialContent?: any;
	initialAttachments?: any;
	placeholder?: string;
	heightInPx?: string;
	handleReturn?: any;
	isExternalAttachment?: boolean;
	allowImageUpload?: boolean;
	keyPressOption?: boolean;
	mode?: string;
	onAttachmentsChanged?: (attachment: any) => void;
	onContentChange?: (content: string, plainText: string) => void;
}

const attachments = (editorId: string) => {
	const fileInput = document.getElementById(`fileInput-${editorId}`);
	if (fileInput) {
		fileInput.click();
	}
};

const handleUpload = (file: any, userId: string, maxSize: number = 30) => {
	return new Promise((resolve, reject) => {
		message.loading(`Uploading...`);
		let relativePath = `${userId ? `users/${userId}/attachments/` : `unauth/attachments/`}`;

		handleRegularUpload(
			file,
			{
				maxSize,
				fileName: file.name.split('.')[0],
				relativePath,
			},
			(error: any, response: any) => {
				if (error) {
					reject(error);
				} else {
					resolve({
						data: {
							link: ASSET_ENDPOINT + response.key + `?ts=${Date.now()}`,
						},
					});
				}
			}
		);
	});
};

const CustomToolbar = ({ id, isExternalAttachment, allowImageUpload }: any) => (
	<div id={id}>
		<button className="ql-bold" />
		<button className="ql-italic" />
		<button className="ql-underline" />
		<button className="ql-strike" />
		<button className="ql-list" value="ordered" />
		<button className="ql-list" value="bullet" />
		<select className="ql-color" />
		<select className="ql-background" />
		<span className="ql-formats">
			<button className="ql-align" value=""></button>
			<button className="ql-align" value="center"></button>
			<button className="ql-align" value="right"></button>
			<button className="ql-align" value="justify"></button>
		</span>
		{allowImageUpload && <button className="ql-image" />}
		{isExternalAttachment && (
			<button className="ql-attachments">
				<PaperClipOutlined />
			</button>
		)}
	</div>
);

const Editor = (props: EditorProps) => {
	const {
		id,
		heightInPx,
		placeholder,
		handleReturn,
		initialContent,
		onContentChange,
		allowImageUpload,
		isExternalAttachment,
		onAttachmentsChanged,
		keyPressOption,
	} = props;

	const {
		state: { user },
	} = useAuth();

	// Always normalize to a string - ReactQuill expects string value, objects cause .delta error
	const normalizeToString = (input: any): string => {
		if (input === undefined || input === null) return '';
		if (typeof input === 'string') return input === 'undefined' ? '' : input;
		if (typeof input === 'object' && input !== null && 'value' in input) {
			const v = (input as { value?: unknown }).value;
			return v === undefined || v === null ? '' : String(v);
		}
		return '';
	};

	const [editorHtml, setEditorHtml] = useState(() => normalizeToString(initialContent));
	const [attachment, addAttachments]: any = useState([]);

	useEffect(() => {
		setEditorHtml(normalizeToString(initialContent));
		addAttachments([]);
	}, [initialContent]);

	useEffect(() => {
		if (onAttachmentsChanged) {
			onAttachmentsChanged(attachment);
		}
	}, [attachment, onAttachmentsChanged]);

	const handleChange = (content: any, delta: any, source: any, editor: any) => {
		const next = content === undefined || content === null ? '' : String(content);
		setEditorHtml(next);
		const text = editor.getText ? editor.getText() : '';
		if (onContentChange) {
			onContentChange(next, text);
		}
	};
	const handleKeyPress = (event: React.KeyboardEvent) => {
		// Check if Enter key is pressed and if it's not combined with other keys like Ctrl or Shift
		if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.altKey) {
			// Prevent default behavior of the Enter key
			event.preventDefault();
			// Perform your custom action or call handleReturn function if provided
			if (handleReturn) {
				handleReturn();
				setEditorHtml('');
				addAttachments([]);
			}
		}
	};

	const handleFileUpload = (event: any) => {
		const file = event.target.files[0];
		if (file) {
			handleUpload(file, user?._id)
				.then((res: any) => {
					addAttachments([
						...attachment,
						{
							name: file.name,
							url: res.data.link,
							id: randomString(15),
						},
					]);
				})
				.catch((e) => {});
		}
	};
	const onRemoveFileAttachment = (item: any) => {
		const filteredAttachment = attachment.filter((x: any) => x.id !== item.id);
		addAttachments([...filteredAttachment]);
	};

	const modules = useMemo(
		() => ({
			toolbar: {
				container: `#${id}`,
				handlers: {
					attachments: () => attachments(id || 'toolbar'),
				},
			},
		}),
		[id]
	);

	const formats = useMemo(
		() => [
			'bold',
			'italic',
			'underline',
			'strike',
			'list',
			'bullet',
			'color',
			'background',
			'link',
			'image',
			'align',
		],
		[]
	);
	return (
		<div className="text-editor">
			<CustomToolbar
				id={id}
				isExternalAttachment={isExternalAttachment}
				allowImageUpload={allowImageUpload}
			/>
			<ReactQuill
				value={typeof editorHtml === 'string' ? editorHtml : ''}
				onChange={handleChange}
				placeholder={placeholder}
				modules={modules}
				formats={formats}
				style={{
					height: `${heightInPx}`,
				}}
				{...(keyPressOption && { onKeyDown: handleKeyPress })}
			/>

			{attachment.length > 0 && (
				<Flex padding="10px" width="100%" flexWrap="wrap">
					{attachment.map((x: any) => (
						<Flex
							background="#f5f5f5"
							border="1px solid transparent"
							width="200px"
							justifyContent="space-between"
							alignItems="center"
							cursor="pointer"
							p="5px 10px"
							mb="10px"
							key={x.id}
						>
							<Tooltip title={x.name}>
								<Text
									as="span"
									width="150px"
									whiteSpace="nowrap"
									overflow="hidden"
									textOverflow="ellipsis"
									fontFamily="semibold"
									fontSize="12px"
								>
									{x.name}
								</Text>
							</Tooltip>
							<Popconfirm
								title="Are you sure to remove?"
								onConfirm={() => {
									onRemoveFileAttachment(x);
								}}
								okText="Yes"
								cancelText="No"
							>
								<MemoCloseIcon stroke="black" cursor="pointer" />
							</Popconfirm>
						</Flex>
					))}
				</Flex>
			)}
			<input id={`fileInput-${id}`} type="file" className="hidden" onChange={handleFileUpload} />
		</div>
	);
};

export const QuillEditor = ({
	id = 'toolbar',
	initialContent = '',
	initialAttachments = [],
	placeholder = '',
	handleReturn,
	heightInPx = '150px',
	allowImageUpload = false,
	isExternalAttachment = false,
	onAttachmentsChanged = (files: any) => {},
	onContentChange = (e: string) => {},
	keyPressOption = false,
	mode = 'edit',
}: EditorProps) => {
	const safeInitialContent =
		initialContent === undefined ||
		initialContent === null ||
		(typeof initialContent === 'string' && initialContent === 'undefined')
			? ''
			: initialContent;

	return mode === 'edit' ? (
		<div className="quillEditor">
			<Editor
				id={id}
				heightInPx={heightInPx}
				placeholder={placeholder}
				initialContent={safeInitialContent}
				handleReturn={handleReturn}
				onContentChange={onContentChange}
				allowImageUpload={allowImageUpload}
				isExternalAttachment={isExternalAttachment}
				onAttachmentsChanged={onAttachmentsChanged}
				keyPressOption={keyPressOption}
			/>
		</div>
	) : (
		<>
			<ReactQuill
				value={
					typeof safeInitialContent === 'object' && safeInitialContent !== null && 'value' in safeInitialContent
						? String((safeInitialContent as { value?: unknown }).value ?? '')
						: typeof safeInitialContent === 'string'
							? safeInitialContent
							: ''
				}
				readOnly={true}
				modules={{ toolbar: false }}
				className="quill-view"
			/>
		</>
	);
};

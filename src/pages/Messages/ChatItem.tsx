import { FC, useState, useEffect } from 'react';
import React from 'react';
import { Box, Text, Image, Button, Flex, Icon } from 'atoms';
import { message } from 'antd';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill';

//import { PROFILE_PLACEHOLDER } from 'settings/constants';
import { profilePlaceholder } from 'helpers/common';

import moment from 'moment';
import useAuth from 'pages/Auth/context/Authentication';

//import { Linkify } from 'utils/helpers';
//import parse from 'html-react-parser';
import { Modal } from 'antd';
export interface UsersProps {
	message: any;
	selectedChannel: any;
	ref?: any;
}

export const ChatItem: FC<UsersProps> = React.forwardRef((_props: UsersProps, ref: any) => {
	const [open, setOpen] = useState<boolean>(false);
	const [lastUpdated, setLastUpdated] = useState<string>('');
	const {
		state: { user },
	} = useAuth();

	useEffect(() => {
		const timer = setInterval(
			() => setLastUpdated(moment(_props.message.dateCreated).fromNow()),
			1000
		);
		return () => {
			clearInterval(timer);
		};
	}, []);

	const deleteMessage = async () => {
		try {
			// message.loading('Deleting Message...');
			_props.message.updateBody(`<deleted> ${_props?.message?.body}`);
			// await _props.message.remove();
			toast.success('This message is deleted from both sides');
		} catch (e) {
			message.error('Unable to delete message. Please reload Page');
			console.log('error updating message: ', e);
		}
	};
	const deleteSelfMessage = async () => {
		try {
			// message.loading('Deleting Message...');
			_props.message.updateBody(`<~delete for ${user?._id}~> ${_props?.message?.body}`);
			// await _props.message.remove();
			toast.success('This message is deleted');
		} catch (e) {
			message.error('Unable to delete message. Please reload Page');
			throw new Error('error updating message: ', e);
		}
	};

	const showModal = () => {
		setOpen(true);
	};

	const hideModal = () => {
		setOpen(false);
	};
	const isOwnMessage = _props?.message?.author === user?._id;
	const ownImg = user?.images?.[0];
	const toImg = _props.selectedChannel ? _props.selectedChannel?.user?.img : '';
	const img = isOwnMessage ? ownImg : toImg;
	const nonAuthor = _props.selectedChannel.room.replace(user?._id, '');

	let value1: string =
		_props?.message?.body
			?.replace(`<~delete for ${_props.message.author}~>`, '')
			?.replace(`<~delete for ${nonAuthor}~>`, '') || '';

	return (
		<>
			<Modal onCancel={hideModal} centered open={open} footer={false}>
				<Text as="h2" fontWeight="semibold">
					Delete message ?
				</Text>
				<p>Are you sure you wish to delete this message?</p>
				<Box display={{ xs: 'block', md: 'flex' }} mt="16px" alignItems="center">
					<Button
						width="100%"
						mb="4px"
						onClick={() => {
							hideModal();
							deleteSelfMessage();
						}}
						className="sm"
						mr="5px"
					>
						<Flex justifyContent="center">
							<Icon name="deleteIcon" width="1.3rem" mr="4px" />
							{isOwnMessage ? 'Delete for me' : 'Delete'}
						</Flex>
					</Button>
					{isOwnMessage && (
						<Button
							width="100%"
							mb="4px"
							onClick={() => {
								hideModal();
								deleteMessage();
							}}
							className="sm"
							mr="5px"
						>
							<Flex justifyContent="center">
								<Icon name="deleteIcon" width="1.3rem" mr="4px" />
								Delete for both
							</Flex>
						</Button>
					)}
					<Button
						width="100%"
						mb="4px"
						onClick={hideModal}
						variant="secondary"
						className="sm"
					>
						Cancel
					</Button>
				</Box>
			</Modal>

			{!_props?.message?.body.includes(`<~delete for ${user?._id}~>`) && (
				<Box
					ref={ref}
					display="flex"
					padding="10px"
					flexDirection={isOwnMessage ? 'row-reverse' : 'row'}
				>
					<Image
						src={profilePlaceholder({ profileImage: img }, true)}
						alt="profile image"
						height="4.5rem"
						width="4.5rem"
						objectfit="cover"
						borderRadius="50%"
						overflow="hidden"
					/>

					<Box paddingX="10px" width={{ xs: '70%', md: '60%' }}>
						{_props?.message?.body.startsWith('<deleted>') ? (
							<>
								<Box
									bg="#CDCDCD"
									color="#000000AA"
									padding="10px"
									borderRadius="5px"
									fontStyle="italic"
								>
									This message was deleted
								</Box>
							</>
						) : (
							<Box
								bg={isOwnMessage ? 'secondary.50' : '#F9FAFB'}
								color={isOwnMessage ? '#FFFFFF' : '#374151'}
								padding="10px"
								borderRadius="5px"
							>
								<Box wordBreak="break-word">
									{/* 
									{parse(Linkify(_props?.message?.body))} */}
									{/* {parse(
										_props?.message?.body
											.replace(`<~delete for ${_props.message.author}~>`, '')
											.replace(`<~delete for ${nonAuthor}~>`, '') || ''
									)} */}

									{_props?.message?.body
										.replace(`<~delete for ${_props.message.author}~>`, '')
										.replace(`<~delete for ${nonAuthor}~>`, '') ? (
										<ReactQuill
											value={value1 || ''}
											readOnly={true}
											modules={{ toolbar: false }}
											className="quill-view"
										/>
									) : (
										''
									)}
								</Box>
							</Box>
						)}
						<Box display="flex" justifyContent="space-between">
							<Text fontSize="12px">
								{lastUpdated === 'a few seconds ago' ? 'just now' : lastUpdated}
							</Text>
							{!_props?.message?.body.startsWith('<deleted>') && (
								<Button
									variant="secondary"
									className="xs"
									border="#fff"
									onClick={showModal}
								>
									<Icon name="deleteIcon" width="1.3rem" fill="#9CA3AF" />
								</Button>
							)}
						</Box>
					</Box>
				</Box>
			)}
		</>
	);
});

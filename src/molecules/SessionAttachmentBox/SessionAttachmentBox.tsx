import { Dropdown, Menu, message } from 'antd';
import MemoFileIcon from 'assets/icons/FileIcon';
import MemoMoreIcon from 'assets/icons/MoreIcon';
import { Box, Button, Flex, Image, Text, UploadArea } from 'atoms';
import { handleRegularUpload } from 'hooks/useUploader';
import useVisibleState from 'hooks/useVisibleStates';
import useAuth from 'pages/Auth/context/Authentication';
import React from 'react';
import { ASSET_ENDPOINT } from 'settings/constants';
import { randomString } from 'utils/helpers';
interface SessionAttachmentBoxProps {
	onSave: (value: any, successMessage: string, index?: number) => void;
	isNew: boolean;
	label: string;
	initialValue: any;
	editable?: boolean;
	onlyShared?: boolean;
	showSharedStatus?: boolean;
}

const renderImage = (item: any) => {
	const { type }: any = item;
	return type?.startsWith('image/') ? (
		<Image src={ASSET_ENDPOINT + item.url} />
	) : (
		<MemoFileIcon height="50px" width="50px" />
	);
};

export const SessionAttachmentBox: React.FC<SessionAttachmentBoxProps> = ({
	initialValue = [],
	onSave,
	label,
	isNew,
	editable,
	onlyShared,
	showSharedStatus = true,
}: SessionAttachmentBoxProps) => {
	const { show, hide, visible } = useVisibleState();
	const [value, setValue] = React.useState(initialValue);

	const {
		state: { userId },
	} = useAuth();

	React.useEffect(() => {
		setValue(initialValue);
	}, [initialValue]);

	React.useEffect(() => {
		if (isNew) {
			onSave(value, 'Session saved successfully');
		}
	}, [value]);

	const canBeShown = (item: any) => {
		if (onlyShared) {
			return item.public ? true : false;
		} else {
			return true;
		}
	};
	// const menu = (
	// 	<Menu>
	// 		<Menu.Item>
	// 			<Flex justifyContent="space-between" alignItems="center">
	// 				<MemoEditIcon />{' '}
	// 				<Text
	// 					marginLeft="5px"
	// 					fontFamily="regular"
	// 					fontSize="14px"
	// 					color="primary.50"
	// 					onClick={() => show()}
	// 				>
	// 					Edit
	// 				</Text>
	// 			</Flex>
	// 		</Menu.Item>
	// 	</Menu>
	// );
	// can remove this later

	return (
		<Box
			minHeight="200px"
			borderWidth="1px"
			borderStyle="solid"
			borderColor="#DEE4E5"
			borderRadius="6px"
			padding="20px"
			marginBottom="20px"
		>
			<Flex justifyContent="space-between" alignItems="center" mb="20px">
				<Text fontFamily="medium" fontSize="14px" color="primary.50">
					{label}
				</Text>
				{!isNew && !visible && editable && (
					<>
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
						{/* <Dropdown
							overlay={menu}
							placement="bottomRight"
							trigger={['hover']}
						>
							<MemoMoreIcon style={{ cursor: 'pointer' }} />
						</Dropdown> */}
						{/* can remove this later */}
					</>
				)}
			</Flex>
			<Flex flexWrap="wrap" gridGap="10px">
				{value.map((item: any, index: number) => {
					return (
						canBeShown(item) && (
							<Flex
								width="110px"
								height="200px"
								justifyContent="center"
								alignItems="center"
								position="relative"
								flexDirection="column"
								borderWidth="1px"
								borderStyle="solid"
								borderColor="#DEE4E5"
								borderRadius="6px"
								padding="5px"
								key={index}
							>
								<Flex
									width="100px"
									height="100px"
									justifyContent="center"
									alignItems="center"
								>
									{editable && (
										<Box position="absolute" top="10px" right="10px" zIndex={1}>
											<Dropdown
												overlay={
													<Menu>
														{item?.public === false && (
															<Menu.Item>
																<Flex
																	justifyContent="space-between"
																	alignItems="center"
																>
																	<Text
																		marginLeft="5px"
																		fontFamily="regular"
																		fontSize="14px"
																		color="primary.50"
																		onClick={() => {
																			value[index].public =
																				true;
																			setValue([...value]);
																			onSave(
																				[...value],
																				'Attachment shared successfully',
																				index
																			);
																		}}
																	>
																		Share
																	</Text>
																</Flex>
															</Menu.Item>
														)}
														<Menu.Item>
															<Flex
																justifyContent="space-between"
																alignItems="center"
															>
																<Text
																	marginLeft="5px"
																	fontFamily="regular"
																	fontSize="14px"
																	color="primary.50"
																	onClick={() => {
																		value.splice(index, 1);
																		setValue([...value]);
																		onSave(
																			[...value],
																			'Attachment deleted successfully'
																		);
																	}}
																>
																	Delete
																</Text>
															</Flex>
														</Menu.Item>
													</Menu>
												}
												placement="bottomRight"
												trigger={['hover']}
											>
												<MemoMoreIcon
													style={{
														cursor: 'pointer',
													}}
												/>
											</Dropdown>
										</Box>
									)}
									<a
										href={ASSET_ENDPOINT + item.url}
										target="_blank"
										rel="noopener noreferrer"
										style={{
											maxHeight: '100px',
											overflowY: 'hidden',
										}}
									>
										{renderImage(item)}
									</a>
								</Flex>
								<Text
									as="p"
									fontFamily="regular"
									fontSize="12px"
									color="primary.50"
									mt="10px"
									wordBreak="break-word"
									textAlign="center"
								>
									{item?.name?.substring(0, 20)}
								</Text>
								{showSharedStatus && (
									<Text
										as="p"
										fontFamily="regular"
										fontSize="12px"
										color="#6BB700"
										pt="5px"
										m="0"
										borderTop="1px solid #efefef"
										textAlign="center"
										width="100%"
									>
										{item?.public ? 'Shared' : 'Not Shared'}
									</Text>
								)}
							</Flex>
						)
					);
				})}
				{(isNew || visible) && (
					<Flex
						width="100px"
						height="100px"
						borderWidth="1px"
						borderStyle="solid"
						borderColor="#DEE4E5"
						borderRadius="6px"
						justifyContent="center"
						alignItems="center"
					>
						<UploadArea
							accept={`.csv, .xls, .xlsx, text/csv,application/pdf, application/csv,
                      text/comma-separated-values, application/csv, application/excel,
                      application/vnd.msexcel, text/anytext, application/vnd. ms-excel,
                      application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,
                      image/*`}
							onFileSelect={(files) => {
								const file = files[0] || null;
								const fileObject: any = {};
								if (file) {
									fileObject.name = file.name;
									fileObject.type = file.type;
									fileObject.public = false;
									message.loading(`Uploading...`);
									handleRegularUpload(
										file,
										{
											fileName: `${randomString(10)}-${
												file.name.split('.')[0]
											}`,
											relativePath: `sessions/${userId}/`,
											maxSize: 30,
										},
										(error: any, response: any) => {
											if (error) {
											} else {
												fileObject.url = response.Key;
												setValue([...value, fileObject]);
											}
										}
									);
								}
							}}
						/>
					</Flex>
				)}
			</Flex>

			{visible && (
				<Flex justifyContent="right" mt="10px">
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
							onSave(value, 'Session updated successfully');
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

import { FC, useState, useEffect, useRef } from 'react';
import { Form, Formik, FieldArray } from 'formik';

import { Box, Text, Flex, Grid, Icon, Image } from 'atoms';
import { FormInput } from 'molecules';
import { getYoutubeVideoId } from 'helpers/common';
import { ImageGallery } from 'organisms/ImageGallery';

import {
	EnumKeyFromValue,
	EnumToArrayNames,
	RESOURCE_TYPES,
	RESOURCE_STATUS,
} from 'typings/enums/users';

interface ViewResourceDetailsProps {
	defaultValue: any;
	userType: string;
}

export const ViewResourceDetails: FC<ViewResourceDetailsProps> = ({
	defaultValue = null,
	userType,
}: ViewResourceDetailsProps) => {
	const [initialValue, setInitialValue]: any = useState({});

	const [imageIndex, setImageIndex] = useState(0);

	const truncate = (input: string, length: number) => {
		if (input?.length > length) {
			return input.substring(0, length) + '';
		}
		return input;
	};

	const imagesRef: any = useRef(null);

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	let images = defaultValue?.template?.attachments?.filter((x: any) => x?.type === 1);

	return (
		<Box mb={{ xs: '4rem', md: '15rem' }} wordBreak="break-word">
			{defaultValue?.type !== RESOURCE_TYPES.SURVEY && (
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					p="32px"
					fontSize={'h5'}
				>
					<Text fontSize={'h4'} fontFamily="Archivo-Bold" mb="1.5rem">
						Resource information
					</Text>

					{defaultValue?.template?.description && (
						<>
							<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
								About this resource
							</Text>

							{defaultValue?.template?.description && (
								<Box mb="2.4rem">
									<div
										className="vieweditorcontent"
										dangerouslySetInnerHTML={{
											__html: defaultValue?.template?.description,
										}}
									></div>
								</Box>
							)}
						</>
					)}

					{defaultValue?.template?.content && (
						<Box mb="2.4rem">
							<div
								className="vieweditorcontent"
								dangerouslySetInnerHTML={{
									__html: defaultValue?.template?.content,
								}}
							></div>
						</Box>
					)}

					{defaultValue?.template?.privateGuide && (
						<>
							<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
								Notes from MCP{' '}
								<Text as="span" fontFamily={'regular'}>
									(Guidance notes for Coach (Not shared with Coachee))
								</Text>
							</Text>
							<Box mb="2.4rem">
								<div
									className="vieweditorcontent"
									dangerouslySetInnerHTML={{
										__html: defaultValue?.template?.privateGuide || 'N/A',
									}}
								></div>
							</Box>
						</>
					)}

					{defaultValue?.source && (
						<>
							<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
								Original source
							</Text>

							<Text as="pre">{defaultValue?.source}</Text>
						</>
					)}

					{defaultValue?.schools?.length > 0 && userType === 'admin' && (
						<>
							<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem" mt="2rem">
								Training Provider
							</Text>

							<Box>
								<Text as="span" background="secondary.50">
									{defaultValue?.schools
										?.map((x: any) => x?.name || x)
										?.join(', ')}
								</Text>
							</Box>
						</>
					)}
				</Box>
			)}

			{defaultValue?.type !== RESOURCE_TYPES.SURVEY &&
				defaultValue?.template?.attachments?.length > 0 && (
					<Box
						background="white.0"
						borderRadius="0.5rem"
						boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
						p="32px"
						fontSize={'h5'}
						mt="3.2rem"
					>
						<Text fontSize={'h4'} fontFamily="Archivo-Bold" mb="1.5rem">
							Attachments
						</Text>

						{/* {images?.length > 0 && (
							<Box
								width="100%"
								border="1px dashed #1582A4"
								borderRadius={5}
								minHeight="350px"
								maxHeight="350px"
								mt="2rem"
								p="13px"
							>
								<Flex>
									<Box width="70%">
										{images[imageIndex]?.type === 1 ? (
											<Image
												src={images[imageIndex] && images[imageIndex].url}
												alt="upload image"
												height="300px"
												width="100%"
												objectfit="cover"
												m="auto"
												borderRadius="5px"
												overflow="hidden"
											/>
										) : (
											<Image
												src={images[imageIndex] && images[imageIndex].url}
												alt="upload image"
												height="300px"
												width="100%"
												objectfit="cover"
												m="auto"
												borderRadius="5px"
												overflow="hidden"
											/>
										)}
									</Box>
									<Box width="30%" px="1.5rem" ref={imagesRef}>
										<Box
											position={'absolute'}
											top="-5px"
											right="-5px"
											cursor="pointer"
											onClick={() => {
												imageIndex > 0
													? setImageIndex(imageIndex - 1)
													: setImageIndex(0);
												imagesRef.current?.scroll({
													top: 80,
													behavior: 'smooth',
												});
											}}
											display={imageIndex > 0 ? 'block' : 'none'}
										>
											<Icon name="headedArrow" type="up" width="1.2rem" />
										</Box>
										<Box
											cursor="pointer"
											position={'absolute'}
											bottom="0"
											right="-5px"
											display={
												imageIndex < images.length - 1 ? 'block' : 'none'
											}
											onClick={() => {
												imageIndex < images.length - 1
													? setImageIndex(imageIndex + 1)
													: setImageIndex(images.length - 1);
												imagesRef.current?.scroll({
													top: 80,
													behavior: 'smooth',
												});
											}}
										>
											{' '}
											<Icon name="headedArrow" type="down" width="1.2rem" />
										</Box>
										<Box maxHeight={'300px'} overflowY={'auto'}>
											{images?.map((x: any, key: number) => {
												return (
													<Box
														marginBottom={'8px'}
														border={
															imageIndex === key
																? '1px solid #4BB7BA'
																: '1px solid #9CA3AF'
														}
														padding="2px"
													>
														<Image
															src={x && x.url}
															alt="upload image"
															height="75px"
															width="100%"
															objectfit="cover"
															m="auto"
															borderRadius="5px"
															overflow="hidden"
														/>
													</Box>
												);
											})}
										</Box>
									</Box>
								</Flex>
								<Flex mt="0.7rem" justifyContent={'space-between'}>
									<Box width="80%" overflowX={'hidden'}>
										{truncate(images?.map((x: any) => x?.name)?.join(', '), 50)}
									</Box>
									<Flex>
										<Text paddingX="5px" fontSize="14px" fontFamily="regular">
											{images.length - 1}
										</Text>
									</Flex>
								</Flex>
							</Box>
						)} */}

						<ImageGallery images={images} deleteImage={() => {}} enableDelete={false} />

						{defaultValue?.template?.attachments?.length > 0 && (
							<Box width="100%" borderRadius={5} mt="2rem">
								{defaultValue?.template?.attachments?.map(
									(x: any, index: number) => {
										return x?.type === 2 ? (
											<Flex
												key={index}
												justifyContent={{
													xs: 'start',
													md: 'space-between',
												}}
												alignItems={{ xs: 'start', md: 'center' }}
												flexDirection={{ xs: 'column', md: 'row' }}
												border="1px solid #9CA3AF"
												borderRadius="5px"
												p="9px 13px"
												mb="1.6rem"
											>
												<Flex width="80%">
													<Icon name="attachments" minWidth="2rem" />
													<a
														href={x?.url}
														target="_blank"
														rel="noreferrer"
														style={{ color: '#374151' }}
													>
														{x?.name || x?.url}
													</a>
												</Flex>

												<Box
													color="secondary.50"
													fontFamily="semibold"
													cursor="pointer"
													onClick={() => {
														const link = document.createElement('a');
														link.href = x?.url;
														link.target = '_blank';
														document.body.appendChild(link);
														link.click();
														document.body.removeChild(link);
													}}
												>
													Download
												</Box>
											</Flex>
										) : x.type === 3 ? (
											<Box
												key={index}
												border="1px solid #9CA3AF"
												borderRadius="5px"
												p="9px 13px"
												mb="1.6rem"
											>
												<Flex
													key={index}
													justifyContent="center"
													alignItems={'center'}
												>
													<Box width={{ xs: '100%', md: '65%' }}>
														<a
															href={x?.url}
															target="_blank"
															rel="noreferrer"
														>
															<img
																src={getYoutubeVideoId(x?.url)}
																alt="Youtube"
																width="100%"
															/>
														</a>
													</Box>
												</Flex>
												<Box mt="1.6rem" fontWeight="600" fontSize="14px">
													<a
														href={x?.url}
														target="_blank"
														rel="noreferrer"
													>
														{x?.url}
													</a>
												</Box>
											</Box>
										) : (
											''
										);
									}
								)}
							</Box>
						)}
					</Box>
				)}

			{defaultValue?.type === RESOURCE_TYPES.SURVEY && (
				<Box background="white.0" mt="3.2rem">
					<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
						<Formik
							initialValues={initialValue}
							onSubmit={() => {}}
							enableReinitialize
							validationSchema={{}}
						>
							{() => (
								<Form>
									<FieldArray
										name="questions"
										render={(arrayHelpers: any) => (
											<Box>
												{defaultValue?.template?.questions?.map(
													(x: any, index: number) => {
														return (
															<>
																<Box key={`sd${index}`}>
																	<FormInput
																		label={x?.name}
																		type="textarea"
																		name={x?.name}
																		disabled
																	/>
																</Box>
															</>
														);
													}
												)}
											</Box>
										)}
									></FieldArray>
								</Form>
							)}
						</Formik>
					</Grid>
				</Box>
			)}
		</Box>
	);
};

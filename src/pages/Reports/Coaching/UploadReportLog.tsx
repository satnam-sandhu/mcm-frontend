import { useState } from 'react';
import { Input } from 'antd';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast as message } from 'react-toastify';
import { Form, Formik } from 'formik';

import { Box, Button, Flex, Text, Grid, Icon } from 'atoms';
import { PageHeader, PageFooter } from 'molecules';
import MemoArrowUpTray from 'assets/icons/ArrowUpTray';
import { getAccessToken } from 'utils/api/getTokens';

const NewUserValidationSchema = yup.object().shape({});

export type NewCLogProps = {
	downloadSampleReport?: any;
	page?: string;
};

export const UploadReportLog = ({ downloadSampleReport, page = 'coaching' }: NewCLogProps) => {
	const navigate = useNavigate();

	const [initialValue, setInitialValue] = useState({
		reports: undefined,
	});

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(values, props) => {
				if (values?.reports?.length > 0) {
					let data = new FormData();

					data.append(`file`, values?.reports?.[0]);

					const accessToken = getAccessToken();
					if (accessToken)
						axios
							.post(`${process.env.REACT_APP_API_HOST}/reports/upload`, data, {
								headers: {
									'Content-Type': 'multipart/form-data',
									authorization: `Bearer ${accessToken}`,
								},
							})
							.then((response) => {
								message.success('Report uploaded successfully');
								props.resetForm();
								navigate('/coach/reports');
							})
							.catch((err) => {
								//console.log(err.response?.data?.error);
								message.error(
									err.response?.data?.messages || err.response?.data?.error
								);
							});
				} else {
					message.error('Please upload document');
				}

				setTimeout(() => {
					props.setSubmitting(false);
				}, 1000);
			}}
			enableReinitialize
			validationSchema={NewUserValidationSchema}
			render={({ values, setFieldValue, setValues, isSubmitting }) => (
				<Form>
					<Box>
						{/* Actual Form */}
						<PageHeader title="Upload coaching report entry">
							<Button
								variant="secondary"
								type="button"
								onClick={() => {
									downloadSampleReport(page);
								}}
							>
								<Flex>Download log template</Flex>
							</Button>
						</PageHeader>

						<Box
							mt="4rem"
							py="3.2rem"
							px="3.2rem"
							bg="#FFF"
							boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
							borderRadius="5px"
							mb="5rem"
							width={{ xs: '100%', md: '70%' }}
						>
							<Text fontFamily={'Archivo-Bold'} fontSize={'22.62px'}>
								Download your template
							</Text>
							{/* <Text fontSize={'1.6rem'} mt="2rem">
								Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
								sint. Velit officia consequat duis enim velit mollit. Exercitation
								veniam consequat sunt nostrud amet.
							</Text> */}
							<Box fontSize={'1.6rem'} mt="2rem">
								<Text fontFamily={'semibold'}>Step 1</Text>
								<Text>
									Click ‘Download log template’ at the top right of this page
								</Text>

								<Text fontFamily={'semibold'} mt="2rem">
									Step 2
								</Text>
								<Text>
									Complete the template with your session details and then save
									it.
								</Text>

								<Text fontFamily={'semibold'} mt="2rem">
									Step 3
								</Text>
								<Text>
									{/* Upload you template below any time you want. */}
									Select the file using the link below to upload the file and then
									click ‘save report entry’ at the bottom of this page.
								</Text>
							</Box>
						</Box>
						<Box
							mt="4rem"
							py="3.2rem"
							px="3.2rem"
							bg="#FFF"
							boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
							borderRadius="5px"
							mb="8rem"
							width={{ xs: '100%', md: '70%' }}
						>
							<Grid gridColumnGap="20px">
								{/* Left */}
								<Box>
									<Text
										fontFamily="semibold"
										fontSize="16px"
										lineHeight="145.9%"
										mb="2rem"
									>
										Attachments
									</Text>

									{!values?.reports || values?.reports?.length === 0 ? (
										<Box
											height="169px"
											borderRadius="5px"
											border="3px dashed #00000055"
											display="flex"
											justifyContent="center"
											alignItems="center"
										>
											<Box>
												<Flex justifyContent="center">
													<MemoArrowUpTray
														width="24px"
														height="24px"
														stroke="#ffffff"
													/>
												</Flex>
												<Box fontSize="16px" mt="10px">
													<Text
														as="span"
														fontFamily="semibold"
														color="secondary.50"
														cursor="pointer"
													>
														Select a file
													</Text>
												</Box>
											</Box>
											<Input
												accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
												type="file"
												name="reports"
												style={{
													height: '169px',
													position: 'absolute',
													opacity: 0,
												}}
												onInput={(event: any) => {
													const files = event?.target?.files;
													setFieldValue('reports', [...files]);
												}}
											/>
										</Box>
									) : (
										<Box width="100%" borderRadius={5} mt="2rem">
											{values?.reports?.map((file: any, index: number) => {
												return (
													<Flex
														key={index}
														alignItems={'center'}
														border="1px solid #9CA3AF"
														borderRadius="5px"
														p="9px 13px"
														mb="1rem"
													>
														<Box width="7%">
															<Icon name="attachments" width="2rem" />
														</Box>
														<Box width="85%">
															{file.name} - {file.type}
														</Box>
														<Flex marginRight={'0'}>
															<Box
																ml="1rem"
																color="secondary.50"
																fontFamily="semibold"
																cursor="pointer"
																onClick={() => {
																	setFieldValue('reports', []);
																}}
															>
																Remove
															</Box>
														</Flex>
													</Flex>
												);
											})}
										</Box>
									)}
								</Box>
							</Grid>
						</Box>

						<PageFooter isForm={true}>
							<Button type="submit" disabled={isSubmitting}>
								Upload report
							</Button>
							<Link to="/coach/reports">
								<Button variant="secondary">Cancel</Button>
							</Link>
						</PageFooter>
					</Box>
				</Form>
			)}
		></Formik>
	);
};

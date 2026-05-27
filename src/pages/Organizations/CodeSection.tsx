import { toast as message } from 'react-toastify';
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import * as yup from 'yup';

import { Box, Button, Flex, Grid, Text } from 'atoms';
import Checkbox from 'atoms/Checkbox';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { PageHeader } from 'molecules';
import { ORGANIZATION_VERTICAL_CODE_STATUS } from 'typings/enums/users';
import { AddCoachee } from './AddCoachee';
import { NewCodeCard } from './NewCodeCard';
import { SendEmail } from './SendEmail';

import { GetExtraCodes } from './GetExtraCodes';

import useUsers from 'pages/Users/context/users';
import useOrganizations from './context/organizations';

const { v4: uuidv4 } = require('uuid');

const validationSchema = {
	name: yup
		.string()
		.required('Group name is required')
		.min(3, 'Should accept minimum 3 to maximum 25 characters ')
		.max(25, 'Should accept minimum 3 to maximum 25 characters '),
	meta: {
		numberOfCodes: yup
			.string()
			.required('Number of Codes is Required')
			.min(1, 'Should accept minimum 1 to maximum 10000 characters ')
			.max(10000, 'Should accept minimum 1 to maximum 10000 characters ')
			.matches(/^[1-9]\d*$/, 'Should allowed positive numbers'),
	},
	sessionPackage: yup.string().required('Package Type is required'),
	packageCost: yup.object().shape({
		currency: yup.string().required('Currency is required'),
		price: yup
			.string()
			.required('Session package cost is required')
			.matches(
				/^(?!\$.*\$$)\$?\s*(?:\d{1,4}|\d{0,4}\.\d{1,2})\s*\$?$/,
				'Should accept minimum 0.1 maximum 9999.99 characters'
			),
	}),
	//coachesPool: yup.string().required('Please select '),
	//sessionPackageCurrency: yup.number().required('Enter a valid number.'),
};

interface SessionFormProps {
	defaultValue?: any;
	onSubmit?: (values: any) => void | Promise<void>;
	onClose?: () => void;
	//codes: any;
}

export const CodeSection: React.FC<SessionFormProps> = ({
	onSubmit,
	onClose = () => { },
	defaultValue = null,
}: //codes,
	SessionFormProps) => {
	let params = useParams();
	let location = useLocation();

	const codeSection: any = useRef(null);
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		meta: {
			numberOfCodes: '',
		},
		//coachesPool: '',
		sessionPackage: undefined,
		packageCost: {
			currency: 'string',
			price: 0,
		},
		// sessionPackageCurrency: 'USD',
		// sessionPackageCost: '',
		//status: 'active',
	});

	const [activateEmail, setActivateEmail] = useState(false);
	const [selectUsersModal, setSelectUsersModal] = useState(false);

	const [selectAll, setSelectAll] = useState(false);
	const [selectAllUnassignedCoachee, setSelectAllUnassignedCoachee] = useState(false);

	const [showExtraCodes, setExtraCodes] = useState(false);

	const [composeMailSingleMode, setComposeMailSingleMode] = useState(false);

	const [editCoachDetails, setEditCoachDetails] = useState<any>(null);

	const [queryParams, setQueryParams] = useState<any>({});

	useEffect(() => {
		if (params) setQueryParams(params);
	}, [params]);

	const {
		state: { list: usersList, coachesList },
		actions: { fetchCoaches },
	} = useUsers();

	const {
		state: { currentOrganization, sessionPackages, codes, loading },
		actions: {
			codeSendEmail,
			previewAttachement,
			updateGroupCode,
			updateCodeSessionPackage,
			getGroup,
			getOrganizationGroupCodes,
			getSessionPackages,
			userAssignCode,
			setSelectedCard,
			setSelectCodeAll,
			generateExtraCodes,
			getCodeHistory,
		},
	} = useOrganizations();

	const { codes: codesList, meta } = codes;

	useEffect(() => {
		fetchCoaches({ all: true, tgcCoach: 1, profile: 1, matching: 1 });
	}, []);

	useEffect(() => {
		if (params) {
			setCodeListData([]);
		}
	}, [params]);

	useEffect(() => {
		if (location?.hash)
			setTimeout(() => {
				codeSection?.current?.scrollIntoView();
				window.history.replaceState('', document.title, window.location.pathname);
			}, 2000);
	}, []);

	useEffect(() => {
		const params = new URLSearchParams(location?.search);
		const code = params.get('code');
		if (code) {
			const el = document.getElementById(`code-${code}`);
			if (el) {
				el.scrollIntoView({ behavior: 'smooth', block: 'center' });
			}
		}
	}, []);

	useEffect(() => {
		getSessionPackages();
	}, []);

	const [codeListData, setCodeListData]: any = useState([]);

	const [selectedCodeIndex, setSelectedCodeIndex]: any = useState();
	const [addUserType, setAddUserType]: any = useState('coachee');
	const [showCoacheeList, setShowCoacheeList]: any = useState(false);

	const [attachments, setAttachments]: any = useState([]);

	React.useEffect(() => {
		if (defaultValue) {
			setInitialValue({
				...initialValue,
				...defaultValue,
				sessionPackage: defaultValue?.sessionPackage?._id,
			});
		}
	}, [defaultValue]);

	React.useEffect(() => {
		if (defaultValue) {
			setAttachments(defaultValue?.attachments || []);
		}
	}, [defaultValue?.attachments]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	let images = attachments?.filter((x: any) => x?.type === 1);

	const addUser = (index: any, userType: any) => {
		setSelectedCodeIndex(index);
		setAddUserType(userType);
		setShowCoacheeList(true);
	};

	const editUser = (index: any, userType: any) => {
		setSelectedCodeIndex(index);
		setAddUserType(userType);
		setShowCoacheeList(true);
		setEditCoachDetails(codesList[index]);
	};

	const checkboxOnchange = (index: any) => {
		if (
			codesList?.filter((x: any) => x?.selected && x?.coachee)?.length > 0 &&
			!codesList?.[index]?.coachee
		) {
			message.error('Already code selected with coachee');
		} else {
			setSelectedCodeIndex(index);
			setSelectedCard(index);
		}
	};

	const updateSessionPackage = (values: any, callback: any) => {
		let NewVal = {
			sessionPackage: values?.sessionPackage,
		};
		updateCodeSessionPackage(values?.codeId, NewVal, callback);
	};

	const linkCopy = (value: string) => {
		// Create a "hidden" input
		var aux = document.createElement('input');

		// Assign it the value of the specified element
		aux.setAttribute('value', value);

		// Append it to the body
		document.body.appendChild(aux);

		// Highlight its content
		aux.select();

		// Copy the highlighted text
		document.execCommand('copy');

		// Remove it from the body
		document.body.removeChild(aux);
		message.info('Link Copied.');
	};

	const deactivateCode = (index: number, codeId: any) => {
		let oldObj = codesList[index];

		let value = {
			...oldObj,
		};

		if (typeof value?.coach === 'object') {
			value = {
				...value,
				coach: value?.coach?._id,
				sessionPackage: value?.sessionPackage?._id,
			};
		}

		if (typeof value?.coachee === 'object') {
			value = {
				...value,
				coachee: value?.coachee?._id,
				sessionPackage: value?.sessionPackage?._id,
			};
		}

		updateGroupCode(
			codeId,
			{
				...value,
				status: ORGANIZATION_VERTICAL_CODE_STATUS.IN_ACTIVE,
				isConnectionCreated: false,
				deactivate: true,
			},
			() => {
				message.success('Code deactivated successfully');
			}
		);
	};

	let newCoachesList = coachesList?.users;

	// Fix for if declined connecions coach list not coming
	if (
		editCoachDetails?.coach?._id &&
		newCoachesList?.filter((x: any) => x?._id === editCoachDetails?.coach?._id)?.length === 0
	) {
		newCoachesList.push(editCoachDetails?.coach);
	}

	return (
		<>
			<Box ref={codeSection} id="codeSection">
				<Box>
					<Box background="white.0" mb="13rem" width={{ xs: '100%', md: '65%' }}>
						<Grid gridRowGap="10px" gridColumnGap="10px" p="32px">
							<PageHeader title="Codes" pl="10px" buttonsAlignment="start">
								<Box display="flex">
									<Button
										variant={activateEmail ? 'primary' : 'secondary'}
										className="sm"
										mr="1.6rem"
										type="button"
										onClick={() => {
											//if (activateEmail) {
											setComposeMailSingleMode(false);
											setSelectedCodeIndex(null);
											setSelectedCard(null);
											setTimeout(() => {
												setSelectUsersModal(true);
											});
											//} else setActivateEmail(true);
										}}
									>
										Send Email
									</Button>

									<Button
										variant="secondary"
										className="sm"
										mr="1.6rem"
										type="button"
										onClick={() => {
											setExtraCodes(true);
										}}
									>
										Generate Codes
									</Button>
								</Box>
							</PageHeader>
							<Box>
								{/* {activateEmail && ( */}
								<Flex mb="1rem">
									<Checkbox
										onChange={(val) => {
											setSelectAll(val);
											setSelectAllUnassignedCoachee(false);
											setSelectCodeAll(val, 'coachee_assigned');
										}}
										checked={selectAll}
									/>{' '}
									Select codes assigned to coachee
								</Flex>

								<Flex mb="3rem">
									<Checkbox
										onChange={(val) => {
											setSelectAllUnassignedCoachee(val);
											setSelectAll(false);
											setSelectCodeAll(val, 'coachee_unassigned');
										}}
										checked={selectAllUnassignedCoachee}
									/>{' '}
									Select all unassigned codes
								</Flex>
								{/* )} */}
							</Box>

							{codesList?.map((x: any, index: number) => {
								return (
									<>
										{x?.coachee || x?.coach ? (
											<NewCodeCard
												data={x}
												key={`code-${index}`}
												arrayIndex={index}
												item={x}
												updateSessionPackage={updateSessionPackage}
												addUser={(index: number, userType: string) => {
													addUser(index, userType);
												}}
												editUser={(index: number, userType: string) => {
													editUser(index, userType);
												}}
												activateEmail={activateEmail}
												checkboxOnchange={(val: number) => {
													checkboxOnchange(val);
												}}
												sessionPackages={sessionPackages}
												getCodeHistory={getCodeHistory}
												deactivateCode={deactivateCode}
												params={params}
												composeMail={(index: number, userType: string) => {
													setSelectedCodeIndex(index);
													setComposeMailSingleMode(true);
													setTimeout(() => {
														setSelectUsersModal(true);
													});
												}}
												copySignupUrl={(url: string) => {
													linkCopy(url);
												}}
											/>
										) : (
											<div>
												<Grid
													key={`code-${index}`}
													gridAutoFlow={{ xs: 'unset', md: 'column' }}
													//gridTemplateColumns={'0.2fr 2fr 1fr'}
													alignItems={'center'}
													justifyContent="space-between"
													py="1rem"
													id={x?.code}
												>
													<Box ml="2rem">
														<Box display={{ xs: 'block', sm: 'flex' }}>
															<Checkbox
																onChange={() => {
																	checkboxOnchange(index);
																}}
																checked={x?.selected}
															/>
															<Text
																fontSize="16px"
																mb={{ xs: '2rem', md: '0' }}
															>
																{x?.code}
															</Text>
														</Box>

														{(x?.coachee?.email ||
															x?.coachee?.userId ||
															x?.coach?.userId) && (
																<>
																	<Box
																		height="1px"
																		bg="grey.200"
																		my="1rem"
																	/>
																	<Flex style={{ gap: '10px' }}>
																		{x?.coachee?.firstName && (
																			<Box>
																				<Text>Coachee</Text>
																				<Text fontFamily="semibold">
																					{x?.coachee
																						?.firstName ||
																						''}{' '}
																					{
																						x?.coachee
																							?.lstName
																					}
																				</Text>
																			</Box>
																		)}
																		{x?.coach?.firstName && (
																			<Box>
																				<Text>Coach</Text>
																				<Text fontFamily="semibold">
																					{x?.coach
																						?.firstName ||
																						''}{' '}
																					{x?.coach?.lstName}
																				</Text>
																			</Box>
																		)}
																	</Flex>
																</>
															)}
													</Box>
													{x?._id && (
														<Flex ml="2rem">
															{x?.delete &&
																(x?.coachee?.email ||
																	x?.coachee?._id) ? (
																<Button
																	type="button"
																	variant="secondary"
																	className="xs"
																	mr="1.6rem"
																	onClick={() => {
																		//removeUser(index, 'coachee');
																	}}
																>
																	Remove Coachee
																</Button>
															) : !x?.coachee?._id ? (
																<Button
																	type="button"
																	variant="secondary"
																	className="xs"
																	mr="1.6rem"
																	onClick={() => {
																		addUser(index, 'coachee');
																	}}
																>
																	Add Coachee
																</Button>
															) : null}
															{x?.delete &&
																(x?.coach?.email || x?.coach?._id) ? (
																<Button
																	type="button"
																	variant="secondary"
																	className="xs"
																	mr="1.6rem"
																	onClick={() => {
																		//removeUser(index, 'coach');
																	}}
																>
																	Remove Coach
																</Button>
															) : x?.coachee?._id &&
																!x?.coach?._id ? (
																<Button
																	type="button"
																	variant="secondary"
																	className="xs"
																	mr="1.6rem"
																	onClick={() => {
																		addUser(index, 'coach');
																	}}
																>
																	Add Coach
																</Button>
															) : null}
														</Flex>
													)}
												</Grid>

												<Flex
													mt="1rem"
													style={{ gap: '1rem' }}
													display={{
														xs: 'block!important',
														md: 'flex!important',
													}}
													px="2.4rem"
												>
													<Box
														fontFamily={'bold'}
														color="#4BB7BA"
														cursor="pointer"
														onClick={() => {
															let newObj: any = {
																organization: params?.id,
																organizationVertical:
																	params?.groupId,
																organizationVerticalCode: x?._id,
																codeCoachee: true,
															};
															let coacheeRegisterUrl: any =
																process.env.REACT_APP_ENV_HOST +
																'/register/coachee?' +
																new URLSearchParams(newObj);

															linkCopy(coacheeRegisterUrl);
														}}
													>
														Copy Signup Link
													</Box>
												</Flex>
											</div>
										)}

										{!(x?.coachee?._id || x?.coach?._id) && (
											<Box height="1px" bg="grey.200" my="2.4rem" />
										)}
									</>
								);
							})}
						</Grid>
					</Box>
				</Box>
			</Box>
			{showCoacheeList && (
				<AddCoachee
					defaultValue={{
						coachId: editCoachDetails?.coach?._id || editCoachDetails?.coach,
					}}
					addUserType={addUserType}
					usersList={newCoachesList?.filter((x: any) => x?.status === 1) || []}
					show={showCoacheeList}
					onClose={() => {
						setShowCoacheeList(false);
						setEditCoachDetails(null);
					}}
					params={params}
					onSubmit={(values: any) => {
						let params = values?.params;
						let oldList = codesList;
						let oldObj = codesList[selectedCodeIndex];

						if (addUserType === 'coachee') {
							oldObj = {
								...oldObj,
								coachee: values?.coachee?._id || values?.coacheeId || undefined,
								email: values?.email || '',
								firstName: values?.firstName || '',
								lastName: values?.lastName || '',
							};

							// Commented whecoach added error response cancel the popup up coach N/A coming MCP-1602
							// oldList[selectedCodeIndex] = {
							// 	...oldObj,
							// };

							let value = {
								...oldObj,
							};

							if (typeof value?.coachee === 'object') {
								value = {
									...value,
									coachee: value?.coachee?._id,
									sessionPackage: value?.sessionPackage?._id,
								};
							}

							userAssignCode(value?._id, value, 'coachee', () => {
								setShowCoacheeList(false);
							});
						} else {
							if (addUserType === 'coach') {
								oldObj = {
									...oldObj,
									coach:
										values?.coach?._id ||
										values?.coach ||
										values?.coachId ||
										undefined,
									isConnectionCreated: true,
								};
							}

							// Commented whecoach added error response cancel the popup up coach N/A coming MCP-1602
							// oldList[selectedCodeIndex] = {
							// 	...oldObj,
							// };

							let value = {
								...oldObj,
							};

							if (typeof value?.coach === 'object') {
								value = {
									coach: value?.coach?._id,
									sessionPackage: value?.sessionPackage?._id,
								};
							}
							if (typeof value?.sessionPackage === 'object') {
								value = {
									...value,
									sessionPackage: value?.sessionPackage?._id,
								};
							}
							userAssignCode(oldObj?._id, value, 'coach', () => {
								setShowCoacheeList(false);
								setEditCoachDetails(null);
							});
						}
					}}
				/>
			)}

			{selectUsersModal && (
				<SendEmail
					usersList={
						selectedCodeIndex !== null
							? codes?.codes?.[selectedCodeIndex]
								? [codes?.codes?.[selectedCodeIndex]]
								: []
							: codes?.codes?.filter((x: any) => x?.selected) || []
					}
					contactsList={currentOrganization?.contacts}
					show={selectUsersModal}
					onClose={() => {
						setSelectedCodeIndex(null);
						setSelectUsersModal(false);
						setComposeMailSingleMode(false);
					}}
					composeMailSingleMode={composeMailSingleMode}
					previewAttachement={previewAttachement}
					params={params}
					onSubmit={(values: any) => {
						let emailDatas: any = {};

						if (values?.contacts?.length > 0) {
							emailDatas.contacts = values?.contacts;
						}

						if (composeMailSingleMode && selectedCodeIndex !== null) {
							emailDatas.organizationVerticalCodes = [
								codesList?.[selectedCodeIndex]?._id,
							];
						} else {
							// emailDatas.organizationVerticalCodes =
							// 	values?.codes?.length > 0
							// 		? values?.codes?.map((x: any) => x?._id)
							// 		: [];
							emailDatas.organizationVerticalCodes = codesList
								?.filter((y: any) => y?.selected)
								.map((x: any) => x?._id);
						}

						if (values?.content) {
							emailDatas.content = values?.content;
						}

						if (values?.subject) {
							emailDatas.subject = values?.subject;
						}

						if (values?.coachees?.length > 0) {
							emailDatas.coachees = values?.coachees?.filter(
								(x: any) => x !== undefined && x !== null
							);
						}

						if (values?.customAttachment) {
							emailDatas.customAttachment = values?.customAttachment;
						}

						emailDatas.sendWelcomeKit = values?.sendWelcomeKit;

						emailDatas.organizationContacts = values?.contacts || [];

						if (values?.subject && values?.content) {
							codeSendEmail(
								{
									organization: values?.params?.id,
									organizationVertical: values?.params?.groupId,
									...emailDatas,
								},
								() => {
									message.success('Email sent successfully');
									setSelectUsersModal(false);
								}
							);
						} else {
							message.error('Subject & Content is required');
						}
					}}
				/>
			)}
			{showExtraCodes && (
				<GetExtraCodes
					show={showExtraCodes}
					onClose={() => {
						setExtraCodes(false);
					}}
					onSubmit={(values: any) => {
						if (values?.extraCode) {
							generateExtraCodes(
								params?.groupId,
								{ numberOfCodes: parseInt(values?.extraCode) },
								() => {
									getOrganizationGroupCodes({
										all: true,
										organizationVertical: params?.groupId,
									});
									getGroup(params?.groupId);
									setTimeout(() => {
										setExtraCodes(false);
									});
								}
							);
						} else {
							message.error('No of Codes is required');
						}
					}}
				/>
			)}
		</>
	);
};

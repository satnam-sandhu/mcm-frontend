import { FC, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
import { Form, Formik } from 'formik';

import { Box, Button, Grid, Text, Select, Icon } from 'atoms';
import { GooglePlaceSearch } from 'molecules';
import { FormSelect } from 'molecules/FormSelect';
import { FormInput } from 'molecules/FormInput';
import { Switch } from 'molecules/Switch';
import { PageFooter } from 'molecules/PageFooter';
import { useFormSubmitWithLoading } from 'hooks/useFormSubmitWithLoading';
import { TimeZones } from 'settings/timezones';
import { Error } from 'atoms/Error';
import { CloseCircleOutlined } from '@ant-design/icons';

import useUsers from './context/users';
import useSchools from '../Schools/context/schools';

interface PoolProps {
	defaultValue: any;
	onSubmit?: (values: any) => void | Promise<void>;
	footerShow?: (values: any) => void;
}

export const CreatePoolCoachForm: FC<PoolProps> = ({
	onSubmit,
	footerShow,
	defaultValue = null,
}: PoolProps) => {
	const validationSchema = {
		name: yup
			.string()
			.required('Name is required')
			.min(6, 'Name must be at least 6 characters')
			.max(30, 'Name must be at most 30 characters')
			.test('duplicate Name', 'Name must be unique', function (value: any) {
				return (
					initialValue._id ||
					!poolList?.pools?.find(
						(pool: any) => pool?.name?.toLowerCase() === value?.toLowerCase()
					)
				);
			}),
		description: yup
			.string()
			.notRequired()
			.min(1, 'Description must be at least 1 character')
			.max(10000, 'Description must be at most 10,000 characters'),
		type: yup.number().required('Please filter coach or select manually'),
		filter: yup
			.object()
			.test(
				'filter length validation',
				'Atleast 1 filter should be selected',
				function (value: any) {
					if (this.parent.type === 1) return true;
					return this.parent.type !== 1 && Object.keys(value).length > 0;
				}
			)
			.test(
				'filter content validation',
				'Filter selected should not be empty',
				function (value: any) {
					let flag = false;
					Object.keys(value)?.forEach((key: string) => {
						if (
							(Array.isArray(value[key]) && value[key]?.length == 0) ||
							(typeof value[key] === 'object' && Object.keys(value[key])?.length == 0)
						)
							flag = true;
					});
					return !flag;
				}
			)
			.test(
				'filter rating limit validation',
				'Rating should not be greater than 10',
				function (value: any) {
					if (value?.feedbackRating && value?.feedbackRating?.value > 10) return false;
					return true;
				}
			)
			.test(
				'filter expirence limit validation',
				'Years of Experience should not be empty',
				function (value: any) {
					if (value?.experienceInYears && !value?.experienceInYears?.value) return false;
					return true;
				}
			),
	};

	const [showFooter, setShowFooter]: any = useState(true);
	const [lastValue, setLastValue]: any = useState({});
	const [initialValue, setInitialValue]: any = useState({
		name: '',
		description: '',
		type: 0,
		filter: {},
		coaches: [],
	});
	const first = useRef<any>();
	first.current = true;

	const filters = [
		{ key: 'languages', name: 'Language' },
		{ key: 'location', name: 'City, State, Country' },
		{ key: 'isAdvancedCoach', name: 'Advance Coach' },
		{ key: 'timezone', name: 'Time Zone' },
		{ key: 'accrediation', name: 'Accreditation Level' },
		{ key: 'seniority', name: 'Seniority' }, //tag-type = 2
		{ key: 'schools', name: 'Training Provider' },
		{ key: 'industry', name: 'Industry' }, //tag-type = 3
		{ key: 'experienceInYears', name: 'Years of experience' },
		{ key: 'feedbackRating', name: 'Average feedback rating ' },
	];

	const {
		state: { poolList, optionList, poolCoaches, count },
		actions: { getPools, getOptions, getPoolCoaches, getPoolUserCount, resetCoachesCount },
	} = useUsers();

	const {
		state: { list: schoolList },
		actions: { fetchAllSchools },
	} = useSchools();

	useEffect(() => {
		getOptions();
		getPools({ all: true });
		fetchAllSchools({ all: true });
		getPoolCoaches({});
		resetCoachesCount();
	}, []);

	const updatedFooterVisibility = (state: boolean) => {
		setShowFooter(state);
		footerShow(!state);
	};

	useEffect(() => {
		if (defaultValue) {
			setInitialValue(defaultValue);
			getPoolUserCount(defaultValue.filter);
		}
	}, [defaultValue]);

	const { onSubmitHandler } = useFormSubmitWithLoading(onSubmit);

	return (
		<Formik
			initialValues={initialValue}
			onSubmit={(payload, actions) => {
				const users = payload?.coaches?.map((userId: any) =>
					poolCoaches.find((obj: any) => obj._id === userId)
				);
				payload.users = users;
				onSubmitHandler(payload);
				updatedFooterVisibility(false);
				setLastValue(JSON.stringify(payload));
				setTimeout(() => {
					actions.setSubmitting(false);
				}, 1000);
			}}
			validationSchema={yup.object().shape(validationSchema)}
			enableReinitialize
		>
			{({ values, setFieldValue, errors, isSubmitting }) => {
				if (!showFooter && JSON.stringify(values) !== lastValue) {
					updatedFooterVisibility(true);
				}
				return (
					<Form>
						<Grid
							gridTemplateColumns="100%"
							gridTemplateRows="auto auto"
							gridRowGap="8px"
							gridColumnGap="10px"
							p="32px"
						>
							<FormInput
								label="Pool Name"
								name="name"
								placeholder="Input content"
								autoComplete="off"
							/>
							<FormInput
								label="Description"
								name="description"
								placeholder=""
								type="textarea"
								showOptional={true}
								onChange={({ target: { value } }: any) => {
									setFieldValue('description', value);
								}}
							/>
							<Box bg="grey.200" height="1px" mb="1.4rem" />

							{values.type === 0 && (
								<>
									<Box
										display={{ sm: 'block', md: 'flex' }}
										justifyContent="center"
									>
										<Button
											mx="4px"
											variant="secondary"
											onClick={() => {
												setFieldValue('type', 2);
											}}
										>
											Add coach by filter
										</Button>
										<Button
											mx="4px"
											variant="secondary"
											onClick={() => {
												setFieldValue('type', 1);
											}}
										>
											Add coach manually
										</Button>
									</Box>
									<Box
										display={{ sm: 'block', md: 'flex' }}
										justifyContent="center"
									>
										{errors?.type && <Error text={errors?.type} mb="1.6rem" />}
									</Box>
								</>
							)}

							{values.type === 1 && (
								<>
									<Text
										fontSize="h4"
										lineHeight="h4"
										fontFamily="Archivo-Bold"
										mb="3rem"
									>
										Coaches
									</Text>
									<Select
										placeholder="Search"
										mode="multiple"
										defaultValue={defaultValue?.coaches}
										options={poolCoaches
											.filter((y: any) => y?.firstName)
											?.map((x: any) => ({
												key: x?._id,
												label: `${x?.firstName || ''} ${x?.lastName || ''}`,
												value: x?._id,
											}))}
										optionLabelProp="label"
										onChange={(val: any) => {
											setFieldValue('coaches', val);
										}}
									/>
								</>
							)}

							{values.type === 2 && (
								<>
									<Text
										fontSize="h4"
										lineHeight="h4"
										fontFamily="Archivo-Bold"
										mb="3rem"
									>
										Filters
									</Text>
									{filters.map((filter: any) => (
										<Box key={filter.key} mb="2rem">
											<Box
												display={{ sm: 'block', md: 'flex' }}
												justifyContent="space-between"
												alignItems="center"
												mb="1rem"
											>
												<Switch
													label={filter.name}
													defaultChecked={
														values.filter &&
														Object.keys(values.filter).includes(
															filter.key
														)
													}
													onChange={(checked: boolean) => {
														if (!checked) {
															if (
																filter.key == 'feedbackRating' ||
																filter.key == 'experienceInYears'
															) {
																setFieldValue(
																	`filter.${filter.key}`,
																	{}
																);
															} else {
																setFieldValue(
																	`filter.${filter.key}`,
																	[]
																);
															}
														} else {
															let newFilter = values?.filter;
															delete newFilter[filter.key];
															setFieldValue(`filter`, newFilter);
															getPoolUserCount(newFilter);
														}
													}}
													isHorizontal
												/>
												{values?.filter[filter.key] &&
													filter.key === 'languages' && (
														<FormSelect
															name="filter.languages"
															placeholder="Select Languages"
															mode="multiple"
															options={optionList?.languageOptions.map(
																(opt: any) => {
																	return {
																		label: opt?.label,
																		value: opt?._id,
																	};
																}
															)}
															onChangeCustom={(value) => {
																const payload: any = values.filter;
																payload[filter.key] = value;
																getPoolUserCount(payload);
															}}
														/>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'location' && (
														<Box width="100%" mt="8px">
															{values?.filter?.[filter.key]?.length >
																0 ||
															values?.filter?.[filter.key]?.city ? (
																<Box
																	border="1px solid #9ca3af"
																	minHeight="41px"
																	px="10px"
																	borderRadius="5px"
																	display="flex"
																	justifyContent="space-between"
																	alignItems="center"
																>
																	<Text>{`${
																		values?.filter[filter.key]
																			?.city
																	} ${
																		values?.filter[filter.key]
																			?.country
																	}`}</Text>
																	<CloseCircleOutlined
																		onClick={() => {
																			setFieldValue(
																				`filter.${filter.key}`,
																				[]
																			);
																		}}
																	/>
																</Box>
															) : (
																<GooglePlaceSearch
																	value={
																		values?.location ||
																		undefined
																	}
																	returnCallBack={(
																		value: any
																	) => {
																		if (
																			typeof value ===
																			'object'
																		) {
																			setFieldValue(
																				'filter.location',
																				{
																					city: value?.city,
																					country:
																						value?.country,
																				}
																			);
																			const payload: any =
																				values.filter;
																			payload[filter.key] = {
																				city: value?.city,
																				country:
																					value?.country,
																			};
																			getPoolUserCount(
																				payload
																			);
																		} else {
																			setFieldValue(
																				'filter.location',
																				{ city: value }
																			);
																			const payload: any =
																				values.filter;
																			payload[filter.key] = {
																				city: value?.city,
																			};
																			getPoolUserCount(
																				payload
																			);
																		}
																	}}
																/>
															)}
														</Box>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'isAdvancedCoach' && (
														<FormSelect
															name="filter.isAdvancedCoach"
															placeholder="Select Advance Coach"
															options={[
																{ label: 'Yes', value: 1 },
																{ label: 'No', value: 0 },
															]}
															onChangeCustom={(value) => {
																const payload: any = values.filter;
																payload[filter.key] = value;
																getPoolUserCount(payload);
															}}
														/>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'timezone' && (
														<FormSelect
															name="filter.timezone"
															placeholder="Select Timezone"
															mode="multiple"
															options={TimeZones}
															onChangeCustom={(value) => {
																const zones = value.map(
																	(zone: any) => {
																		return TimeZones.find(
																			(obj) =>
																				obj?.value == zone
																		);
																	}
																);
																setFieldValue(
																	'filter.timezone',
																	zones
																);
																const payload: any = values.filter;
																payload[filter.key] = zones;
																getPoolUserCount(payload);
															}}
														/>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'accrediation' && (
														<FormSelect
															name="filter.accrediation"
															placeholder="Select Accreditation Level"
															mode="multiple"
															options={[
																{ label: 'EMCC', value: 0 },
																{ label: 'ICF', value: 1 },
																{ label: 'AC', value: 2 },
															]}
															onChangeCustom={(value) => {
																const payload: any = values.filter;
																payload[filter.key] = value;
																getPoolUserCount(payload);
															}}
														/>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'seniority' && (
														<FormSelect
															name="filter.seniority"
															placeholder="Select Seniority"
															mode="multiple"
															options={optionList?.seniorityOptions?.map(
																(opt: any) => {
																	return {
																		label: opt?.name,
																		value: opt?._id,
																	};
																}
															)}
															onChangeCustom={(value) => {
																const payload: any = values.filter;
																payload[filter.key] = value;
																getPoolUserCount(payload);
															}}
														/>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'schools' && (
														<FormSelect
															name="filter.schools"
															placeholder="Select Training Provider"
															mode="multiple"
															options={schoolList?.schools?.map(
																(opt: any) => {
																	return {
																		label: opt?.name,
																		value: opt?._id,
																	};
																}
															)}
															onChangeCustom={(value) => {
																const payload: any = values.filter;
																payload[filter.key] = value;
																getPoolUserCount(payload);
															}}
														/>
													)}
												{values?.filter[filter.key] &&
													filter.key === 'industry' && (
														<FormSelect
															name="filter.industry"
															placeholder="Select Industry"
															mode="multiple"
															options={optionList?.industryOptions?.map(
																(opt: any) => {
																	return {
																		label: opt?.name,
																		value: opt?._id,
																	};
																}
															)}
															onChangeCustom={(value) => {
																const payload: any = values.filter;
																payload[filter.key] = value;
																getPoolUserCount(payload);
															}}
														/>
													)}{' '}
												{values?.filter[filter.key] &&
													filter.key === 'experienceInYears' && (
														<Box
															width="100%"
															display={{ md: 'flex', xs: 'block' }}
															alignItems="center"
															justifyContent="space-between"
														>
															<FormSelect
																name="filter.experienceInYears.condition"
																placeholder="Select Operator"
																defaultValue="lt"
																onChange={(value) => {
																	setFieldValue(
																		'filter.experienceInYears.condition',
																		value
																	);
																}}
																options={[
																	{
																		label: 'Less than',
																		value: '<',
																	},
																	{
																		label: 'Less than or equal to ',
																		value: '<=',
																	},
																	{
																		label: 'Greater than',
																		value: '>',
																	},
																	{
																		label: 'Greater than or equal to',
																		value: '>=',
																	},
																]}
															/>
															<FormInput
																ml={{ md: '8px', xs: 0 }}
																name="filter.experienceInYears.value"
																placeholder="Experience in years"
																onChange={(e) => {
																	let obj =
																		values?.filter[filter.key];
																	obj.value = +e.target.value;

																	setFieldValue(
																		'filter.experienceInYears.value',
																		+e.target.value
																	);
																	const payload: any =
																		values.filter;
																	payload[filter.key] = obj;
																	getPoolUserCount(payload);
																}}
															/>
														</Box>
													)}{' '}
												{values?.filter[filter.key] &&
													filter.key === 'feedbackRating' && (
														<Box
															width="100%"
															display={{ md: 'flex', xs: 'block' }}
															alignItems="center"
															justifyContent="space-between"
														>
															<FormSelect
																name="filter.feedbackRating.condition"
																placeholder="Select Operator"
																defaultValue="lt"
																onChange={(value) => {
																	setFieldValue(
																		'filter.feedbackRating.condition',
																		value
																	);
																}}
																options={[
																	{
																		label: 'Less than',
																		value: '<',
																	},
																	{
																		label: 'Less than or equal to ',
																		value: '<=',
																	},
																	{
																		label: 'Greater than',
																		value: '>',
																	},
																	{
																		label: 'Greater than or equal to',
																		value: '>=',
																	},
																]}
															/>
															<FormInput
																ml={{ md: '8px', xs: 0 }}
																name="filter.feedbackRating.value"
																placeholder="Rating Value"
																onChange={(e) => {
																	let obj =
																		values?.filter[filter.key];
																	obj.value = e.target.value;
																	setFieldValue(
																		'filter.feedbackRating.value',
																		e.target.value
																	);
																	const payload: any =
																		values.filter;
																	payload[filter.key] = obj;
																	getPoolUserCount(payload);
																}}
															/>
														</Box>
													)}
											</Box>
											{values?.filter[filter.key] && (
												<Text>
													{count[
														`coachesOn${
															filter?.key?.charAt(0).toUpperCase() +
															filter?.key?.slice(1)
														}`
													] || 0}{' '}
													coaches
												</Text>
											)}
										</Box>
									))}
									{errors?.filter && <Error text={errors?.filter} mb="1.6rem" />}
								</>
							)}
						</Grid>
						{showFooter && (
							<PageFooter isForm={true}>
								<Button px="30px" type="submit" disabled={isSubmitting}>
									Apply
								</Button>
								<Link to="/admin/users/pool-of-coaches">
									<Button variant="secondary" px="30px">
										Cancel
									</Button>
								</Link>
							</PageFooter>
						)}
					</Form>
				);
			}}
		</Formik>
	);
};

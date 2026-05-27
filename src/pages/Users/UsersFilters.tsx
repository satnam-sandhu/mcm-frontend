import { Box, Flex, Text } from 'atoms';
import { Form, Formik } from 'formik';
import { PageFooter, SearchBar } from 'molecules';
import { FormSelect } from 'molecules/FormSelect';
import React, { useEffect, useState } from 'react';

import useOrganizations from '../Organizations/context/organizations';
import useSchools from '../Schools/context/schools';
import { EnumToArrayNames, CONNECTION_STATUS } from 'typings/enums/users';
import { CONNECTION_STATUS_UI, COACH_PROFILE_STATUS } from 'typings/enums/users';
interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	tab: string;
}

export const UsersFilters: React.FC<FilterProps> = ({
	onClose,
	onFilter,
	initialValues,
	tab,
}: FilterProps) => {
	const {
		state: { list: schoolsList },
		actions: { fetchAllSchools },
	} = useSchools();

	const {
		state: { list: organizationsList, currentGroup },
		actions: { fetchOrganizations, getAllGroups },
	} = useOrganizations();

	useEffect(() => {
		fetchAllSchools({ all: true });
		if (tab === 'poolOfCoaches' || tab === 'coachee') {
			fetchOrganizations({ list: true, limit: 1000 });
			getAllGroups();
		}
	}, []);

	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);

	let showOptions = [1, 2, 7, 10, 12];
	let optionsList = EnumToArrayNames(CONNECTION_STATUS);
	optionsList = optionsList?.filter((x: any) => showOptions.includes(x?.value));
	optionsList = [{ label: 'All', value: 'all' }, ...optionsList];

	return (
		<Box width="300px" paddingX="20px">
			<Formik
				initialValues={{
					...initialValues,
					isAdvancedCoach:
						initialValues?.isAdvancedCoach !== undefined
							? initialValues?.isAdvancedCoach
							: undefined,
					schools:
						initialValues?.schools !== undefined &&
							initialValues?.schools !== '' &&
							typeof initialValues?.schools === 'string'
							? initialValues?.schools?.split(',')
							: initialValues?.schools || undefined,
					organizationVerticals:
						initialValues?.organizationVerticals !== undefined &&
							initialValues?.organizationVerticals !== '' &&
							typeof initialValues?.organizationVerticals === 'string'
							? initialValues?.organizationVerticals?.split(',')
							: initialValues?.organizationVerticals || undefined,
					organizations:
						initialValues?.organizations !== undefined &&
							initialValues?.organizations !== '' &&
							typeof initialValues?.organizations === 'string'
							? initialValues?.organizations?.split(',')
							: initialValues?.organizations || undefined,
				}}
				onSubmit={(values) => {
					//onFilter(values);
				}}
				enableReinitialize
			>
				{() => (
					<Form>
						<PageFooter>
							{visible && (
								<>
									<SearchBar
										placeholder="Filter users"
										onSearch={(e) => {
											if (onFilter) onFilter({ q: e });
										}}
									></SearchBar>
									{tab === 'poolOfCoaches' && (
										<Box
											marginLeft={'auto'}
											style={{ gap: '10px' }}
											mt={{ xs: '1rem', md: 'unset' }}
											display={{ xs: 'block', sm: 'flex' }}
										>
											{organizationsList?.organizations?.length > 0 && (
												<Box width={{ xs: '100%', md: '200px' }}>
													<FormSelect
														name="organizations"
														placeholder="Select Organisation"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														allowClear={true}
														mode="multiple"
														optionLabelProp="label"
														options={
															organizationsList?.organizations?.map(
																(x: any, key: any) => ({
																	label: x?.name,
																	value: x?._id,
																})
															) || []
														}
														mb="0"
														onChangeCustom={(val) => {
															if (val && onFilter) {
																onFilter({ organizations: val });
															} else if (onFilter)
																onFilter({
																	organizations: undefined,
																});
														}}
													/>
												</Box>
											)}
											{schoolsList?.schools?.length > 0 && (
												<Box
													width={{ xs: '100%', md: '200px' }}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<FormSelect
														name="schools"
														placeholder="Select a school"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														allowClear={true}
														optionLabelProp="label"
														options={
															schoolsList?.schools?.map(
																(x: any, key: any) => ({
																	label: x?.name,
																	value: x?._id,
																})
															) || []
														}
														mb="0"
														mode="multiple"
														onChangeCustom={(val) => {
															if (val && onFilter)
																onFilter({ schools: val });
															else if (onFilter)
																onFilter({ schools: undefined });
														}}
													/>
												</Box>
											)}
											{currentGroup?.length > 0 && (
												<Box
													width={{ xs: '100%', md: '200px' }}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<FormSelect
														name="organizationVerticals"
														placeholder="Select a group"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														mode="multiple"
														allowClear={true}
														optionLabelProp="label"
														options={
															currentGroup?.map(
																(x: any, key: any) => ({
																	label: x?.name,
																	value: x?._id,
																})
															) || []
														}
														mb="0"
														onChangeCustom={(val) => {
															if (val && onFilter)
																onFilter({
																	organizationVerticals: val,
																});
															else if (onFilter)
																onFilter({
																	organizationVerticals:
																		undefined,
																});
														}}
													/>
												</Box>
											)}
										</Box>
									)}
									{(tab === 'coache' || tab === 'nonMatchingCoaches') && (
										<Box
											marginLeft={'auto'}
											style={{ gap: '10px' }}
											mt={{ xs: '1rem', md: 'unset' }}
											display={{ xs: 'block', sm: 'flex' }}
										>
											{tab === 'coache' && (
												<>
													<Box width={{ xs: '100%', md: '200px' }}>
														<FormSelect
															name="isAdvancedCoach"
															placeholder="Advance Coach"
															className="userFilter"
															placement="topRight"
															optionLabelProp="label"
															labelHide={true}
															allowClear={true}
															options={[
																{ label: 'Yes', value: 'yes' },
																{ label: 'No', value: 'no' },
															]}
															mb="0"
															onChangeCustom={(val) => {
																if (val && onFilter) {
																	onFilter({
																		isAdvancedCoach: val,
																	});
																} else if (onFilter)
																	onFilter({
																		isAdvancedCoach: undefined,
																	});
															}}
														/>
													</Box>

													<Box
														width={{ xs: '100%', md: '200px' }}
														mt={{ xs: '1rem', md: 'unset' }}
													>
														<FormSelect
															name="availability"
															placeholder="Availability"
															className="userFilter"
															placement="topRight"
															optionLabelProp="label"
															labelHide={true}
															allowClear={true}
															options={[
																{ label: 'Yes', value: 'yes' },
																{ label: 'No', value: 'no' },
															]}
															mb="0"
															onChangeCustom={(val) => {
																if (val && onFilter) {
																	onFilter({ availability: val });
																} else if (onFilter)
																	onFilter({
																		availability: undefined,
																	});
															}}
														/>
													</Box>
												</>
											)}

											{schoolsList?.schools?.length > 0 && (
												<>
												<Box
													width={{ xs: '100%', md: '200px' }}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<FormSelect
														name="schools"
														placeholder="Select a school"
														className="userFilter"
														placement="topRight"
														optionLabelProp="label"
														labelHide={true}
														allowClear={true}
														options={
															schoolsList?.schools?.map(
																(x: any, key: any) => ({
																	label: x?.name,
																	value: x?._id,
																})
															) || []
														}
														mb="0"
														maxTagCount="responsive"
														mode="multiple"
														onChangeCustom={(val) => {
															if (val && onFilter)
																onFilter({ schools: val });
															else if (onFilter)
																onFilter({
																	schools: undefined,
																});
														}}
													/>
												</Box>
												<Box 											
													width={{ xs: '100%', md: '200px' }}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<FormSelect
														name="Status"
														placeholder="Status"
														label="Status"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														optionLabelProp="label"
														options={
															Array.from(
																new Map(
																	Object.entries(COACH_PROFILE_STATUS).map(([key, label]) => [label, { value: label, label }])
																).values()
															)
														}
														mb="0"
														onChangeCustom={(val) => {
															if (val && onFilter) onFilter({ status: val });
															else if (onFilter) onFilter({ status: undefined });
														}}
													/>
												</Box>
											</>
											)}
											{/* {
												<Box
													width={{ xs: '100%', md: '200px' }}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<FormSelect
														name="connectionType"
														placeholder="Connection type"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														allowClear={true}
														optionLabelProp="label"
														options={[
															{ label: 'Matched', value: 'matched' },
															{ label: 'Invited', value: 'invited' },
														]}
														mb="0"
														onChangeCustom={(val) => {
															if (val && onFilter)
																onFilter({ connectionType: val });
															else if (onFilter)
																onFilter({
																	connectionType: undefined,
																});
														}}
													/>
												</Box>
											} */}
										</Box>
									)}
									{tab === 'coachee' && (
										<Box
											marginLeft={'auto'}
											style={{ gap: '10px' }}
											mt={{ xs: '1rem', md: 'unset' }}
											display={{ xs: 'block', sm: 'flex' }}
										>
											{/* Connection Status Filter */}
											<Box width={{ xs: '100%', md: '200px' }}>
												<FormSelect
													name="connectionStatus"
													placeholder="Connection status"
													label="Connection Status"
													className="userFilter"
													placement="topRight"
													labelHide={true}
													optionLabelProp="label"
													options={
														Array.from(
															new Map(
																Object.entries(CONNECTION_STATUS_UI).map(([key, label]) => [label, { value: label, label }])
															).values()
														)
													}
													mb="0"
													onChangeCustom={(val) => {
														if (val && onFilter) onFilter({ connectionStatus: val });
														else if (onFilter) onFilter({ connectionStatus: undefined });
													}}
												/>
											</Box>
											{currentGroup?.length > 0 && (
												<Box width={{ xs: '100%', md: '200px' }}>
													<FormSelect
														name="organizationVerticals"
														placeholder="Group"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														mode="multiple"
														allowClear={true}
														optionLabelProp="label"
														options={
															currentGroup?.map(
																(x: any, key: any) => ({
																	label: x?.name,
																	value: x?._id,
																})
															) || []
														}
														mb="0"
														onChangeCustom={(val) => {
															if (val && onFilter)
																onFilter({
																	organizationVerticals: val,
																});
															else if (onFilter)
																onFilter({
																	organizationVerticals:
																		undefined,
																});
														}}
													/>
												</Box>
											)}
											{organizationsList?.organizations?.length > 0 && (
												<Box
													width={{ xs: '100%', md: '200px' }}
													mt={{ xs: '1rem', sm: 'unset' }}
												>
													<FormSelect
														name="organizations"
														placeholder="Organisation"
														className="userFilter"
														placement="topRight"
														labelHide={true}
														allowClear={true}
														mode="multiple"
														optionLabelProp="label"
														options={
															organizationsList?.organizations?.map(
																(x: any, key: any) => ({
																	label: x?.name,
																	value: x?._id,
																})
															) || []
														}
														mb="0"
														onChangeCustom={(val) => {
															if (val && onFilter) {
																onFilter({ organizations: val });
															} else if (onFilter)
																onFilter({
																	organizations: undefined,
																});
														}}
													/>
												</Box>
											)}
										</Box>
									)}
								</>
							)}
							<Text
								mt={{ xs: '1rem', md: 'unset' }}
								display={{ xd: 'block', md: 'none' }}
								cursor="pointer"
								onClick={() => {
									setVisible(!visible);
								}}
							>
								{visible ? 'Hide' : 'Show'} Filter
							</Text>
						</PageFooter>
					</Form>
				)}
			</Formik>
		</Box>
	);
};

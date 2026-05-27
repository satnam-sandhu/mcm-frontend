import React, { useEffect, useState } from 'react';
import { Form, Formik } from 'formik';

import { Box, Text } from 'atoms';
import { PageFooter, SearchBar, FormSelect } from 'molecules';
import useOrganizations from '../Organizations/context/organizations';
import { CODE_REDEEM_STATUS, EnumToArrayNames } from 'typings/enums/users';

interface FilterProps {
	initialValues?: any;
	onFilter?: (values: any) => void;
	onClose?: () => void;
	tableLoading: boolean;
}

export const CodesFilters: React.FC<FilterProps> = ({
	onFilter,
	initialValues,
	tableLoading,
}: FilterProps) => {
	const {
		state: { list: organizationsList, currentGroup, sessionPackages },
		actions: { fetchOrganizations, getAllGroups, clearAllLocalGroups, getSessionPackages },
	} = useOrganizations();

	useEffect(() => {
		fetchOrganizations({ list: true, limit: 1000 });
		getSessionPackages();
	}, []);

	useEffect(() => {
		if (initialValues?.organization) {
			getAllGroups({ organization: initialValues?.organization });
		}
	}, []);

	const [visible, setVisible] = useState(window?.screen?.width < 700 ? false : true);

	return (
		<Box width="300px" paddingX="20px">
			<Formik
				initialValues={{
					...initialValues,
					statuses:
						initialValues?.statuses !== undefined &&
						initialValues?.statuses !== '' &&
						typeof initialValues?.statuses === 'string'
							? initialValues?.statuses?.split(',')
							: undefined,
					organization:
						initialValues?.organization !== undefined &&
						initialValues?.organization !== '' &&
						typeof initialValues?.organization === 'string'
							? initialValues?.organization?.split(',')
							: initialValues?.organization || undefined,
				}}
				onSubmit={() => {}}
				enableReinitialize
			>
				{({ values }) => (
					<Form>
						<PageFooter>
							{visible && (
								<>
									<SearchBar
										placeholder="Filter users/codes"
										onSearch={(e) => {
											if (onFilter) onFilter({ q: e });
										}}
										disabled={tableLoading}
									></SearchBar>

									<Box
										marginLeft={'auto'}
										style={{ gap: '10px' }}
										mt={{ xs: '1rem', md: 'unset' }}
										display={{ xs: 'block', sm: 'flex' }}
									>
										<Box
											width={{ xs: '100%', md: '250px' }}
											mt={{ xs: '1rem', sm: 'unset' }}
										>
											<FormSelect
												name="sessionPackage"
												placeholder="Select Session Package"
												className="userFilter"
												placement="topRight"
												labelHide={true}
												allowClear={true}
												//mode="multiple"
												optionLabelProp="label"
												options={
													sessionPackages?.map((x: any, key: any) => ({
														label: x?.label,
														value: x?._id,
													})) || []
												}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) {
														onFilter({ sessionPackage: val });
													} else if (onFilter)
														onFilter({ sessionPackage: undefined });
												}}
												disabled={tableLoading}
											/>
										</Box>
										{organizationsList?.organizations?.length > 0 && (
											<Box
												width={{ xs: '100%', md: '200px' }}
												mt={{ xs: '1rem', sm: 'unset' }}
											>
												<FormSelect
													name="organization"
													placeholder="Select Organisation"
													className="userFilter"
													placement="topRight"
													labelHide={true}
													allowClear={true}
													//mode="multiple"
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
														getAllGroups({ organization: val });
														if (val && onFilter) {
															onFilter({
																organization: val,
																organizationVertical: undefined,
															});
														} else if (onFilter) {
															onFilter({
																organization: undefined,
																organizationVertical: undefined,
															});
															clearAllLocalGroups();
														}
													}}
													onClear={() => {
														clearAllLocalGroups();
													}}
													disabled={tableLoading}
												/>
											</Box>
										)}

										{currentGroup?.length > 0 && (
											<Box
												width={{ xs: '100%', md: '200px' }}
												mt={{ xs: '1rem', sm: 'unset' }}
											>
												<FormSelect
													name="organizationVertical"
													placeholder="Select a group"
													className="userFilter"
													placement="topRight"
													labelHide={true}
													//mode="multiple"
													allowClear={true}
													optionLabelProp="label"
													options={
														currentGroup?.map((x: any, key: any) => ({
															label: x?.name,
															value: x?._id,
														})) || []
													}
													mb="0"
													onChangeCustom={(val) => {
														if (val && onFilter)
															onFilter({
																organizationVertical: val,
															});
														else if (onFilter)
															onFilter({
																organizationVertical: undefined,
															});
													}}
													disabled={tableLoading}
												/>
											</Box>
										)}

										<Box
											width={{ xs: '100%', md: '250px' }}
											mt={{ xs: '1rem', sm: 'unset' }}
										>
											<FormSelect
												name="statuses"
												placeholder="Select Code Status"
												className="userFilter"
												placement="topRight"
												labelHide={true}
												allowClear={true}
												//mode="multiple"
												optionLabelProp="label"
												options={EnumToArrayNames(CODE_REDEEM_STATUS)?.map(
													(x: any) =>
														(x = {
															...x,
															label:
																x?.value ===
																CODE_REDEEM_STATUS.NOT_REDEEMED
																	? 'Not reedemed'
																	: 'Redeemed',
														})
												)}
												mb="0"
												onChangeCustom={(val) => {
													if (val && onFilter) {
														onFilter({ statuses: val });
													} else if (onFilter)
														onFilter({ statuses: undefined });
												}}
												disabled={tableLoading}
											/>
										</Box>
									</Box>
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

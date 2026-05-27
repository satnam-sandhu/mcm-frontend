import { LoadingOutlined } from '@ant-design/icons';
import { Dropdown, Table } from 'antd';
import { Box, Button, Flex, Icon, Text } from 'atoms';
import _ from 'lodash';
import { AskConfirmation, PageFooter, PageHeader } from 'molecules';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Link } from 'react-router-dom';
import useUsers from '../context/users';

const accrediation = ['EMCC', 'ICF', 'AC'];
const columns = [
	{
		title: 'User Name',
		dataIndex: 'firstName',
		key: 'firstName',
		sorter: (a: any, b: any) => a.firstName.localeCompare(b.firstName),
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text textTransform="capitalize">
				{item?.firstName || ' '} {item?.lastName || ' '}
			</Text>
		),
	},
	{
		title: 'Active Connections',
		dataIndex: 'preference.coach.activeConnections',
		key: 'preference.coach.activeConnections',
		// sorter: (a:any, b:any) => (a?.preference?.coach?.activeConnections || 0) - (b?.preference?.coach?.activeConnections || 0),
		sort: false,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>{item?.preference?.coach?.activeConnections || '0'}</Text>
		),
	},
	{
		title: 'Availability',
		dataIndex: 'preference.coach.capacity',
		key: 'preference.coach.capacity',
		// sorter: (a:any, b:any) => (a?.preference?.coach?.capacity || 0) - (b?.preference?.coach?.capacity || 0),
		sort: false,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{item?.preference?.coach?.capacity - item?.preference?.coach?.activeConnections ||
					'0'}
			</Text>
		),
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		// sorter: (a:any, b:any) => a.status - b.status,
		sort: false,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>{item?.status == 1 ? 'Active' : 'Inactive' || 'N/A'}</Text>
		),
	},
	{
		title: 'Coachee',
		dataIndex: 'coachees',
		key: 'coachees',
		// sorter: (a:any, b:any) => a.coachee.firstName.toLowerCase().localeCompare(b.coachee.firstName.toLowerCase()),
		sort: false,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<>
				{item?.coachees
					?.filter((coachee: any) => coachee?.organizationName)
					?.map((coachee: any) => (
						<Text>{`${coachee?.firstName} ${coachee?.lastName}`}</Text>
					))}
			</>
		),
	},
	{
		title: 'Organisation',
		dataIndex: 'coachees',
		key: 'coachees',
		// sorter: (a:any, b:any) => a.coachee.organization && b.coachee.organization && a.coachee.organization.name.localeCompare(b.coachee.organization.name),
		sort: false,
		ellipsis: true,
		render: (_i: any, item: any) => (
			<>
				{item?.coachees
					?.filter((coachee: any) => coachee?.organizationName)
					?.map((coachee: any) => (
						<Text>{`${coachee?.organizationName || '-'}`}</Text>
					))}
			</>
		),
	},
];

export const PoolDetail = () => {
	const {
		state: { currentPool: pool, poolCoaches },
		actions: { getOnePool, getPoolCoaches, updatePoolOfCoaches, deletePool },
	} = useUsers();

	const { id }: any = useParams();
	const navigate = useNavigate();
	const [loading, setLoading]: any = useState(true);
	const [currentPool, setCurrentPool]: any = useState(null);
	const [showFooter, setShowFooter]: any = useState(false);
	const [newUsers, setNewUsers]: any = useState([]);
	const [filter, setFilter]: any = useState({});
	const [isRefreshed, setIsRefreshed]: any = useState(false);
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);

	useEffect(() => {
		getOnePool(id);
	}, []);

	useEffect(() => {
		setCurrentPool(pool);
	}, [pool]);

	useEffect(() => {
		if (isRefreshed) {
			setNewUsers(poolCoaches);
			setLoading(false);
		}
	}, [isRefreshed, poolCoaches]);

	const getNewUsers = () => {
		let newFilters = {};
		Object.entries(currentPool?.filters)?.forEach((obj: any) => {
			if (Array.isArray(obj[1]) && obj[1]?.length > 0) {
				newFilters[obj[0]] = obj[1]?.map((value) => value._id);
			}
		});
		setFilter(newFilters);
		getPoolCoaches(newFilters);
		setIsRefreshed(true);
		setLoading(true);
		setShowFooter(true);
	};

	const updatePool = () => {
		const tempPayload = {
			name: currentPool?.name,
			description: currentPool?.description,
			coaches: newUsers?.map((obj: any) => obj._id),
			filters: filter,
			type: currentPool?.type,
		};
		updatePoolOfCoaches(currentPool._id, tempPayload);
		navigate('/admin/users/pool-of-coaches');
	};
	useEffect(() => {
		if (currentPool) {
			setLoading(false);
			setNewUsers(currentPool?.coaches);
		}
	}, [currentPool]);

	const removeCoach = () => {
		const tempPoolCoaches = { ...currentPool };
		tempPoolCoaches.coaches = currentPool?.coaches?.filter(
			(ch: any) => !selectedRow?.includes(ch?._id)
		);
		setFilter(tempPoolCoaches?.filters);
		setNewUsers(tempPoolCoaches?.coaches || []);
		setShowFooter(true);
	};

	return (
		<>
			{!loading ? (
				<>
					<PageHeader title={`${currentPool.name}`} pl="10px">
						<Box
							display="flex"
							flexDirection={{
								md: 'row',
								xs: 'column',
							}}
							width={{
								md: 'unset',
								xs: '100%',
							}}
						>
							<Link to={`/admin/users/pool-of-coaches/edit/${id}`}>
								<Button
									width={{ md: 'unset', xs: '100%' }}
									variant="secondary"
									mr={{ md: '8px', xs: 0 }}
									mb={{ xs: '8px', md: 0 }}
								>
									Edit
								</Button>
							</Link>
							<Button
								width={{ md: 'unset', xs: '100%' }}
								onClick={() => {
									setAskDeleteConfirmation(true);
								}}
							>
								{' '}
								Deactivate{' '}
							</Button>
						</Box>
					</PageHeader>
					<Box
						width={{ xs: '100%', md: '80%', lg: '60%' }}
						p="32px"
						mb="32px"
						bg="#ffffff"
					>
						<Text as="h2" fontWeight="700" mb="1rem">
							Description
						</Text>
						<Text as="p" mb="2rem">
							{currentPool.description || 'N/A'}
						</Text>
						<Text as="h3" fontWeight="700" mb="1rem">
							Filter
						</Text>
						<Box display="flex" flexWrap="wrap">
							{currentPool?.type == 2 ? (
								Object.entries(currentPool?.filters)
									?.filter(
										(filter: any) =>
											(Array.isArray(filter[1]) && filter[1]?.length > 0) ||
											(typeof filter[1] === 'object' &&
												Object.keys(filter[1])?.length > 1)
									)
									?.map((filter: any, idx: number) => {
										let items: any;
										if (filter[0] == 'accrediation') {
											items = filter[1]?.map((value: any) => {
												return {
													key: value,
													label: accrediation[value],
												};
											});
										} else if (filter[0] == 'location') {
											items = [
												{
													key: 1,
													label: `${filter?.[1]?.country}, ${filter?.[1]?.city}`,
												},
											];
										} else if (Array.isArray(filter[1])) {
											items = filter[1]?.map((value: any) => {
												return {
													key: value._id,
													label: value?.label || value?.name,
												};
											});
										} else {
											items = [
												{
													key: 1,
													label: `${filter[1].condition} ${filter[1].value}`,
												},
											];
										}
										return (
											<Box p="0 1rem 1rem 0" key={idx}>
												<Dropdown menu={{ items }}>
													<Button
														p="4px 16px"
														minWidth="120px"
														borderRadius="40px"
														bg="#E5E7EB"
														variant="transparent"
														color="#000"
													>
														<Flex justifyContent="space-between">
															<Text mr="16px">
																{_.startCase(filter[0])}
															</Text>
															<Icon
																name="ChevronDown"
																stroke="#000"
																width="10px"
															/>
														</Flex>
													</Button>
												</Dropdown>
											</Box>
										);
									})
							) : (
								<Text>N/A</Text>
							)}
						</Box>
					</Box>
					<Box mb="80px" id="coachList">
						<Box
							display={{ xs: 'block', md: 'flex' }}
							alignItems="center"
							justifyContent="space-between"
						>
							<Box>
								<Flex alignItems="center" mb="2rem">
									<Text fontSize="h4" lineHeight="h4" fontFamily="Archivo-Bold">
										Coaches
									</Text>
									{currentPool?.type !== 1 && (
										<Button
											ml="8px"
											borderRadius="50%"
											width="35px !important"
											height="35px !important"
											display="flex"
											p="0"
											alignItems="center"
											justifyContent="center"
											onClick={getNewUsers}
										>
											<Icon name="refresh" width="20px" height="20px" />
										</Button>
									)}
								</Flex>
								<Text mb="3rem">{newUsers?.length} coaches</Text>
							</Box>
							{selectedRow && selectedRow?.length > 0 && (
								<Box
									display={{ xs: 'block', md: 'flex' }}
									alignItems="center"
									justifyContent="space-between"
								>
									<Button
										variant="secondary"
										onClick={() => {
											setSelectedRows([]);
										}}
									>
										Cancel
									</Button>
									<Button
										variant="primary"
										ml={{ xs: '0px', sm: '4px' }}
										onClick={removeCoach}
									>
										Delete
									</Button>
								</Box>
							)}
						</Box>
						<Table
							dataSource={newUsers || []}
							columns={columns}
							rowSelection={{
								selectedRowKeys: selectedRow,
								onChange: (key) => {
									setSelectedRows(key);
								},
							}}
							rowKey="_id"
						/>
					</Box>
					{showFooter && (
						<PageFooter isForm={true}>
							<Button px="30px" onClick={updatePool}>
								Save
							</Button>
							<Link to="/admin/users/pool-of-coaches">
								<Button variant="secondary" px="30px">
									Cancel
								</Button>
							</Link>
						</PageFooter>
					)}
				</>
			) : (
				<Box
					height="calc(100vh - 233px)"
					borderRadius="5px"
					border="2px dashed #9CA3AF"
					display="flex"
					alignItems="center"
					justifyContent="center"
				>
					<Box textAlign="center">
						<Box>
							<LoadingOutlined />
						</Box>
						<Text as="span" fontSize="20px" fontFamily="medium" marginTop="24px">
							Loading...
						</Text>
					</Box>
				</Box>
			)}
			<AskConfirmation
				title={'Deactivate Pool ?'}
				message={<Text>Are you sure you wish to deactivate this pool of Coaches?.</Text>}
				visible={askDeleteConfirmation}
				onClose={() => {
					setAskDeleteConfirmation(false);
				}}
				onOk={() => {
					deletePool(id);
					setAskDeleteConfirmation(false);
					navigate(`/admin/users/pool-of-coaches`);
				}}
				onOkText={'Deactivate'}
			/>
		</>
	);
};

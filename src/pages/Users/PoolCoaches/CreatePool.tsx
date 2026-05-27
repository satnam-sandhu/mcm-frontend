import { Table, message } from 'antd';
import { Box, Button, Flex, Icon, Text } from 'atoms';
import { PageFooter, PageHeader } from 'molecules';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Link } from 'react-router-dom';
import { CreatePoolCoachForm } from '../CreatePoolCoachForm';

import useUsers from '../context/users';

const columns = [
	{
		title: 'User Name',
		dataIndex: 'firstName',
		key: 'firstName',
		sorter: (a: any, b: any) => a.firstName.localeCompare(b.firstName),
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>
				{item?.firstName || ' '} {item?.lastName || ' '}
			</Text>
		),
	},
	{
		title: 'Active Connections',
		dataIndex: 'preference.coach.activeConnections',
		key: 'preference.coach.activeConnections',
		sorter: (a: any, b: any) =>
			(a?.preference?.coach?.activeConnections || 0) -
			(b?.preference?.coach?.activeConnections || 0),
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>{item?.preference?.coach?.activeConnections || '0'}</Text>
		),
	},
	{
		title: 'Capacity',
		dataIndex: 'preference.coach.capacity',
		key: 'preference.coach.capacity',
		sorter: (a: any, b: any) =>
			(a?.preference?.coach?.capacity || 0) - (b?.preference?.coach?.capacity || 0),
		ellipsis: true,
		render: (_i: any, item: any) => <Text>{item?.preference?.coach?.capacity || '0'}</Text>,
	},
	{
		title: 'Status',
		dataIndex: 'status',
		key: 'status',
		sorter: (a: any, b: any) => a.status.localeCompare(b.status),
		ellipsis: true,
		render: (_i: any, item: any) => (
			<Text>{item?.status == 1 ? 'Active' : 'Inactive' || 'N/A'}</Text>
		),
	},
];

export const CreatePool = () => {
	const [edit, setEdit]: [boolean, any] = useState(false);
	const [tempUsers, setTempUsers]: any = useState(null);
	const [showCoaches, setShowCoaches]: any = useState(false);
	const [loading, setLoading]: any = useState(false);
	const [payload, setPayload]: any = useState({});
	// const [filter, setFilter]:any = useState([])
	const [defaultValue, setDefaultValue]: any = useState(null);
	const [selectedRow, setSelectedRows]: [any[], any] = useState([]);
	const [footer, setFooter]: any = useState(false);

	const {
		state: { currentPool, poolCoaches },
		actions: {
			getPoolCoaches,
			resetPoolOfCoaches,
			createPoolOfCoaches,
			updatePoolOfCoaches,
			getOnePool,
		},
	} = useUsers();

	const { id }: any = useParams();
	const navigate = useNavigate();

	const onFilterSubmit = (payload: any) => {
		setPayload(payload);
		setShowCoaches(true);
		if (payload.type == 1) {
			setTempUsers(payload?.users);
		} else {
			setLoading(true);
			getPoolCoaches(payload?.filter);
		}
	};
	const removeCoach = () => {
		const newUsers = tempUsers.filter((user: any) => !selectedRow.includes(user._id));
		setTempUsers(newUsers);
		setSelectedRows([]);
	};
	const createPool = () => {
		if (payload && payload?.filter && payload?.filter?.accrediation) {
			payload.filter.accrediation = payload.filter.accrediation.reduce(
				(acc: any, x: any) => acc.concat(+x),
				[]
			);
		}

		const tempPayload = {
			name: payload?.name,
			description: payload?.description,
			coaches: tempUsers.map((obj: any) => obj._id),
			filters: payload?.filter,
			type: payload?.type,
		};
		if (edit) {
			updatePoolOfCoaches(id, tempPayload);
			navigate('/admin/users/pool-of-coaches');
		} else {
			if (tempPayload?.coaches?.length > 0) {
				createPoolOfCoaches(tempPayload);
				navigate('/admin/users/pool-of-coaches');
			} else {
				message.error('No coach added in Pool');
			}
		}
	};

	useEffect(() => {
		if (Object.keys(payload)?.length > 0 && poolCoaches) {
			setTempUsers(poolCoaches);
			setLoading(false);
		}
		return () => {
			resetPoolOfCoaches();
		};
	}, [poolCoaches]);

	useEffect(() => {
		if (showCoaches && !loading) {
			const element = document.getElementById('coachList');
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}
	}, [showCoaches, loading]);

	useEffect(() => {
		if (id) {
			setEdit(true);
			getOnePool(id);
		}
	}, [id]);

	useEffect(() => {
		if (edit && currentPool) {
			let newFilters = {};
			Object.entries(currentPool?.filters)?.forEach((obj: any) => {
				if (Array.isArray(obj[1]) && obj[1]?.length > 0) {
					newFilters[obj[0]] = obj[1]?.map((value) => value?._id || value?.value);
				} else if (typeof obj[1] === 'object' && Object.keys(obj[1])?.length > 1)
					newFilters[obj[0]] = obj[1];
			});
			let obj: any = {
				_id: currentPool._id,
				name: currentPool.name,
				description: currentPool.description,
				type: currentPool.type,
				coaches: currentPool.coaches.map((user: any) => user._id),
				filter: currentPool.type == 1 ? {} : newFilters,
			};
			if (obj.filter.accrediation) {
				obj.filter.accrediation = currentPool?.filters.accrediation.map(String);
			}
			setDefaultValue(obj);
			setTempUsers(currentPool.coaches);
			setShowCoaches(true);
		}
	}, [currentPool, edit]);

	return (
		<>
			<PageHeader title={`${edit ? 'Update' : 'Create'} Pool of Coaches`} pl="10px" />
			<Box width={{ xs: '100%', md: '80%', lg: '70%' }} mb="32px" bg="#ffffff">
				<CreatePoolCoachForm
					onSubmit={onFilterSubmit}
					defaultValue={defaultValue}
					footerShow={(value: boolean) => {
						setFooter(value);
					}}
				/>
				{showCoaches && !loading && (
					<Box p="32px" mb="80px" id="coachList">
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
									{payload?.type !== 1 && footer && (
										<Button
											ml="8px"
											borderRadius="50%"
											width="35px !important"
											height="35px !important"
											display="flex"
											p="0"
											alignItems="center"
											justifyContent="center"
											onClick={() => {
												getPoolCoaches(payload?.filter);
											}}
										>
											<Icon name="refresh" width="20px" height="20px" />
										</Button>
									)}
								</Flex>
								<Text mb="3rem">{tempUsers.length} coaches</Text>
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
							dataSource={tempUsers || []}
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
				)}
			</Box>
			{footer && showCoaches && !loading && (
				<PageFooter isForm={true} ml="-76px">
					<Button px="30px" onClick={createPool}>
						{edit ? 'Update Pool of coaches' : 'Create Pool of coaches'}
					</Button>
					<Link to="/admin/users/pool-of-coaches">
						<Button variant="secondary" px="30px">
							Cancel
						</Button>
					</Link>
				</PageFooter>
			)}
		</>
	);
};

import React, { useState } from 'react';
//import { Menu, Dropdown } from 'antd';
import { Link } from 'react-router-dom';
import { Text, Box, Button, Flex, Image, Icon } from 'atoms';

//import { PROFILE_PLACEHOLDER } from 'settings/constants';
import { profilePlaceholder } from 'helpers/common';
import moment from 'moment';

const SESSION_STATUS = [
	'',
	'IN_PROGRESS',
	'ACCEPTED',
	'DECLINED',
	'CANCELLED',
	'COMPLETED',
	'COMPLETED',
	'SCHEDULED',
	'RESCHEDULED',
];
interface SessionFormProps {
	defaultValue?: any;
	//onSubmit?: (values: any) => void | Promise<void>;
	//onClose?: () => void;
	arrayIndex?: number;
	item?: any;
	connectionDetails?: any;
	userType?: any;
}

export const ConnectionCard: React.FC<SessionFormProps> = ({
	// onSubmit,
	// onClose = () => {},
	defaultValue = null,
	item,
	userType,
	connectionDetails,
	arrayIndex,
}: SessionFormProps) => {
	const [initialValue, setInitialValue]: any = React.useState(defaultValue);

	const [showHistory, setShowHistory] = useState(false);

	React.useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [item, defaultValue, defaultValue?.coachee, defaultValue?.coach, defaultValue?.userId]);

	// const MenuOption = () => {
	// 	return (
	// 		<Menu>
	// 			<>
	// 				<Menu.Item key="1">
	// 					<Flex
	// 						cursor="pointer"
	// 						onClick={() => {
	// 							//callback('consult', 'edit');
	// 							//setShowSessionPackageModal(true);
	// 						}}
	// 						fontSize="12px"
	// 						alignItems="center"
	// 					>
	// 						Edit Session Package
	// 					</Flex>
	// 				</Menu.Item>
	// 				<Menu.Divider />
	// 				<Menu.Item key="2">
	// 					<Flex
	// 						cursor="pointer"
	// 						onClick={() => {
	// 							//callback('consult', 'edit');
	// 							setShowHistory(true);
	// 						}}
	// 						fontSize="12px"
	// 						alignItems="center"
	// 					>
	// 						Show History
	// 					</Flex>
	// 				</Menu.Item>
	// 			</>
	// 		</Menu>
	// 	);
	// };

	return (
		<>
			<Box
				border="1px solid #E5E7EB"
				boxShadow="0px 0px 20px rgba(0, 0, 0, 0.05)"
				borderRadius="5px"
				bg="#FFF"
				p="2.4rem"
				mb="2.4rem"
			>
				<Flex justifyContent="space-between" alignItems={'center'}>
					<Box>
						<Text fontFamily="semibold" fontSize="1.6rem">
							{item?.title}
						</Text>

						<Text>{moment(item?.startDateTime).format('Do MMM [at] hh:mm a')}</Text>
					</Box>

					<Link to={`/${userType}/sessions/${item?._id}`}>
						<Button variant="secondary">
							<Icon name="headedArrow" type="right" width="1.2rem" />
						</Button>
					</Link>
				</Flex>
				<Box height="1px" bg="grey.200" mt="1.6rem" mb="2rem" />
				<Flex
					style={{ gap: '1rem' }}
					display={{ xs: 'block!important', md: 'flex!important' }}
				>
					<Flex width={{ xs: '100%', md: '25%' }}>
						<Box>
							{' '}
							<Image
								// src={
								// 	item?.coachee?.images?.fileName
								// 		? `${item?.coachee?.images?.basePath}/${item?.coachee?.images?.directoryName}/${item?.coachee?.images?.fileName}`
								// 		: PROFILE_PLACEHOLDER
								// }
								src={profilePlaceholder(item?.coachee)}
								alt="profile image"
								height="3.2rem"
								width="3.2rem"
								objectfit="contain"
								m="auto"
								borderRadius="24px"
								overflow="hidden"
								border="1px solid #E5E7EB"
							/>
						</Box>
						<Box ml="1rem">
							{' '}
							<Text>Coachee</Text>
							<Text fontFamily="semibold" mb="1.6rem">
								{item?.coachee?.firstName || item?.firstName || 'N/A'}{' '}
								{item?.coachee?.lastName || item?.lastName || ''}
							</Text>
						</Box>
					</Flex>

					<Flex width={{ xs: '100%', md: '25%' }}>
						<Box>
							{' '}
							<Image
								// src={
								// 	item?.coachee?.images?.fileName
								// 		? `${item?.coachee?.images?.basePath}/${item?.coachee?.images?.directoryName}/${item?.coachee?.images?.fileName}`
								// 		: PROFILE_PLACEHOLDER
								// }
								src={profilePlaceholder(item?.coach)}
								alt="profile image"
								height="3.2rem"
								width="3.2rem"
								objectfit="contain"
								m="auto"
								borderRadius="24px"
								overflow="hidden"
								border="1px solid #E5E7EB"
							/>
						</Box>
						<Box ml="1rem">
							{' '}
							<Text>Coach</Text>
							<Text fontFamily="semibold" mb="1.6rem">
								{item?.coach?.firstName || 'N/A'} {item?.coach?.lastName || ''}
							</Text>
						</Box>
					</Flex>

					<Box width={{ xs: '100%', md: '25%' }}>
						<Text>Status</Text>
						<Text fontFamily="semibold" mb="1.6rem" textTransform="capitalize">
							{/* Active */}
							{SESSION_STATUS[item?.status] || 'N/A'}
						</Text>
					</Box>

					<Box width={{ xs: '100%', md: '25%' }}>
						<Text>Organisation</Text>
						<Text fontFamily="semibold" mb="1.6rem">
							{connectionDetails?.coachee?.organization?.name || 'N/A'}
						</Text>
					</Box>
				</Flex>
				{item?.organizationVerticalCode?.code && (
					<Flex style={{ gap: '1rem' }}>
						<Box>
							<Text>Code</Text>
							<Text fontFamily="semibold" mb={{ xs: '1rem', md: '0' }}>
								{item?.organizationVerticalCode?.code || 'N/A'}
							</Text>
						</Box>
					</Flex>
				)}
			</Box>
		</>
	);
};

import React, { FC } from 'react';
//import { useLocation } from 'react-router';

import { Flex, Icon, Text } from 'atoms';
//import { TabsList } from './TabsList';

export type DropdownFilterProps = {
	active?: boolean;
	render?: React.ReactNode;
	open?: boolean;
	onClose?: () => void;
	onOpen?: () => void;
};

export const BackButton: FC<DropdownFilterProps> = ({
	active,
	children,
	render,
	open,
	onClose,
	onOpen,
}) => {
	//const location = useLocation();

	//let OpptionList = TabsList(location?.pathname);
	//let activeTab = 'about';

	return (
		<>
			<Flex cursor="pointer">
				<Icon name="headedArrow" />
				<Text fontFamily="semibold" fontSize="1.6rem" color="secondary.50" ml=".9rem">
					Back
				</Text>
			</Flex>
		</>
	);
};

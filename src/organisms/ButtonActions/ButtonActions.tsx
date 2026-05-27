import React, { FC } from 'react';
import { Tooltip } from 'antd';

import { Icon, Text, Button } from 'atoms';

export type DropdownFilterProps = {
	active?: boolean;
	render?: React.ReactNode;
	open?: boolean;
	onClose?: () => void;
	onOpen?: () => void;
	type?: string;
};

export const ButtonActions: FC<DropdownFilterProps> = ({ type = 'edit' }) => {
	return (
		<Tooltip
			title={
				<Text color="white.0" fontSize="12px" fontFamily="regular">
					{type === 'edit'
						? 'Edit'
						: type === 'view'
						? 'View'
						: type === 'assign'
						? 'Assign'
						: type === 'break'
						? 'Break'
						: 'Delete'}
				</Text>
			}
		>
			{type === 'assign' && (
				<Button variant="transparent" className="xs" px="5px!important">
					<Icon name="user" type="bordered" width="1.7rem" fill="#6B7280" />
				</Button>
			)}
			{type === 'view' && (
				<Button id="view" variant="transparent" className="xs" px="5px!important">
					<Icon name="eyeOpenIcon" type="img" width="2.3rem" fill="#6B7280" />
				</Button>
			)}

			{type === 'break' && (
				<Button id="break" variant="transparent" className="xs" px="5px!important">
					<Icon name="eyeCloseIcon" type="img" width="2.3rem" fill="#6B7280" />
				</Button>
			)}

			{type === 'edit' && (
				<Button id="edit" variant="transparent" className="xs" px="5px!important">
					<Icon name="edit" type="img" width="2.2rem" fill="#6B7280" />
				</Button>
			)}

			{type === 'delete' && (
				<Button
					id="delete"
					variant="transparent"
					className="xs"
					color="danger.300"
					px="5px!important"
				>
					<Icon name="deleteIcon" type="img" width="1.45rem" fill="#6B7280" />
				</Button>
			)}
		</Tooltip>
	);
};

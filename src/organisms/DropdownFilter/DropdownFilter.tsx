import React, { FC, useCallback, useRef } from 'react';
import { Popover as MPopover } from 'antd';

import { Flex } from 'atoms';
import useVisibleState from 'hooks/useVisibleStates';
import css from '@styled-system/css';
import styled from 'styled-components';

const Popover = styled(MPopover)(
	css({
		top: '1rem !important',
		'.MuiPaper-root.MuiPopover-paper.MuiPaper-elevation8.MuiPaper-rounded': {
			borderRadius: '11px',
			boxShadow: '0px 0px 22px rgba(196, 196, 196, 0.3)',
		},
	})
);

export type DropdownFilterProps = {
	active?: boolean;
	render?: React.ReactNode;
	open?: boolean;
	onClose?: () => void;
	onOpen?: () => void;
};

export const DropdownFilter: FC<DropdownFilterProps> = ({
	active,
	children,
	render,
	open,
	onClose,
	onOpen,
}) => {
	const { visible, show } = useVisibleState(open);
	const ref = useRef(null);

	const onClick = useCallback(() => {
		if (typeof onOpen === 'function') {
			onOpen();
		} else {
			show();
		}
	}, [show, onOpen]);

	//   const close = useCallback(() => {
	//     if (typeof onClose === "function") {
	//       onClose();
	//     } else {
	//       hide();
	//     }
	//   }, [hide, onClose]);

	return (
		<>
			<Popover
				open={open ?? visible}

				//anchorEl={ref.current}
				//onClose={close}
				// anchorOrigin={{
				//   vertical: "bottom",
				//   horizontal: "right",
				// }}
				// transformOrigin={{
				//   vertical: "top",
				//   horizontal: "right",
				// }}
			>
				{render}
			</Popover>
			<Flex
				onClick={onClick}
				ref={ref}
				border="1px solid"
				borderColor={active || (open ?? visible) ? 'gray.900' : 'grey.100'}
				alignItems="center"
				px="1.6rem"
				borderRadius="6px"
				cursor="pointer"
			>
				{children}
			</Flex>
		</>
	);
};

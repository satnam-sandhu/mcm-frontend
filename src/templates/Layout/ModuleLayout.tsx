import { Box } from 'atoms';
import BodyContainer from 'molecules/BodyContainer';
import React from 'react';

interface ModuleLayoutProps {
	isMinimalView: boolean;
	children: React.ReactNode;
}

export const ModuleLayout: React.FC<ModuleLayoutProps> = ({
	isMinimalView,
	children,
}: ModuleLayoutProps) => {
	if (isMinimalView) {
		return <Box>{children}</Box>;
	} else {
		return (
			<BodyContainer bg="#E5E5E5">
				<Box
					background="white.0"
					mb="2rem"
					p="1rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
					minHeight="100vh"
				>
					{children}
				</Box>
			</BodyContainer>
		);
	}
};

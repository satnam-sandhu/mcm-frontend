import { FC, useState, useEffect } from 'react';

import { Box, Text } from 'atoms';

interface ViewContractResourceDetailsProps {
	defaultValue: any;
}

export const ViewContractResourceDetails: FC<ViewContractResourceDetailsProps> = ({
	defaultValue = null,
}: ViewContractResourceDetailsProps) => {
	const [initialValue, setInitialValue]: any = useState({});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
		}
	}, [defaultValue]);

	return (
		<Box mb={{ xs: '4rem', md: '15rem' }} wordBreak="break-word">
			<Box
				background="white.0"
				borderRadius="0.5rem"
				boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				p="32px"
				fontSize={'h5'}
			>
				{/* <Text fontSize={'h4'} fontFamily="Archivo-Bold" mb="1.5rem">
					Resource information
				</Text>

				{defaultValue?.template?.description && (
					<>
						<Text fontSize={'h5'} fontFamily="semibold" mb=".8rem">
							About this resource
						</Text>

						{defaultValue?.template?.description && (
							<Box mb="2.4rem">
								<div
									className="vieweditorcontent"
									dangerouslySetInnerHTML={{
										__html: defaultValue?.template?.description,
									}}
								></div>
							</Box>
						)}
					</>
				)} */}

				{defaultValue?.template?.html && (
					<Box mb="2.4rem">
						<div
							className="vieweditorcontent"
							dangerouslySetInnerHTML={{ __html: initialValue?.template?.html }}
						></div>
					</Box>
				)}
			</Box>
		</Box>
	);
};

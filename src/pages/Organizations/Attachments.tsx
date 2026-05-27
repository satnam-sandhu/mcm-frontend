import React from 'react';
import { useParams } from 'react-router';

import { Box, Flex, Text } from 'atoms';

import useOrganizations from './context/organizations';

export interface UsersDetailProps {
	attachments: any;
}

export const Attachments: React.FC<UsersDetailProps> = ({
	attachments,
	..._props
}: UsersDetailProps) => {
	const { id }: any = useParams();

	let ddd = false;

	const {
		actions: { getOne },
	} = useOrganizations();

	React.useEffect(() => {
		if (id && ddd) getOne(id);
	}, []);

	return (
		<>
			<Box>
				<Text mb="1rem">Attachments</Text>
				<Box
					background="white.0"
					mb="2rem"
					p="2.4rem"
					borderRadius="5px"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					{attachments?.map((x: any, index: number) => {
						return x?.type === 2 ? (
							<Flex
								key={index}
								justifyContent="space-between"
								alignItems={'center'}
								border="1px solid #9CA3AF"
								borderRadius="5px"
								p="9px 13px"
							>
								<Box width="70%">
									<a
										href={x?.url}
										target="_blank"
										rel="noreferrer"
										style={{ color: '#374151' }}
									>
										{x?.name || x?.url}
									</a>
								</Box>
								<Flex>
									<a
										href={x?.url}
										target="_blank"
										rel="noreferrer"
										style={{ color: '#374151' }}
									>
										<Box
											ml="1rem"
											color="secondary.50"
											fontFamily="semibold"
											cursor="pointer"
										>
											View
										</Box>
									</a>
								</Flex>
							</Flex>
						) : (
							''
						);
					})}
				</Box>
			</Box>
		</>
	);
};

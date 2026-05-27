import { Dropdown, Menu } from 'antd';
import MemoArrowDown from 'assets/icons/ArrowDown';
import { Box, Button, Flex, Text, Icon } from 'atoms';
import PageHeader from 'molecules/PageHeader';
import React from 'react';
import { useNavigate } from 'react-router';
import styled from 'styled-components';

const StyledDropdown = styled(Dropdown)`
	> ul {
		background-color: grey !important;
	}
`;

interface TabHeaderProps {
	children: React.ReactNode;
	onAction: (type: string, value?: any) => void;
	onAccreditChange: (type: any) => void;
	currentAccedit?: string;
	btnText?: string;
	disableDownload?: any;
	page?: string;
}

export const TabHeader: React.FC<TabHeaderProps> = ({
	children,
	onAction,
	onAccreditChange,
	currentAccedit,
	btnText = 'Add Session',
	disableDownload = false,
	page,
}: TabHeaderProps) => {
	const navigate = useNavigate();
	return (
		<Box>
			<PageHeader
				title={
					<Text>
						<Text textTransform="capitalize" as="span">
							{page}
						</Text>{' '}
						log and reporting
					</Text>
				}
			>
				<Box display="inline-block">
					<Box display="inline">
						<StyledDropdown
							className="reports-page-dropdown"
							openClassName="reports-page-dropdown"
							overlayClassName="reports-page-dropdown"
							trigger={['click']}
							overlay={
								<Menu
									onClick={(item) => {
										onAccreditChange(item.key);
									}}
								>
									<Menu.Item key="AC">
										<Text
											as="p"
											fontWeight="medium"
											textTransform="uppercase"
											color="#262626"
											fontSize="14px"
											mb="0px"
											pb="0px"
										>
											AC
										</Text>
									</Menu.Item>
									<Menu.Item key="EMCC">
										<Text
											as="p"
											fontWeight="medium"
											textTransform="uppercase"
											color="#262626"
											fontSize="14px"
											mb="0px"
											pb="0px"
										>
											EMCC
										</Text>
									</Menu.Item>
									<Menu.Item key="ICF">
										<Text
											as="p"
											fontWeight="medium"
											textTransform="uppercase"
											color="#262626"
											fontSize="14px"
											mb="0px"
											pb="0px"
										>
											ICF
										</Text>
									</Menu.Item>
								</Menu>
							}
						>
							<Button
								width="140px"
								py="7.8px"
								px="1rem"
								color="#262626"
								variant="secondary"
								mr="2rem"
							>
								<Flex justifyContent="space-between" alignItems="center">
									{currentAccedit?.toUpperCase()}
									<MemoArrowDown width="13px" height="7px" />
								</Flex>
							</Button>
						</StyledDropdown>
					</Box>
					<Button
						type="button"
						mr="2rem"
						px="2rem"
						py="0.9rem"
						variant="secondary"
						className="sm"
						onClick={(e) => {
							e.preventDefault();
							onAction('download-log');
						}}
						disabled={disableDownload}
					>
						Download Log
					</Button>

					<Dropdown
						trigger={['click']}
						overlay={
							<Box display="inline" className="menuPrimary">
								<Menu
									theme="dark"
									onClick={(item) => {
										if (item.key === 'add') {
											onAction('new-log');
										} else {
											navigate(`/coach/reports/${page}/upload`);
										}
									}}
									style={{ background: 'red !important' }}
								>
									<Menu.Item key="add">
										<Flex
											fontWeight="medium"
											color="#fff"
											fontSize="14px"
											mb="0px"
											py="8px"
										>
											<Icon name="plus" width="1.5rem" mr="1rem" />
											Single session
										</Flex>
									</Menu.Item>
									{page === 'coaching' && (
										<Menu.Item key="upload">
											<Flex
												fontWeight="medium"
												color="#fff"
												fontSize="14px"
												mb="0px"
												py="8px"
											>
												<Icon name="upload" width="2rem" mr="1rem" />
												Upload Completed Template
											</Flex>
										</Menu.Item>
									)}
								</Menu>
							</Box>
						}
					>
						<Button
							// onClick={() => {
							// 	onAction('new-log');
							// }}
							variant="primary"
							px="2rem"
							py="0.9rem"
							mt={{ xs: '2rem', md: '0' }}
						>
							<Flex justifyContent="space-between" alignItems="center">
								<Text mr="1rem" fontFamily={'semibold'}>
									{btnText}
								</Text>
								<MemoArrowDown stroke="white" width="13px" height="7px" />
							</Flex>
						</Button>
					</Dropdown>
				</Box>
			</PageHeader>
			{children}
		</Box>
	);
};

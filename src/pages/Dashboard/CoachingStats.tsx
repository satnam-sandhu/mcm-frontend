import { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from 'antd';
import { Box, Button, Flex, Text, Checkbox, Icon } from 'atoms';

interface CoachingStatsProps {
	stats?: any;
	setIncludeSignup?: any;
	user?: any;
}

export const CoachingStats: FC<CoachingStatsProps> = ({ stats, setIncludeSignup, user }) => {
	return (
		<Box padding="24px 28px" className="box-shadow">
			<Flex display={{ xs: 'block !important', md: 'flex !important' }}>
				<Box width={{ xs: '100%', md: '50%' }}>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="37.9px"
						lineHeight="110%"
					>
						{user?.meta?.showSignUpHours
							? stats?.totalCoachingHoursIncludingSignUp
							: stats?.totalCoachingHours}
					</Text>
					<Flex mt=".8rem">
						<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
							Total hours
						</Text>{' '}
						<Tooltip title={'Total coaching hours logged'}>
							<Icon name="info" width="1.6rem" />
						</Tooltip>
					</Flex>
				</Box>
				<Box width={{ xs: '100%', md: '50%' }} textAlign={'right'}>
					<Box mb="1.5rem" mt={{ xs: '1rem', sm: 'unset' }}>
						<Link to="/coach/reports/coaching/add">
							<Button variant="secondary" width={{ xs: '100%', sm: 'unset' }}>
								Add hours to log
							</Button>
						</Link>
					</Box>
					<Flex mb="1rem" justifyContent={{ xs: 'start', sm: 'end' }}>
						<Checkbox
							checked={user?.meta?.showSignUpHours}
							activeColor="secondary.50"
							onChange={() => {
								setIncludeSignup();
							}}
						>
							<Text fontFamily="regular">
								Include hours added during platform registration
							</Text>
						</Checkbox>
					</Flex>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" my="2rem" mt={{ xs: '5rem', md: 'unset' }} />
			<Flex display={{ xs: 'block !important', md: 'flex !important' }}>
				<Box width={{ xs: '100%', md: '50%' }} mb={{ xs: '1rem', md: 'unset' }}>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="37.9px"
						lineHeight="110%"
					>
						{/* {hoursSplit?.[0]}
						<Text as="span" fontSize={'h5'}>
							H
						</Text>
						{hoursSplit?.[1] && (
							<>
								{hoursSplit?.[1]}
								<Text as="span" fontSize={'h5'}>
									M
								</Text>
							</>
						)} */}
						{stats?.paidCoachingHours || 0}{' '}
						<Text
							color="primary.50"
							fontFamily="Archivo-Bold"
							fontSize="16px"
							lineHeight="110%"
							as="span"
						>
							({stats?.paidCoachingHoursPercent || 0}%)
						</Text>
					</Text>
					<Flex mt=".8rem">
						<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
							Paid coaching hours
						</Text>{' '}
						<Tooltip title={`Total coaching hours logged as ‘paid’`}>
							<Icon name="info" width="1.6rem" />
						</Tooltip>
					</Flex>
				</Box>
				<Box width={{ xs: '100%', md: '50%' }}>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="37.9px"
						lineHeight="110%"
					>
						{stats?.proBonoCoachingHours || 0}{' '}
						<Text
							color="primary.50"
							fontFamily="Archivo-Bold"
							fontSize="16px"
							lineHeight="110%"
							as="span"
						>
							({stats?.proBonoCoachingHoursPercent || 0}%)
						</Text>
					</Text>
					<Flex mt=".8rem">
						<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
							Pro bono coaching hours
						</Text>{' '}
						<Tooltip title={`Total coaching hours logged as ‘Pro bono’`}>
							<Icon name="info" width="1.6rem" />
						</Tooltip>
					</Flex>
				</Box>
			</Flex>
		</Box>
	);
};

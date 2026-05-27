import { Box, Button, Flex, Text, Checkbox, Icon } from 'atoms';
import { Tooltip } from 'antd';
//import { CoachingHours } from 'pages/Coach';
import { Link } from 'react-router-dom';
import { FC } from 'react';

interface SupervisionStatsProps {
	stats?: any;
	toggleSupervisor: any;
}

export const SupervisionStats: FC<SupervisionStatsProps> = ({ stats, toggleSupervisor }) => {
	return (
		<Box padding="24px 28px" className="box-shadow">
			<Flex
				display={{ xs: 'block !important', md: 'flex !important' }}
				mb={{ xs: '1rem', md: 'unset' }}
			>
				<Box width={{ xs: '100%', md: '50%' }} mb={{ xs: '1rem', md: 'unset' }}>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="37.9px"
						lineHeight="110%"
					>
						{stats?.totalSupervisionHours}
					</Text>
					<Flex mt=".8rem">
						<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
							Total supervision hours
						</Text>{' '}
					</Flex>
				</Box>
				<Box width={{ xs: '100%', md: '50%' }} textAlign={'right'}>
					<Box mb="1rem">
						<Button width={'100%'} onClick={() => toggleSupervisor()}>
							Find supervisor
						</Button>
					</Box>
					<Box>
						<Link to="/coach/reports/supervision/add">
							<Button variant="secondary" width={'100%'}>
								Add hours to log
							</Button>
						</Link>
					</Box>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<Flex display={{ xs: 'block !important', md: 'flex !important' }}>
				<Box width={{ xs: '100%', md: '50%' }} mb={{ xs: '1rem', md: 'unset' }}>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="37.9px"
						lineHeight="110%"
					>
						{stats?.totalHoursLoggedThisYear}{' '}
					</Text>
					<Flex mt=".8rem">
						<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
							Total logged this year
						</Text>{' '}
					</Flex>
				</Box>
				<Box width={{ xs: '100%', md: '50%' }}>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="37.9px"
						lineHeight="110%"
					>
						{stats?.supervisionRatio}{' '}
					</Text>
					<Flex mt=".8rem">
						<Text fontFamily="semibold" fontSize="16px" mr="6px" lineHeight="145.9%">
							Supervision ratio
						</Text>{' '}
						<Tooltip title={'Ration of supervision hours to coaching hours'}>
							<Icon name="info" width="1.6rem" />
						</Tooltip>
					</Flex>
				</Box>
			</Flex>
		</Box>
	);
};

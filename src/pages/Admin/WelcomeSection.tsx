import { Box, Flex, Icon, Button, Text } from 'atoms';

import { FC } from 'react';
export type UpcomingProps = {};

export const WelcomeSection: FC<UpcomingProps> = () => {
	return (
		<Box padding="3.2rem" bg="secondary.50" color="white.0" borderRadius="5px" mt="4.4rem">
			<Text fontFamily="bold" fontSize="22.62px" marginBottom="8px">
				Welcome to My Coaching Place
			</Text>

			<Text fontSize="16px" lineHeight="145.9%" mb="2.4rem">
				Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
				officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud
				amet.
			</Text>

			<Flex alignItems="center">
				<Button variant="secondary" py="0.7rem" borderRadius="5px">
					<Flex alignItems={'center'} fontFamily="semibold">
						<Icon
							name="docplus"
							width="20px"
							height="20px"
							cursor="pointer"
							fill="secondary.50"
							borderColor="secondary.50"
							mr="10px"
						/>
						Complete your profile
					</Flex>
				</Button>
				{/* <Button
					bg="white.0"
					color="grey.100"
					ml="1.6rem"
					//variant="custom"
					py="0.7rem"
					borderRadius="5px"
				>
					<Flex alignItems={'center'} fontFamily="semibold">
						<Icon
							name="user"
							width="20px"
							height="20px"
							cursor="pointer"
							fill="grey.900"
							borderColor="grey.900"
							onClick={() => {}}
							title="Go to previous day"
							mr="10px"
						/>
						Add your coachees
					</Flex>
				</Button> */}
			</Flex>
		</Box>
	);
};

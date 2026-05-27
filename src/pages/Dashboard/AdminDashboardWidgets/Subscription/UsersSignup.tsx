import { Box, Flex, Text } from 'atoms';
import { DualLineChart } from 'organisms/Charts';
import { FC } from 'react';

interface UsersSignupProps {
	data?: any;
}

export const UsersSignup: FC<UsersSignupProps> = ({ data }) => {
	let signupManipulateData: any = data?.map((x: any) => ({
		time: x?.month,
		value: x?.registeredCount,
		type: 'Signup',
	}));

	let subscribedManipulateData: any = data?.map((x: any) => ({
		time: x?.month,
		value: x?.subscribedCount,
		type: 'Subscribed',
	}));

	let manipulateData: any = signupManipulateData?.concat(subscribedManipulateData);

	return (
		<Box padding="24px 28px" className="box-shadow">
			<Flex justifyContent={'space-between'}>
				<Box>
					<Text
						color="primary.50"
						fontFamily="Archivo-Bold"
						fontSize="h5"
						lineHeight="110%"
					>
						User Sign-up
					</Text>
				</Box>
			</Flex>
			<Box height="1px" bg="grey.200" mt="1.6rem" my="2rem" />
			<DualLineChart data={manipulateData || []} type="double-bar" />
		</Box>
	);
};

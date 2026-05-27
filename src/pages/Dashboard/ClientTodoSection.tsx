import { Box, Flex, Text } from 'atoms';
import { isNil } from 'lodash';
import moment from 'moment';
//import { Redirection } from 'pages/Client';
import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export type ClientTodoSectionProps = {
	todos: any;
};

function FindTodoStatus(props: any) {
	const { status } = props;

	if (status === 0) {
		return (
			<Text fontFamily="medium" color="primary.50" fontSize="12px">
				Assigned
			</Text>
		);
	} else if (status === 1) {
		return (
			<Text fontFamily="medium" color="warning.900" fontSize="12px">
				In Progress
			</Text>
		);
	} else if (status === 2) {
		return (
			<Text fontFamily="medium" fontSize="12px">
				Shared
			</Text>
		);
	} else if (status === 3) {
		return (
			<Text fontFamily="medium" color="success.900" fontSize="12px">
				Completed
			</Text>
		);
	}

	return <Text fontFamily="regular">&nbsp;</Text>;
}

export const ClientTodoSection: FC<ClientTodoSectionProps> = ({ todos = [] }) => {
	const [clientTodos, setClientTodos] = useState<any[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		if (todos) {
			let clienttodoslist = todos?.filter((item: any) => item?.assignedToAlias !== 'Myself');
			setClientTodos(clienttodoslist.slice(0, 5));
		}
	}, [todos]);

	function handleRedirect(todo: any) {
		navigate(`/coach/todo/${todo.type}/${todo?._id}`);
	}

	return (
		<Box padding="20px">
			<Flex justifyContent="space-between" alignItems="center" marginBottom="10px">
				<Text color="primary.50" fontWeight="600" fontSize="18px">
					Client’s To Do
				</Text>

				{/* {clientTodos?.length > 0 && <Redirection url="/coach/todo" size="small" />} */}
			</Flex>

			{clientTodos?.length > 0 ? (
				<>
					{clientTodos?.map((todo: any, i: number) => (
						<Flex
							justifyContent="space-between"
							alignItems="center"
							borderBottom={i === 4 ? 'transparent' : '1px solid #DEE4E5'}
							key={todo?._id}
							padding="15px 0"
							cursor="pointer"
							onClick={() => handleRedirect(todo)}
						>
							<Text
								color="primary.50"
								textAlign="left"
								width="200px"
								whiteSpace="nowrap"
								overflow="hidden"
								textOverflow="ellipsis"
								fontFamily="medium"
							>
								{todo?.assignedToAlias} - {todo?.title}
							</Text>

							<Text
								color="primary.50"
								textAlign="left"
								width="300px"
								whiteSpace="nowrap"
								overflow="hidden"
								textOverflow="ellipsis"
								fontFamily="medium"
							>
								{todo?.description || ''}
							</Text>

							<FindTodoStatus status={todo?.status} />
							<Box textAlign="right">
								<Text
									color="grey.900"
									fontSize="12px"
									fontFamily="medium"
									minWidth="75px"
								>
									{!isNil(todo?.dueDate)
										? moment(todo?.dueDate).format('MMM DD YYYY')
										: ''}
								</Text>
							</Box>
						</Flex>
					))}
				</>
			) : (
				<Flex flexDirection="column" justifyContent="center" alignItems="center">
					<Text
						color="primary.50"
						fontWeight="600"
						marginTop="100px"
						alignItems="center"
						marginBottom="25px"
					>
						No Clients to - do yet, Add your Client to our platform to start adding To
						Do
					</Text>
					{/* <Redirection text="ADD CLIENT" url="/coach/users" /> */}
				</Flex>
			)}
		</Box>
	);
};

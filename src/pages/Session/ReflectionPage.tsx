import { FC, useEffect, useState } from 'react';
import PageHeader from 'molecules/PageHeader';
import { Box, Flex, Text, Button } from 'atoms';
import { Input } from 'antd';
import { useParams } from 'react-router-dom';
import { useNavigate, } from "react-router-dom";
import { PageFooter } from 'molecules';

import useSessions from 'pages/Session/context/sessions';

const { TextArea } = Input;

export interface UsersProps { }

export const ReflectionPage: FC<UsersProps> = (_props: UsersProps) => {

	const {
		state: { currentSession },
		actions: { getSessionById, updateSession },
	} = useSessions();

	const navigate = useNavigate();
	const { id }: any = useParams();
	const [privateReflection, setPrivateReflection] = useState<string>('');

	useEffect(() => {
		if (id) {
			getSessionById(id);
		}
	}, [id])

	useEffect(() => {
		if (currentSession) {
			setPrivateReflection(currentSession?.meta?.privateReflection);
		}
	}, [currentSession])

	return (
		<>
			<PageHeader title='Write your Reflection' pl="10px" mb="44px">
			</PageHeader>
			<Box bg="#ffffff" p="32px" className="box-shadow" width={{ xs: '100%', sm: '60%' }}>
				<Flex justifyContent="space-between" alignItems="center" mb="8px">
					<Text
						fontFamily="Archivo-Bold"
						fontSize="22px"
						fontWeight="700"
						lineHeight="110%"
						>
							Private reflection
					</Text>
					<Text
					fontSize="16px"
						lineHeight="110%"
						mr="16px"
						className="prevent-select"
						display={{xs:'block', md:'none'}}
					>
						Optional
				</Text>
				</Flex>
				<TextArea 
					rows="4"
					placeholder='What happened in the session?'
					value={privateReflection} 
					onChange={(e)=>(setPrivateReflection(e.target.value))} />
					{
						privateReflection && privateReflection?.length > 1024 && (
							<Text color="#ff0000">Private Reflection must be less than 1024 characters</Text>
						)
					}
			</Box>
			<Box ml="10px">
				<PageFooter>
					<Button
						variant="primary"
						fontFamily="semibold"
						fontSize="16px"
						py="8px"
						onClick={() => {
							if (privateReflection?.length <= 1024) {
								const meta = {
									...currentSession?.meta,
									privateReflection:privateReflection
								}
								updateSession(id, { meta })
								navigate(`/coach/sessions/sessionEnd/${id}`)
							}
						}}
					>
						Save and continue
					</Button>
					<Button
						variant="secondary"
						fontFamily="semibold"
						fontSize="16px"
						py="8px"
						onClick={()=>{navigate(`/coach/sessions/sessionEnd/${id}`)}}
					>
						Return to sessions
					</Button>
				</PageFooter>
			</Box>
		</>
	);
};
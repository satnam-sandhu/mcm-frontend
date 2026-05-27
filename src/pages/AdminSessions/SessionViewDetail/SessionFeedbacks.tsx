import { FC } from 'react';

import { Box, Text, ProgressBar } from 'atoms';

export interface SessionsDetailProps {
	feedback: any;
}

export const SessionFeedbacks: FC<SessionsDetailProps> = (_props: SessionsDetailProps) => {
	const { feedback } = _props;

	const customOrder = [
		'Met all of my needs',
		'Met Most of my needs',
		'Met Some of my needs',
		"Didn't meet my needs",
	];

	let sortedArray: any = [];
	if (Array.isArray(feedback)) {
		sortedArray = feedback?.sort(
			(a: any, b: any) => customOrder?.indexOf(a?.answer) - customOrder?.indexOf(b?.answer)
		);
	}

	return (
		<>
			{feedback && feedback[0] && (
				<>
					<Box mb="2.4rem">
						<Text mb="8px" fontFamily="semibold">
							{feedback[0]?.rating}/10
						</Text>
						<ProgressBar
							text={'Profile completion'}
							percentage={`${feedback[0].rating}0`}
							type={1}
							height="8px"
						/>
					</Box>
					<Box
						display={{ xs: 'block', md: 'flex' }}
						justifyContent="space-between"
						mb="1.6rem"
					>
						{sortedArray?.map((obj: any) => (
							<Box
								width={{
									xs: '100%',
									md: '40%',
								}}
							>
								<Text fontSize="1.6rem" mb="1.6rem" fontFamily="semibold">
									{obj?.answer}
								</Text>
								<ul style={{ marginLeft: '24px', marginBottom: '8px' }}>
									{obj?.questions?.map((question: string) => (
										<li style={{ listStyleType: 'disc ' }}>{question}</li>
									))}
								</ul>
							</Box>
						))}
					</Box>
					<Text fontSize="1.6rem" fontFamily="semibold">
						What did you find most useful in today’s session?
					</Text>
					<Text fontSize="1.6rem" mb="1.6rem" wordBreak="break-word">
						{feedback[0]?.learning}
					</Text>

					<Text fontSize="1.6rem" fontFamily="semibold">
						What one aspect could we do differently next time to make this an even
						better session?
					</Text>
					<Text fontSize="1.6rem" mb="1.6rem" wordBreak="break-word">
						{feedback[0]?.improvement}
					</Text>
				</>
			)}
		</>
	);
};

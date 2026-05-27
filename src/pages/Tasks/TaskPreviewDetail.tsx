import { FC, useEffect, useRef, useState } from 'react';
//import { jsPDF } from 'jspdf';
import jsPDF from 'jspdf';
import moment from 'moment';

import { Box, Button, Grid } from 'atoms';
import { PageHeader } from 'molecules';

import { TaskContractTemplateInformation } from './TaskContractTemplateInformation';
import { base64, toJSON } from 'utils/helpers';

import useAuth from 'pages/Auth/context/Authentication';
import useResources from 'pages/Resources/context/resources';
import useTasks from 'pages/Tasks/context/tasks';
import { useTags } from 'pages/Tags/context/tags';

import { useLocationQuery } from 'hooks/useLocationQuery';

const fontPath = 'assets/fonts/Inter-Regular.ttf';

export interface TasksDetailProps {
	isPreview?: boolean;
}

export const TaskPreviewDetail: FC<TasksDetailProps> = ({
	isPreview = false,
	..._props
}: TasksDetailProps) => {
	const searchParams: any = useLocationQuery();
	const [loading, setLoading] = useState(false);

	const taskContractTemplateRef = useRef(null);

	let parsedCode: any = toJSON(base64.decode(searchParams?.values));

	const {
		state: { currentPortal },
	} = useAuth();

	const {
		state: { currentResource },
		actions: { getOne },
	} = useResources();

	const {
		actions: { deleteContractTask },
	} = useTasks();

	const {
		state: { list: tags },
		actions: { fetchTags },
	} = useTags();

	useEffect(() => {
		fetchTags({ all: true });
	}, []);

	useEffect(() => {
		if (parsedCode?.resource) getOne(parsedCode?.resource);
	}, []);

	const TOPICS_COMPORTABLE = 4;
	const TopicsComportableOptions = tags?.tags?.filter(
		(x: any) => x?.tagType?.type === TOPICS_COMPORTABLE
	);

	return (
		<>
			<PageHeader
				title={currentResource?.template?.title || currentResource?.name || 'Task Detail'}
				pl="10px"
			>
				{' '}
				{currentPortal === 'coach' && (
					<Box>
						<Button
							id="view"
							variant="primary"
							cursor="pointer"
							loading={loading}
							onClick={() => {
								//const { jsPDF } = window.jspdf;
								setLoading(true);
								var doc = new jsPDF('l', 'mm', [1200, 1100]);

								var pdfjs: any = document.querySelector('#entry-container');

								doc.addFont('Inter', 'Inter', 'normal');
								doc.setFont('Inter');

								// Convert HTML to PDF in JavaScript
								doc.html(pdfjs, {
									margin: [40, 60, 40, 60],
									callback: function (doc: any) {
										doc.save(`Agreement_${moment().format('DD-MM-YYYY')}.pdf`);
										setLoading(false);
									},
									x: 10,
									y: 10,
								});
							}}
						>
							Download
						</Button>

						<Button
							id="view"
							variant="secondary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => {
								window.close();
							}}
						>
							Close Preview
						</Button>
					</Box>
				)}
			</PageHeader>
			<>
				<Grid
					gridTemplateColumns={{ xs: '100% 100%', md: '65% 30%' }}
					gridColumnGap="2rem"
					mb="5rem"
				>
					<Box id="entry-container" ref={taskContractTemplateRef}>
						<TaskContractTemplateInformation
							defaultValue={
								parsedCode ? { ...parsedCode, resource: currentResource } : {}
							}
							TopicsComportableOptions={TopicsComportableOptions}
						/>
					</Box>
				</Grid>
			</>
		</>
	);
};

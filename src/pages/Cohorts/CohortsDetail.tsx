import { FC, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box, Button, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';
import { CohortForm } from './CohortForm';
import { ViewCohortDetails } from './ViewCohortDetails';
import { urlQueryToObj } from 'utils/buildQuery';

import useCohorts from './context/cohorts';

export interface CohortsDetailProps {}

export const CohortsDetail: FC<CohortsDetailProps> = (_props: CohortsDetailProps) => {
	const { id, mode }: any = useParams();
	const navigate = useNavigate();

	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const {
		state: { currentCohort },
		actions: { getOne, createOne, updateOne, deleteCohort },
	} = useCohorts();

	useEffect(() => {
		if (id) getOne(id);
	}, []);

	return (
		<>
			<PageHeader
				title={mode === 'view' ? 'Cohort Detail' : id ? 'Edit Cohort' : 'Add New Cohort'}
				pl="10px"
			>
				{mode === 'view' && (
					<Box>
						<Button
							id="view"
							variant={currentCohort?.status === 1 ? 'secondary' : 'primary'}
							className="md"
							onClick={() => {
								/* Activate */
								if (currentCohort?.status === 1) {
									setAskDeleteConfirmation(true);
								} else {
									updateOne(id, { status: 1 }, () => {
										getOne(id);
									});
								}
							}}
						>
							{currentCohort?.status === 1 ? 'Deactivate' : 'Activate'}
						</Button>
						<Button
							id="view"
							className="md"
							ml="1.6rem"
							onClick={() => navigate(`/admin/cohorts/edit/${id}`)}
						>
							Edit
						</Button>
					</Box>
				)}
			</PageHeader>
			<BodyContainer bg="#E5E5E5" width={{ xs: '100%', md: '50%' }}>
				<Box
					background="white.0"
					p="1rem"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					{mode === 'view' ? (
						<ViewCohortDetails defaultValue={currentCohort || {}} />
					) : (
						<CohortForm
							onSubmit={(cohorts) => {
								if (id) {
									let query: any = urlQueryToObj(window.location.search);
									delete cohorts._id;
									updateOne(id, cohorts, () => {
										//navigate('/admin/cohorts');
										if (query?.previousPage)
											window.location.href = query?.previousPage;
										else navigate(query?.previousPage || '/admin/cohorts');
									});
								} else {
									createOne(cohorts, () => {
										navigate('/admin/cohorts');
									});
								}
							}}
							defaultValue={id && currentCohort ? currentCohort : {}}
						/>
					)}
				</Box>

				<AskConfirmation
					title={'Deactivate Cohort?'}
					message={
						<Text>
							Are you sure you wish to deactivate this cohort? This action is
							irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
					}}
					onOk={() => {
						deleteCohort([id], () => {
							navigate('/admin/cohorts');
						});
						setAskDeleteConfirmation(false);
					}}
					onOkText={'Deactivate'}
				/>
			</BodyContainer>
		</>
	);
};

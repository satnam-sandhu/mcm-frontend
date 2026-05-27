import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';

import { Box, Button, Text } from 'atoms';
import { AskConfirmation, BodyContainer, PageHeader } from 'molecules';

import { TagForm } from './TagForm';
import { ViewTagDetails } from './ViewTagDetails';
import { urlQueryToObj } from 'utils/buildQuery';

import useTags from './context/tags';

export interface TagsDetailProps {}

export const TagsDetail: React.FC<TagsDetailProps> = (_props: TagsDetailProps) => {
	const { id, mode }: any = useParams();
	const navigate = useNavigate();
	const [askDeleteConfirmation, setAskDeleteConfirmation] = useState(false);

	const {
		state: { currentTag, tagTypes },
		actions: { getOne, createOne, updateOne, deleteTag, fetchTagTypes },
	} = useTags();

	useEffect(() => {
		if (id) getOne(id);
	}, []);

	useEffect(() => {
		fetchTagTypes({ all: true });
	}, []);

	return (
		<>
			<PageHeader
				title={id ? (mode === 'view' ? 'Tag Detail' : 'Edit Tag') : 'Add New Tag'}
				pl="10px"
			>
				{mode === 'view' && (
					<Box>
						<Button
							id="view"
							variant="primary"
							cursor="pointer"
							ml="1.6rem"
							onClick={() => navigate(`/admin/tags/edit/${id}`)}
						>
							Edit
						</Button>
					</Box>
				)}
			</PageHeader>

			<BodyContainer bg="transparent" width={{ xs: '100%', md: '50%' }}>
				<Box
					background="white.0"
					borderRadius="0.5rem"
					boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				>
					{mode === 'view' ? (
						<ViewTagDetails defaultValue={currentTag || {}} />
					) : (
						<TagForm
							onSubmit={(tags) => {
								if (id) {
									delete tags._id;
									updateOne(
										id,
										{
											...tags,
											oldTypeId: currentTag?.tagType?._id,
											newTypeId: tags?.typeId,
										},
										() => {
											let query: any = urlQueryToObj(window.location.search);
											//navigate('/admin/tags');
											if (query?.previousPage)
												window.location.href = query?.previousPage;
											else navigate(query?.previousPage || '/admin/tags');
										}
									);
								} else {
									createOne(tags, () => {
										navigate('/admin/tags');
									});
								}
							}}
							defaultValue={id && currentTag ? currentTag : {}}
							tagTypes={tagTypes.filter((tag: any) => tag?.type !== 1) || []}
						/>
					)}
				</Box>
				<AskConfirmation
					title={'Delete Tag?'}
					message={
						<Text>
							Are you sure you wish to delete this tag? This action is irreversible.
						</Text>
					}
					visible={askDeleteConfirmation}
					onClose={() => {
						setAskDeleteConfirmation(false);
					}}
					onOk={() => {
						deleteTag(id, false, () => {
							navigate('/admin/tags');
						});
						setAskDeleteConfirmation(false);
					}}
					onOkText={'Delete'}
				/>
			</BodyContainer>
		</>
	);
};

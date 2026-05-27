import { FC, useEffect } from 'react';
import { Box, Flex, Text, Tag, QuillEditor } from 'atoms';
import { useTags } from 'pages/Tags/context/tags';
import parse from 'html-react-parser';
import { CareerExperienceOptions } from 'settings/constants';

interface UserFormProps {
	defaultValue: any;
	listType?: string;
}

export const BioExperience: FC<UserFormProps> = ({
	defaultValue = null,
	listType,
}: UserFormProps) => {
	const {
		state: { list: tagsList },
		actions: { fetchTags },
	} = useTags();

	useEffect(() => {
		fetchTags({ all: true });
	}, []);

	let experienceYear = parseInt(
		defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
			?.experienceInYears
	);

	let bioText =
		defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]?.bio || 'NA';
	return (
		<Box>
			<Text mb="1rem" fontFamily="Archivo-Bold" fontSize="h3" fontWeight="400">
				Bio
			</Text>
			<Box
				p="2.4rem"
				border="1px solid"
				borderColor="grey.200"
				borderRadius="0.5rem"
				boxShadow=" 0px 0px 20px rgba(0, 0, 0, 0.05)"
				bg="#ffffff"
				mb="2rem"
				wordBreak="break-word"
			>
				{/* {parse(
					defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.bio || 'N/A'
				)} */}
				<QuillEditor initialContent={bioText} mode="view" />
			</Box>
			<Text fontFamily="Archivo-Bold" fontSize="h3" mb="1rem" fontWeight="400">
				Experience
			</Text>
			<Box
				p="2.4rem"
				border="1px solid"
				borderColor="grey.200"
				borderRadius="0.5rem"
				boxShadow=" 0px 0px 20px rgba(0, 0, 0, 0.05)"
				bg="#ffffff"
				mb="2rem"
			>
				<Text fontWeight="600">Sector experience</Text>
				<Flex mb="2rem" flexWrap="wrap">
					{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.sectorExperience?.length == 0 && 'N/A'}
					{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.sectorExperience[0] &&
					typeof defaultValue?.preference?.[
						`${listType !== 'coachees' ? 'coach' : 'coachee'}`
					]?.sectorExperience[0] === 'string'
						? tagsList?.tags
								?.filter((obj: any) =>
									defaultValue?.preference?.[
										`${listType !== 'coachees' ? 'coach' : 'coachee'}`
									]?.sectorExperience.includes(obj?._id)
								)
								?.map((tag: any, key: number) => (
									<Tag key={`tag-${key}`}>{tag?.name}</Tag>
								))
						: defaultValue?.preference?.[
								`${listType !== 'coachees' ? 'coach' : 'coachee'}`
						  ]?.sectorExperience?.map((tag: any, key: number) => (
								<Tag key={`tag-${key}`}>{tag?.name}</Tag>
						  ))}
				</Flex>

				<Text fontWeight="600">Seniority</Text>
				<Flex mb="2rem" flexWrap="wrap">
					{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.seniorExperience?.length == 0 && 'N/A'}
					{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.seniorExperience[0] &&
					typeof defaultValue?.preference?.[
						`${listType !== 'coachees' ? 'coach' : 'coachee'}`
					]?.seniorExperience[0] === 'string'
						? tagsList?.tags
								?.filter((obj: any) =>
									defaultValue?.preference?.[
										`${listType !== 'coachees' ? 'coach' : 'coachee'}`
									]?.seniorExperience.includes(obj?._id)
								)
								?.map((tag: any, key: number) => (
									<Tag key={`tag-${key}`}>{tag?.name}</Tag>
								))
						: defaultValue?.preference?.[
								`${listType !== 'coachees' ? 'coach' : 'coachee'}`
						  ]?.seniorExperience?.map((tag: any, key: number) => (
								<Tag key={`tag-${key}`}>{tag?.name}</Tag>
						  ))}
				</Flex>

				<Text fontWeight="600">Focus areas</Text>
				<Flex mb="2rem" flexWrap="wrap">
					{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.expectedAreas?.length == 0 && 'N/A'}
					{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
						?.expectedAreas[0] &&
					typeof defaultValue?.preference?.[
						`${listType !== 'coachees' ? 'coach' : 'coachee'}`
					]?.expectedAreas[0] === 'string'
						? tagsList?.tags
								?.filter((obj: any) =>
									defaultValue?.preference?.[
										`${listType !== 'coachees' ? 'coach' : 'coachee'}`
									]?.expectedAreas.includes(obj?._id)
								)
								?.map((tag: any, key: number) => (
									<Tag key={`tag-${key}`}>{tag?.name}</Tag>
								))
						: defaultValue?.preference?.[
								`${listType !== 'coachees' ? 'coach' : 'coachee'}`
						  ]?.expectedAreas?.map((tag: any, key: number) => (
								<Tag key={`tag-${key}`}>{tag?.name}</Tag>
						  ))}
				</Flex>

				{defaultValue?.preference?.[`${listType !== 'coachees' ? 'coach' : 'coachee'}`]
					?.experienceInYears !== 0 && (
					<>
						<Text fontWeight="600">Years of career experience</Text>
						<Flex mb="2rem" flexWrap="wrap">
							<Tag key={`tag-experience`}>
								{CareerExperienceOptions?.find(
									(x: any) => parseInt(x?.value) === experienceYear
								)?.label || 'NA'}
							</Tag>
						</Flex>
					</>
				)}
			</Box>
		</Box>
	);
};

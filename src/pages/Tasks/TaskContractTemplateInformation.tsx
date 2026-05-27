import { FC, useState, useEffect } from 'react';
import moment from 'moment';

import { Box } from 'atoms';

interface TaskContractTemplateInformationProps {
	defaultValue: any;
	page?: any;
	TopicsComportableOptions?: any;
}

export const TaskContractTemplateInformation: FC<TaskContractTemplateInformationProps> = ({
	defaultValue = null,
	page,
	TopicsComportableOptions,
}: TaskContractTemplateInformationProps) => {
	const [initialValue, setInitialValue]: any = useState({});
	const [details, setDetails]: any = useState({});

	useEffect(() => {
		if (defaultValue) {
			setInitialValue({ ...initialValue, ...defaultValue });
			let data: any = {};
			if (defaultValue?.template?.inputs) {
				defaultValue?.template?.inputs?.forEach((item: any) => {
					data[item.id] =
						item?.type === 'date'
							? moment(item?.value).format('DD MMM YYYY')
							: item?.value || '';
				});
			} else {
				data = defaultValue?.inputs;

				if (data?.template?.from_date) {
					data['from_date'] = moment(data?.template?.from_date).format('DD MMM YYYY');
				}
				if (data?.template?.to_date) {
					data['to_date'] = moment(data?.template?.to_date).format('DD MMM YYYY');
				}
				if (data?.coach_date) {
					data['coach_date'] = moment(data?.coach_date).format('DD MMM YYYY');
				}
				if (data?.coachee_date) {
					data['coachee_date'] = moment(data?.coachee_date).format('DD MMM YYYY');
				}
			}
			setDetails(data);
		}
	}, [defaultValue]);

	let htmlData = initialValue?.resource?.template?.html || initialValue?.template?.html;

	if (defaultValue?.template) {
		htmlData = htmlData?.replace(
			`{{sessionsCount}}`,
			defaultValue?.template?.sessionPackage?.count || `{{sessionsCount}}`
		);
		htmlData = htmlData?.replace(
			`{{minutes}}`,
			defaultValue?.template?.sessionPackage?.minutes || '{{minutes}}'
		);
	}

	if (defaultValue?.template?.from_date) {
		htmlData = htmlData?.replace(
			`{{from_date}}`,
			moment(defaultValue?.template?.from_date).format('DD MMM YYYY') || `{{from_date}}`
		);
		htmlData = htmlData?.replace(
			`{{to_date}}`,
			moment(defaultValue?.template?.to_date).format('DD MMM YYYY') || `{{to_date}}`
		);
	}

	if (defaultValue?.template?.engagementType) {
		htmlData = htmlData?.replace(
			`{{engagementType}}`,
			defaultValue?.template?.engagementType || `1:1`
		);
	}

	if (defaultValue?.template?.desiredOutcomes) {
		let htmlTemplateData: any = [];
		defaultValue?.template?.desiredOutcomes?.map((x: any) => {
			let getTopicsName = TopicsComportableOptions?.find((y: any) => y?._id === x?.areas);
			if (getTopicsName) {
				htmlTemplateData.push(
					`<div style="display: flex; align-items: baseline; font-size: 16px"><span style="display: inline-flex; padding: 3px; background-color: black; border-radius: 3px; margin-right: 4px; height: 3px; width: 3px"></span> ${
						getTopicsName?.name
					} ${x?.outcome ? `: ${x?.outcome}` : ''}</div>`
				);
			}
		});
		htmlData = htmlData?.replace(`{{desired_outcomes}}`, `${htmlTemplateData?.join('')}`);
	}

	if (defaultValue?.template?.whereText) {
		htmlData = htmlData?.replace(`{{whereText}}`, defaultValue?.template?.whereText);
	}

	if (defaultValue?.template?.inputs) {
		defaultValue?.template?.inputs?.map((x: any) => {
			if (x?.type === 'textarea') {
				htmlData = htmlData?.replace(
					`{{${x?.id}}}`,
					`<pre style="font-weight:700">${x?.value}</pre>`
				);
			}
		});
	}

	// if (
	// 	page !== 'resource' &&
	// 	defaultValue?.resource?.template?.inputs?.filter((x: any) => x?.desired_outcomes) > 0
	// ) {
	// 	let dfd = desiredOutcomes?.map((x: any) => x);
	// 	details.desired_outcomes = 'Accountablility - 1000, Accountablility - 1000';
	// }

	//details.desired_outcomes = 'Accountablility - 1000, <br/> Accountablility - 1000';

	//details.minutes = '60';
	//details.sessionsCount = '6';
	//details.ratio = '1:1';
	// details.sessionMode = '1:1';
	// details.sessionAddress = 'sessionAddress';

	if (page !== 'resource' && details) {
		htmlData = htmlData?.replace(/\{\{(.+?)\}\}/g, (match, key) =>
			details[key] ? `${details[key]}` : '.....'
		);

		htmlData = htmlData?.replace('Coachee...undefined Date.....undefined', '');
	}

	return (
		<Box mb={{ xs: '4rem', md: '4rem' }} wordBreak="break-word">
			<Box
				background="white.0"
				borderRadius="0.5rem"
				boxShadow="0px 0px 20px 10px rgba(250, 250, 250, 0.27)"
				p="32px"
				fontSize={'h5'}
			>
				<Box mb="2.4rem" fontFamily={'Inter-Regular!important'}>
					<div
						className="vieweditorcontent"
						dangerouslySetInnerHTML={{ __html: htmlData }}
					></div>
				</Box>
			</Box>
		</Box>
	);
};

//import { message } from 'antd';
import useAuth from 'pages/Auth/context/Authentication';
import { useCallback, useEffect, useState } from 'react';
// import api from 'utils/api';
// import {
// 	//hydrate,
// 	persist,
// } from 'utils/persist';

/**
 * this is the duplicate function used in schedule context
 */
// const fetchInvitees = async (body: any, callback?: (data: any) => void) => {
// 	try {
// 		const { data } = await api(`/invitees/me`, {
// 			method: 'post',
// 			data: { ...body },
// 		});
// 		if (Array.isArray(data?.data?.invitees)) {
// 			persist('invitees', data?.data?.invitees, 'localStorage');
// 		}
// 		if (typeof callback === 'function') {
// 			callback(data);
// 		}
// 	} catch (error: any) {
// 		message.error(error.message);
// 	}
// };

export default function useInvitee() {
	const [
		inviteesList,
		//setInviteesList
	] = useState([]);
	const {
		state: {
			//user,
			currentPortal,
		},
	} = useAuth();

	useEffect(() => {
		if (currentPortal === 'coachee') {
			// fetchInvitees({ email: user?.email }, () => {
			// 	setInvitees();
			// });
		}
		//setInvitees();
	}, [currentPortal]);

	// function setInvitees() {
	// 	setInviteesList(hydrate('invitees', 'localStorage') ?? []);
	// }

	const getRefInviteeId = useCallback(
		(coachId: string) => {
			/**
			 * On client portal set alias data from login invitees details based on coach id
			 */
			const selectedAlias = inviteesList?.find((item: any) => item?.coach === coachId) ?? {
				_id: null,
			};
			if (selectedAlias?._id) {
				return selectedAlias?._id;
			}
			return null;
		},
		[inviteesList, currentPortal]
	);

	return {
		getRefInviteeId,
	};
}

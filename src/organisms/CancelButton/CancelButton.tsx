import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from 'atoms';

export type CancelButtonProps = {
	url: string;
};

export const CancelButton: FC<CancelButtonProps> = ({ url }) => {
	const navigate = useNavigate();

	const handleGoBack = () => {
		if (window.history) {
			navigate(-1);
		} else if (url) {
			navigate(url);
		}
	};

	return (
		<Button type="button" variant="secondary" px="30px" onClick={handleGoBack}>
			Cancel
		</Button>
	);
};

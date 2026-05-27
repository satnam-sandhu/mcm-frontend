import { StyledNavLink, Text } from 'atoms';
import { FC } from 'react';

export type RedirectionProps = {
	text?: any;
	url?: any;
	size?: string;
};

export const Redirection: FC<RedirectionProps> = ({ text = 'VIEW ALL', url, size = 'big' }) => {
	return (
		<StyledNavLink to={url}>
			<Text
				as="span"
				color="secondary.50"
				fontWeight="600"
				fontSize={size === 'small' ? '12px' : '14px'}
			>
				{text}
			</Text>
		</StyledNavLink>
	);
};

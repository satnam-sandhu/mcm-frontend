import { Avatar as AntAvatar, AvatarProps as AntAvatarProps } from 'antd';
import React from 'react';

interface AvatarProps extends AntAvatarProps {
	alias: string;
	style?: object;
}

export const Avatar = (props: AvatarProps) => {
	const imageExists = (url: any) => {
		let image = new Image();
		image.src = url;
		if (!image.complete || image?.height === 0) {
			return false;
		}
		return true;
	};

	return (
		<React.Fragment>
			{!!props.src && imageExists(props.src) ? (
				<AntAvatar src={props.src} />
			) : (
				<AntAvatar style={props.style}>{props.alias}</AntAvatar>
			)}
		</React.Fragment>
	);
};

import * as React from 'react';

function CircleIcon(props: React.SVGProps<SVGSVGElement>) {
	return (
		<svg
			width="8"
			height="8"
			viewBox="0 0 8 8"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<circle cx="4" cy="4" r="4" fill={props.fill || '#4BB7BA'} />
		</svg>
	);
}

export const MemoCircleIcon = React.memo(CircleIcon);
export default MemoCircleIcon;

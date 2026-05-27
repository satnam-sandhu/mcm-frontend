import * as React from 'react';

interface Props {
	enabled: boolean;
}

function Video({ enabled, ...props }: Props & React.SVGProps<SVGSVGElement>) {
	if (enabled) {
		return (
			<svg
				{...props}
				xmlns="http://www.w3.org/2000/svg"
				width="16"
				height="16"
				viewBox="0 0 16 16"
				fill="none"
			>
				<path
					d="M2.6 3.2002C1.60589 3.2002 0.800003 4.00608 0.800003 5.0002V11.0002C0.800003 11.9943 1.60589 12.8002 2.6 12.8002H8.6C9.59412 12.8002 10.4 11.9943 10.4 11.0002V5.0002C10.4 4.00608 9.59412 3.2002 8.6 3.2002H2.6Z"
					fill="white"
				/>
				<path
					d="M15.2 3.80021C15.2 3.55754 15.0538 3.33875 14.8296 3.24589C14.6054 3.15302 14.3473 3.20435 14.1757 3.37595L11.7757 5.77595C11.6632 5.88847 11.6 6.04108 11.6 6.20021V9.80021C11.6 9.95934 11.6632 10.112 11.7757 10.2245L14.1757 12.6245C14.3473 12.7961 14.6054 12.8474 14.8296 12.7545C15.0538 12.6617 15.2 12.4429 15.2 12.2002V3.80021Z"
					fill="white"
				/>
			</svg>
		);
	}
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M10.66 5H14C14.5304 5 15.0391 5.21071 15.4142 5.58579C15.7893 5.96086 16 6.46957 16 7V10.34L17 11.34L23 7V17M16 16V17C16 17.5304 15.7893 18.0391 15.4142 18.4142C15.0391 18.7893 14.5304 19 14 19H3C2.46957 19 1.96086 18.7893 1.58579 18.4142C1.21071 18.0391 1 17.5304 1 17V7C1 6.46957 1.21071 5.96086 1.58579 5.58579C1.96086 5.21071 2.46957 5 3 5H5L16 16Z"
				stroke="white"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M1 1L23 23"
				stroke="white"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export const MemoVideo = React.memo(Video);
export default MemoVideo;

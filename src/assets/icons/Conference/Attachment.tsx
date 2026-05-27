import * as React from "react";

interface Props {}

function Attachment({ ...props }: Props & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="17"
      height="18"
      viewBox="0 0 17 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        opacity="0.5"
        d="M15.44 8.1777L8.6131 15.0046C7.77675 15.8409 6.64242 16.3108 5.45965 16.3108C4.27688 16.3108 3.14255 15.8409 2.3062 15.0046C1.46985 14.1683 1 13.0339 1 11.8512C1 10.6684 1.46985 9.53405 2.3062 8.6977L9.1331 1.8708C9.69067 1.31324 10.4469 1 11.2354 1C12.0239 1 12.7801 1.31324 13.3377 1.8708C13.8953 2.42837 14.2085 3.18458 14.2085 3.9731C14.2085 4.76161 13.8953 5.51783 13.3377 6.0754L6.50337 12.9023C6.22459 13.1811 5.84648 13.3377 5.45222 13.3377C5.05796 13.3377 4.67985 13.1811 4.40107 12.9023C4.12229 12.6235 3.96567 12.2454 3.96567 11.8512C3.96567 11.4569 4.12229 11.0788 4.40107 10.8L10.708 4.50053"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const MemoAttachment = React.memo(Attachment);
export default MemoAttachment;

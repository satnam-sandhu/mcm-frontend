import * as React from "react";

function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="12"
      height="11"
      viewBox="0 0 12 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6.83333 9.99996L11 5.83329L6.83333 1.66663M0.999999 9.99996L5.16667 5.83329L1 1.66663"
        stroke={props.stroke || "white"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MemoArrowRight = React.memo(ArrowRight);
export default MemoArrowRight;

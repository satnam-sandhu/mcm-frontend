import * as React from "react";

function ChevronUp(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 15 8" fill="none" {...props} style={{transform: `rotate(180deg)`}}>
      <path
        d="M1.75 1L7.5 7l5.75-6"
        stroke={props.stroke ||"#000"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MemoChevronUp = React.memo(ChevronUp);
export default MemoChevronUp;

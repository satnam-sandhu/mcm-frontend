import * as React from "react";

interface Props {
  enabled: boolean;
}

function Audio({
  enabled,
  ...props
}: Props & React.SVGProps<SVGSVGElement>) {
  if (enabled) {
    return (
      <svg
        width="27"
        height="27"
        viewBox="0 0 27 27"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <g clipPath="url(#clip0)">
          <path
            d="M13.3061 1.10886C12.4238 1.10886 11.5777 1.45934 10.9538 2.0832C10.33 2.70706 9.97949 3.5532 9.97949 4.43547V13.3064C9.97949 14.1887 10.33 15.0348 10.9538 15.6587C11.5777 16.2826 12.4238 16.633 13.3061 16.633C14.1884 16.633 15.0345 16.2826 15.6584 15.6587C16.2822 15.0348 16.6327 14.1887 16.6327 13.3064V4.43547C16.6327 3.5532 16.2822 2.70706 15.6584 2.0832C15.0345 1.45934 14.1884 1.10886 13.3061 1.10886V1.10886Z"
            stroke="#1582A4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.0681 11.0887V13.3065C21.0681 15.3651 20.2503 17.3394 18.7947 18.7951C17.339 20.2508 15.3647 21.0686 13.306 21.0686C11.2474 21.0686 9.27309 20.2508 7.81741 18.7951C6.36174 17.3394 5.54395 15.3651 5.54395 13.3065V11.0887"
            stroke="#1582A4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.3066 21.0685V25.504"
            stroke="#1582A4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.87109 25.504H17.7421"
            stroke="#1582A4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0">
            <rect width="26.6129" height="26.6129" fill="white" />
          </clipPath>
        </defs>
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
      {...props}
    >
      <g clipPath="url(#clip0)">
        <path
          d="M1 1L23 23"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 9.34V4C15.0007 3.25603 14.725 2.53832 14.2264 1.9862C13.7277 1.43408 13.0417 1.08694 12.3015 1.01217C11.5613 0.937406 10.8197 1.14034 10.2207 1.58159C9.62172 2.02283 9.20805 2.67091 9.06 3.4M9 9V12C9.00052 12.593 9.17675 13.1725 9.50643 13.6653C9.83611 14.1582 10.3045 14.5423 10.8523 14.7691C11.4002 14.996 12.0029 15.0554 12.5845 14.9399C13.1661 14.8243 13.7005 14.539 14.12 14.12L9 9Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.0002 10V12C18.9998 12.4124 18.963 12.824 18.8902 13.23M17.0002 16.95C16.024 17.9464 14.7723 18.6285 13.4058 18.9086C12.0393 19.1887 10.6202 19.0542 9.33068 18.5223C8.04115 17.9903 6.93995 17.0853 6.16836 15.9232C5.39677 14.761 4.98998 13.3949 5.00019 12V10L17.0002 16.95Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 19V23"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 23H16"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export const MemoAudio = React.memo(Audio);
export default MemoAudio;
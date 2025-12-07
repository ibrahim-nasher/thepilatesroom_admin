import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const Close = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M6 18L18 6M6 6L18 18"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        /> 
    
    </svg>
  );
};

export default Close;

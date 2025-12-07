import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const ChevronDoubleLeft = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11 19L4 12L11 5M19 19L12 12L19 5"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronDoubleLeft;

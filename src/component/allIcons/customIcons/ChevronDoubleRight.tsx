import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const ChevronDoubleRight = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13 5L20 12L13 19M5 5L12 12L5 19"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronDoubleRight;

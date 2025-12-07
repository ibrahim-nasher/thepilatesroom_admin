import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const SortAscending = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 4H16M3 8H12M3 12H9M13 12L17 8M17 8L21 12M17 8V20"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default SortAscending;

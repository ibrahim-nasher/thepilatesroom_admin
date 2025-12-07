import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const ChevronDoubleDown = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M19 13L12 20L5 13M19 5L12 12L5 5"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronDoubleDown;

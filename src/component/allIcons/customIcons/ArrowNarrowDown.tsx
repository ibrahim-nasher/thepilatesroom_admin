import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const ArrowNarrowDown = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 17L12 21M12 21L8 17M12 21L12 3"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowNarrowDown;

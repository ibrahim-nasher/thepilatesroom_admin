import React from "react";

type Props = {
  width: string;
  height: string;
  strokeColor: string;
};

const ArrowUp = ({ width, height, strokeColor }: Props) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 10L12 3M12 3L19 10M12 3V21"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowUp;

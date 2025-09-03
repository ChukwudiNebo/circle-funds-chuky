import React from 'react';

interface Props {
  heading: string;
  className?: string;
  onClick?: () => void;
}

const Button = ({ heading, className, onClick }: Props) => {
  return (
    <button
      className={`${className} rounded-[40px] text-base`}
      onClick={onClick}
    >
      <p>{heading}</p>
    </button>
  );
};

export default Button;

import React, { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
}

function Button({ children }: ButtonProps) {
  return (
    <button className="bg-primary-gray text-base px-5 py-1.5 rounded-2xl">
      {children}
    </button>
  );
}

export default Button;

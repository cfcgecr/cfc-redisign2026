import React, { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
}

function Button({ children }: ButtonProps) {
  return (
    <button className="bg-primary-green px-5 rounded-md py-2 hover:bg-primary-green/80 hover:text-white">
      {children}
    </button>
  );
}

export default Button;

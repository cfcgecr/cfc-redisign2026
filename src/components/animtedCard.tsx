import React from "react";

const AnimatedCard = ({
  children,
}: {
  children: React.ReactNode;
  index?: number;
}) => {
  return <div className="h-full">{children}</div>;
};

export default AnimatedCard;

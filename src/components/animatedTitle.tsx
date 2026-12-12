"use client";
import { motion } from "framer-motion";
import { textReveal } from "./animations";
const AnimatedTitle = ({ children }) => {
  return (
    <motion.span
      variants={textReveal}
      initial="initial"
      animate="animate"
      transition={{
        type: "Tween",
        duration: 1,
        ease: [0.6, -0.05, 0.01, 0.9],
      }}
    >
      {children}
    </motion.span>
  );
};

export default AnimatedTitle;

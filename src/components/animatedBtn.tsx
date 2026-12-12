import { motion } from "framer-motion";

export const AnimatedButton = ({ children, className }) => (
  <motion.button
    className={className}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
  >
    {children}
  </motion.button>
);

import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

function GlassCard({ children, className = "" }) {
  const { theme } = useTheme();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`${theme.card} border ${theme.border} rounded-xl backdrop-blur-lg p-6 ${theme.shadow} ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default GlassCard;
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { TrendingUp } from "lucide-react";

function StatsCard({ icon: Icon, label, value, color, trend }) {
  const { theme } = useTheme();

  return (
    <motion.div
      whileHover={{ translateY: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`p-6 rounded-xl ${theme.card} border ${theme.border} cursor-pointer transition-all ${theme.shadow}`}
    >
      <div className="flex items-center justify-between mb-4">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className={`p-3 rounded-lg ${color}`}
        >
          <Icon className="w-6 h-6 text-white" />
        </motion.div>
        {trend && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1 text-green-600 text-sm font-semibold"
          >
            <TrendingUp className="w-4 h-4" />
            {trend}%
          </motion.div>
        )}
      </div>
      <p className={`text-sm ${theme.textSecondary}`}>{label}</p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-3xl font-bold mt-2 ${theme.text}`}
      >
        {value}
      </motion.p>
    </motion.div>
  );
}

export default StatsCard;
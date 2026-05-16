import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { Bell, Settings, Search } from "lucide-react";

function Header({ title, subtitle }) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mb-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-4xl font-bold ${theme.text}`}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`mt-2 ${theme.textSecondary}`}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg ${theme.bgTertiary}`}
          >
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className={`bg-transparent outline-none text-sm ${theme.textSecondary}`}
            />
          </motion.div>

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2.5 rounded-lg ${theme.bgTertiary} hover:${theme.bgSecondary} transition-all relative`}
          >
            <Bell className={`w-5 h-5 ${theme.textSecondary}`} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </motion.button>

          {/* Settings */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2.5 rounded-lg ${theme.bgTertiary} hover:${theme.bgSecondary} transition-all`}
          >
            <Settings className={`w-5 h-5 ${theme.textSecondary}`} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default Header;
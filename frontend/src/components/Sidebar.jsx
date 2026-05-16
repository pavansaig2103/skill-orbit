import { useState, useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  Home,
  GitBranch,
  Code2,
  Zap,
  Map,
  MessageSquare,
  LogOut,
  Menu,
  X,
  Palette,
  ChevronRight,
} from "lucide-react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const location = useLocation();
  const { logout, user } = useAuth();
  const { theme, currentTheme, setTheme, availableThemes } = useTheme();

  const navItems = useMemo(
    () => [
      { icon: Home, label: "Dashboard", path: "/dashboard" },
      { icon: GitBranch, label: "GitHub", path: "/github" },
      { icon: Code2, label: "LeetCode", path: "/leetcode" },
      { icon: Zap, label: "Skills", path: "/skills" },
      { icon: Map, label: "Roadmap", path: "/roadmap" },
      { icon: MessageSquare, label: "AI Chat", path: "/ai" },
    ],
    []
  );

  const isActive = useCallback((path) => location.pathname === path, [location.pathname]);

  const handleThemeSelect = useCallback((themeName) => {
    setTheme(themeName);
    setShowThemeMenu(false);
  }, [setTheme]);

  const toggleSidebar = useCallback(() => {
    setIsOpen(!isOpen);
  }, [isOpen]);

  const handleLogout = useCallback(() => {
    logout();
    setIsOpen(false);
  }, [logout]);

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={toggleSidebar}
        className={`fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg ${theme.accent} text-white`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <motion.div
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed md:static left-0 top-0 h-screen w-72 ${theme.bg} ${theme.border} border-r p-6 flex flex-col z-40 overflow-y-auto`}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 mt-10 md:mt-0"
        >
          <div className="flex items-center gap-3 group cursor-pointer">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className={`p-2.5 ${theme.accent} rounded-xl shadow-lg`}
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <motion.h1
                className={`text-2xl font-bold bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 text-transparent`}
              >
                Skill Orbit
              </motion.h1>
              <p className={`text-xs ${theme.textTertiary}`}>
                Launch Your Career
              </p>
            </div>
          </div>
        </motion.div>

        {/* User Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className={`mb-8 p-4 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
        >
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className={`w-12 h-12 rounded-full ${theme.accent} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
            >
              {user?.charAt(0).toUpperCase()}
            </motion.div>
            <div>
              <p className={`font-semibold ${theme.text}`}>{user || "User"}</p>
              <p className={`text-xs ${theme.textTertiary}`}>Developer</p>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 mb-8">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * idx }}
              >
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 group relative overflow-hidden ${
                    active
                      ? `${theme.accent} text-white shadow-lg`
                      : `${theme.text} hover:${theme.bgSecondary}`
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeNav"
                      className={`absolute inset-0 ${theme.accent} -z-10`}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {active && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Theme Switcher */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`border-t ${theme.border} pt-6 space-y-3`}
        >
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className={`w-full flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${theme.text} hover:${theme.bgSecondary}`}
          >
            <Palette className="w-5 h-5" />
            <span className="flex-1 text-left">Theme</span>
            <motion.div
              animate={{ rotate: showThemeMenu ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.div>
          </button>

          <AnimatePresence>
            {showThemeMenu && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden space-y-2"
              >
                {availableThemes.map((t) => (
                  <motion.button
                    key={t.key}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleThemeSelect(t.key)}
                    className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      currentTheme === t.key
                        ? `${theme.accent} text-white`
                        : `${theme.bgSecondary} ${theme.text} hover:${theme.bgTertiary}`
                    }`}
                  >
                    {t.name}
                    {currentTheme === t.key && " ✓"}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}
    </>
  );
}

export default Sidebar;
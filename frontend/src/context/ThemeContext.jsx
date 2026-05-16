import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const ThemeContext = createContext();

const themes = {
  light: {
    name: "Light",
    bg: "bg-white",
    bgSecondary: "bg-slate-50",
    bgTertiary: "bg-slate-100",
    text: "text-slate-900",
    textSecondary: "text-slate-600",
    textTertiary: "text-slate-500",
    border: "border-slate-200",
    borderSecondary: "border-slate-300",
    accent: "bg-blue-600",
    accentLight: "bg-blue-50",
    accentText: "text-blue-600",
    card: "bg-white",
    gradient: "from-blue-50 via-purple-50 to-pink-50",
    shadow: "shadow-sm hover:shadow-lg",
  },
  dark: {
    name: "Dark",
    bg: "bg-slate-900",
    bgSecondary: "bg-slate-800",
    bgTertiary: "bg-slate-700",
    text: "text-white",
    textSecondary: "text-slate-300",
    textTertiary: "text-slate-400",
    border: "border-slate-700",
    borderSecondary: "border-slate-600",
    accent: "bg-blue-600",
    accentLight: "bg-blue-900/30",
    accentText: "text-blue-400",
    card: "bg-slate-800",
    gradient: "from-slate-900 via-slate-800 to-slate-900",
    shadow: "shadow-lg hover:shadow-2xl",
  },
  midnight: {
    name: "Midnight",
    bg: "bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950",
    bgSecondary: "bg-slate-900/80",
    bgTertiary: "bg-slate-800/80",
    text: "text-white",
    textSecondary: "text-purple-200",
    textTertiary: "text-purple-300/60",
    border: "border-purple-800/50",
    borderSecondary: "border-purple-700/50",
    accent: "bg-gradient-to-r from-purple-600 to-pink-600",
    accentLight: "bg-purple-900/30",
    accentText: "text-purple-400",
    card: "bg-slate-900/50 backdrop-blur-lg",
    gradient: "from-slate-950 via-purple-950 to-slate-950",
    shadow: "shadow-2xl hover:shadow-purple-950/50",
  },
  ocean: {
    name: "Ocean",
    bg: "bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50",
    bgSecondary: "bg-white/80 backdrop-blur-sm",
    bgTertiary: "bg-cyan-100/50",
    text: "text-slate-900",
    textSecondary: "text-cyan-700",
    textTertiary: "text-cyan-600/70",
    border: "border-cyan-300/50",
    borderSecondary: "border-cyan-200/50",
    accent: "bg-gradient-to-r from-cyan-500 to-blue-600",
    accentLight: "bg-cyan-100/30",
    accentText: "text-cyan-600",
    card: "bg-white/60 backdrop-blur-sm",
    gradient: "from-cyan-50 via-blue-50 to-indigo-50",
    shadow: "shadow-lg hover:shadow-cyan-300/30",
  },
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem("skillOrbitTheme");
    return saved || "light";
  });

  useEffect(() => {
    localStorage.setItem("skillOrbitTheme", currentTheme);
  }, [currentTheme]);

  const theme = useMemo(() => themes[currentTheme], [currentTheme]);

  const toggleTheme = useCallback(() => {
    setCurrentTheme((prev) => {
      const themeKeys = Object.keys(themes);
      const currentIndex = themeKeys.indexOf(prev);
      const nextIndex = (currentIndex + 1) % themeKeys.length;
      return themeKeys[nextIndex];
    });
  }, []);

  const setTheme = useCallback((themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  }, []);

  const value = useMemo(
    () => ({
      theme,
      currentTheme,
      toggleTheme,
      setTheme,
      availableThemes: Object.entries(themes).map(([key, value]) => ({
        key,
        name: value.name,
      })),
    }),
    [theme, currentTheme, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
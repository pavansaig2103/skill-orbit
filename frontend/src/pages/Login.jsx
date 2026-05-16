import { useState, useCallback, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Eye, EyeOff, AlertCircle, CheckCircle, Zap } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState(null);

  const navigate = useNavigate();
  const { login, error, clearError, isSignupComplete, signupData } = useAuth();
  const { theme } = useTheme();

  useEffect(() => {
    if (isSignupComplete && signupData) {
      setEmail(signupData.email);
      setPassword("");
    }
  }, [isSignupComplete, signupData]);

  const demoAccounts = [
    { email: "user@example.com", password: "password123", name: "User Account" },
    { email: "test@gmail.com", password: "test123", name: "Test Account" },
    { email: "john@example.com", password: "john123", name: "John's Account" },
  ];

  const handleLogin = useCallback(
    async (e) => {
      e.preventDefault();
      clearError();

      if (!email.trim() || !password.trim()) {
        return;
      }

      setLoading(true);

      try {
        const success = await login(email.trim(), password.trim());

        if (success) {
          if (rememberMe) {
            localStorage.setItem("skillOrbitRemembered", email);
          }
          setTimeout(() => {
            navigate("/dashboard");
          }, 500);
        }
      } finally {
        setLoading(false);
      }
    },
    [email, password, login, rememberMe, navigate, clearError]
  );

  // RENAMED from useDemoAccount to handleSelectDemo to follow React Hook rules
  const handleSelectDemo = useCallback((account) => {
    setSelectedDemo(account.email);
    setEmail(account.email);
    setPassword(account.password);
    setShowPassword(false);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${theme.bg} transition-all duration-300`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`w-full max-w-md mx-4 p-8 ${theme.card} rounded-2xl border ${theme.border} shadow-2xl relative z-10`}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-3">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
              className={`w-16 h-16 ${theme.accent} rounded-2xl flex items-center justify-center mx-auto shadow-lg`}
            >
              <Zap className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <h1 className={`text-3xl font-bold bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 text-transparent`}>
                Skill Orbit
              </h1>
              <p className={`${theme.textSecondary} text-sm mt-1`}>
                {isSignupComplete
                  ? "Complete your login to access your account"
                  : "Sign in to launch your career"}
              </p>
            </div>
          </motion.div>

          {/* Success Message for Signup */}
          {isSignupComplete && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 ${theme.accentLight} border border-blue-400/50 rounded-lg flex items-start gap-3`}
            >
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-blue-700 font-semibold text-sm">Account Created!</p>
                <p className="text-blue-600 text-xs mt-0.5">Now login with your credentials</p>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3`}
            >
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <label className={`block text-sm font-semibold ${theme.text} mb-2`}>
                Email Address
              </label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError();
                }}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
              />
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants}>
              <label className={`block text-sm font-semibold ${theme.text} mb-2`}>
                Password
              </label>
              <div className="relative">
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError();
                  }}
                  placeholder="Enter your password"
                  className={`w-full px-4 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${theme.textSecondary} hover:${theme.text} transition-colors`}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Remember Me */}
            <motion.div variants={itemVariants} className="flex items-center">
              <motion.input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2"
              />
              <label
                htmlFor="rememberMe"
                className={`ml-2 text-sm ${theme.textSecondary} cursor-pointer`}
              >
                Remember me
              </label>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className={`w-full py-3 ${theme.accent} text-white font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <div className={`flex-1 h-px ${theme.bgTertiary}`} />
            <span className={`text-slate-500 text-xs font-medium`}>Demo Accounts</span>
            <div className={`flex-1 h-px ${theme.bgTertiary}`} />
          </motion.div>

          {/* Demo Accounts */}
          <motion.div variants={itemVariants} className="space-y-2">
            {demoAccounts.map((account, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectDemo(account)}
                className={`w-full p-3 text-left rounded-lg ${
                  selectedDemo === account.email
                    ? `${theme.accent} text-white`
                    : `${theme.bgSecondary} ${theme.text} hover:${theme.bgTertiary}`
                } transition-all border ${theme.border}`}
              >
                <p className="font-semibold text-sm">{account.name}</p>
                <p className="text-xs opacity-75">{account.email}</p>
              </motion.button>
            ))}
          </motion.div>

          {/* Sign Up Link */}
          <motion.div variants={itemVariants} className="text-center">
            <p className={`${theme.textSecondary} text-sm`}>
              Don't have an account?{" "}
              <Link
                to="/signup"
                className={`${theme.accentText} font-semibold hover:underline transition-colors`}
              >
                Sign up
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;
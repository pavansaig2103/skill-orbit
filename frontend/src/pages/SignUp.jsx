import { useState, useCallback, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  Zap,
  Lock,
  Mail,
  User,
} from "lucide-react";

function SignUp() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const navigate = useNavigate();
  const { signup, error, clearError } = useAuth();
  const { theme } = useTheme();

  const passwordStrength = useMemo(() => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    return strength <= 1 ? "weak" : strength <= 3 ? "medium" : "strong";
  }, [password]);

  const passwordMatch = password && confirmPassword === password;
  const isFormValid =
    username.trim() &&
    email.trim() &&
    password &&
    confirmPassword &&
    passwordMatch &&
    agreeTerms;

  const handleSignUp = useCallback(
    async (e) => {
      e.preventDefault();
      clearError();

      if (!isFormValid) {
        return;
      }

      setLoading(true);

      try {
        const success = await signup(
          username.trim(),
          email.trim(),
          password
        );

        if (success) {
          setTimeout(() => {
            navigate("/login");
          }, 500);
        }
      } finally {
        setLoading(false);
      }
    },
    [isFormValid, username, email, password, signup, navigate, clearError]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${theme.bg} transition-all duration-300 py-10`}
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
          className="space-y-5"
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
                Join Skill Orbit
              </h1>
              <p className={`${theme.textSecondary} text-sm mt-1`}>
                Launch your career journey
              </p>
            </div>
          </motion.div>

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
          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Username Input */}
            <motion.div variants={itemVariants}>
              <label className={`block text-sm font-semibold ${theme.text} mb-2`}>
                Username
              </label>
              <div className="relative">
                <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textTertiary}`} />
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    clearError();
                  }}
                  placeholder="johndoe"
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                />
              </div>
              {username && (
                <p className={`text-xs mt-1 ${username.length >= 3 ? "text-green-600" : "text-orange-600"}`}>
                  {username.length >= 3 ? "✓ Valid username" : "✗ Min 3 characters"}
                </p>
              )}
            </motion.div>

            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <label className={`block text-sm font-semibold ${theme.text} mb-2`}>
                Email Address
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textTertiary}`} />
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError();
                  }}
                  placeholder="you@example.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                />
              </div>
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants}>
              <label className={`block text-sm font-semibold ${theme.text} mb-2`}>
                Password
              </label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textTertiary}`} />
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError();
                  }}
                  placeholder="Min 6 characters"
                  className={`w-full pl-10 pr-12 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${theme.textSecondary}`}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </motion.button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-2 space-y-2"
                >
                  <div className={`w-full h-2 rounded-full ${theme.bgTertiary} overflow-hidden`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width:
                          passwordStrength === "weak"
                            ? "33%"
                            : passwordStrength === "medium"
                            ? "66%"
                            : "100%",
                      }}
                      className={`h-full transition-all ${
                        passwordStrength === "weak"
                          ? "bg-red-500"
                          : passwordStrength === "medium"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                    />
                  </div>
                  <p
                    className={`text-xs font-medium ${
                      passwordStrength === "weak"
                        ? "text-red-600"
                        : passwordStrength === "medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    Password strength: <span className="capitalize">{passwordStrength}</span>
                  </p>
                </motion.div>
              )}
            </motion.div>

            {/* Confirm Password Input */}
            <motion.div variants={itemVariants}>
              <label className={`block text-sm font-semibold ${theme.text} mb-2`}>
                Confirm Password
              </label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${theme.textTertiary}`} />
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearError();
                  }}
                  placeholder="Confirm password"
                  className={`w-full pl-10 pr-12 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${theme.textSecondary}`}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </motion.button>
              </div>

              {/* Password Match Indicator */}
              {confirmPassword && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-xs mt-1 font-medium flex items-center gap-1 ${
                    passwordMatch ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {passwordMatch ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Passwords match
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4" />
                      Passwords don't match
                    </>
                  )}
                </motion.p>
              )}
            </motion.div>

            {/* Terms & Conditions */}
            <motion.div variants={itemVariants} className="flex items-start gap-3">
              <motion.input
                whileHover={{ scale: 1.1 }}
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 mt-1 text-blue-600 rounded focus:ring-2 cursor-pointer"
              />
              <label
                htmlFor="terms"
                className={`text-xs ${theme.textSecondary} cursor-pointer`}
              >
                I agree to the{" "}
                <span className={theme.accentText}>Terms of Service</span> and{" "}
                <span className={theme.accentText}>Privacy Policy</span>
              </label>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: isFormValid ? 1.02 : 1 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={!isFormValid || loading}
              className={`w-full py-3 ${theme.accent} text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg ${
                isFormValid ? "hover:opacity-90" : ""
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <div className={`flex-1 h-px ${theme.bgTertiary}`} />
            <span className={`text-slate-500 text-xs font-medium`}>Already a member?</span>
            <div className={`flex-1 h-px ${theme.bgTertiary}`} />
          </motion.div>

          {/* Sign In Link */}
          <motion.div variants={itemVariants} className="text-center">
            <p className={`${theme.textSecondary} text-sm`}>
              Already have an account?{" "}
              <Link
                to="/login"
                className={`${theme.accentText} font-semibold hover:underline transition-colors`}
              >
                Sign in
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default SignUp;
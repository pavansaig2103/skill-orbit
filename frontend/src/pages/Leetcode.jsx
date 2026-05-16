import { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProgressRing from "../components/ProgressRing";
import GlassCard from "../components/GlassCard";
import { useLeetcodeAnalysis } from "../hooks/useAPI";
import { Target, TrendingUp, Flame, Zap, Trophy } from "lucide-react";

function Leetcode() {
  const { theme } = useTheme();
  const { analyzeStats, loading } = useLeetcodeAnalysis();
  const [username, setUsername] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = useCallback(async () => {
    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }

    const result = await analyzeStats(username);
    if (result.success) {
      setData(result.data);
      setAnalyzed(true);
      setError(null);
      localStorage.setItem("leetcodeUsername", username);
    } else {
      setError(result.error);
      setAnalyzed(false);
    }
  }, [username, analyzeStats]);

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

  const displayData = data;
  const solved = displayData?.solved;
  const profile = displayData?.profile;

  // Calculate percentages
  const totalSolved = solved ? solved.easy + solved.medium + solved.hard : 0;

  return (
    <div className={`min-h-screen flex ${theme.bg} transition-all duration-300`}>
      <Sidebar />

      <div className="flex-1">
        <div className="p-8 max-w-7xl mx-auto w-full">
          <Header
            title="LeetCode Analytics"
            subtitle="Track your coding problem-solving progress"
          />

          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`mb-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
          >
            <label className={`block text-sm font-semibold ${theme.text} mb-3`}>
              LeetCode Username
            </label>
            <div className="flex gap-3">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="Enter LeetCode username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAnalyze()}
                className={`flex-1 px-4 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all`}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAnalyze}
                disabled={loading}
                className={`px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2`}
              >
                {loading ? "Analyzing..." : "Analyze"}
              </motion.button>
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm mt-2"
              >
                {error}
              </motion.p>
            )}
          </motion.div>

          {/* Results */}
          {analyzed && displayData && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Profile Header */}
              {profile && (
                <motion.div
                  variants={itemVariants}
                  className={`rounded-2xl overflow-hidden border ${theme.border}`}
                >
                  <div className={`${theme.bgSecondary} p-8`}>
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                      {/* Avatar */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring" }}
                        className="flex-shrink-0"
                      >
                        {profile.avatar ? (
                          <img
                            src={profile.avatar}
                            alt={profile.name}
                            className="w-32 h-32 rounded-full border-4 border-orange-500 shadow-lg"
                          />
                        ) : (
                          <div className="w-32 h-32 rounded-full border-4 border-orange-500 bg-orange-500/20 flex items-center justify-center">
                            <span className="text-4xl">💻</span>
                          </div>
                        )}
                      </motion.div>

                      {/* Profile Info */}
                      <div className="flex-1">
                        <h2 className={`text-4xl font-bold ${theme.text} mb-2`}>
                          {profile.name}
                        </h2>

                        <div className="flex flex-wrap gap-6 mb-4">
                          <div>
                            <p className={`text-sm ${theme.textSecondary}`}>
                              Global Rank
                            </p>
                            <p className={`text-3xl font-bold text-orange-500`}>
                              #{profile.ranking?.toLocaleString() || "N/A"}
                            </p>
                          </div>
                          <div>
                            <p className={`text-sm ${theme.textSecondary}`}>
                              Reputation
                            </p>
                            <p className={`text-3xl font-bold text-green-500`}>
                              {profile.reputation || "0"}
                            </p>
                          </div>
                        </div>

                        <p className={`${theme.textSecondary} text-sm`}>
                          Keep grinding and improving your coding skills! 🚀
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Main Stats */}
              <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  {
                    label: "Total Solved",
                    value: solved?.total || 0,
                    icon: Target,
                    color: "bg-green-600",
                    trend: "problems",
                  },
                  {
                    label: "Easy",
                    value: solved?.easy || 0,
                    icon: TrendingUp,
                    color: "bg-blue-600",
                    trend: "completed",
                  },
                  {
                    label: "Medium",
                    value: solved?.medium || 0,
                    icon: Zap,
                    color: "bg-yellow-600",
                    trend: "completed",
                  },
                  {
                    label: "Hard",
                    value: solved?.hard || 0,
                    icon: Trophy,
                    color: "bg-red-600",
                    trend: "completed",
                  },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className={`p-4 md:p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`${stat.color} p-2 rounded-lg`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <p className={`text-xs md:text-sm ${theme.textSecondary}`}>
                          {stat.label}
                        </p>
                      </div>
                      <p className={`text-2xl md:text-3xl font-bold ${theme.text}`}>
                        {stat.value}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Progress Breakdown */}
              <motion.div variants={itemVariants}>
                <h3 className={`text-2xl font-bold mb-6 ${theme.text}`}>
                  Difficulty Breakdown
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "Easy",
                      count: solved?.easy || 0,
                      color: "from-green-500 to-green-600",
                      bgColor: "bg-green-500/10",
                    },
                    {
                      name: "Medium",
                      count: solved?.medium || 0,
                      color: "from-yellow-500 to-yellow-600",
                      bgColor: "bg-yellow-500/10",
                    },
                    {
                      name: "Hard",
                      count: solved?.hard || 0,
                      color: "from-red-500 to-red-600",
                      bgColor: "bg-red-500/10",
                    },
                  ].map((difficulty, idx) => {
                    const percentage = totalSolved > 0 ? (difficulty.count / totalSolved) * 100 : 0;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`p-4 rounded-lg ${difficulty.bgColor} border ${theme.border}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className={`font-semibold ${theme.text}`}>
                            {difficulty.name}
                          </h4>
                          <span className={`text-sm font-bold text-${difficulty.name === "Easy" ? "green" : difficulty.name === "Medium" ? "yellow" : "red"}-500`}>
                            {difficulty.count} problems
                          </span>
                        </div>
                        <div className={`w-full h-3 rounded-full ${theme.bgTertiary} overflow-hidden`}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: idx * 0.1 }}
                            className={`h-full bg-gradient-to-r ${difficulty.color}`}
                          />
                        </div>
                        <p className={`text-xs ${theme.textSecondary} mt-2`}>
                          {percentage.toFixed(1)}% of total
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Detailed Stats */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Acceptance Rate */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <GlassCard>
                    <h3 className={`text-lg font-bold ${theme.text} mb-6`}>
                      Acceptance Rate
                    </h3>
                    <div className="flex justify-center">
                      <ProgressRing percentage={displayData.acceptance || 78} />
                    </div>
                    <p className={`text-center ${theme.textSecondary} text-sm mt-4`}>
                      You're performing at an {displayData.acceptance || 78}% acceptance rate
                    </p>
                  </GlassCard>
                </motion.div>

                {/* Current Streak */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <GlassCard>
                    <h3 className={`text-lg font-bold ${theme.text} mb-6 flex items-center gap-2`}>
                      <Flame className="w-5 h-5 text-orange-500" />
                      Current Streak
                    </h3>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, type: "spring" }}
                      className={`text-center p-6 rounded-lg ${theme.bgSecondary}`}
                    >
                      <p className={`text-5xl font-bold text-orange-500 mb-2`}>
                        {displayData.streak || 0}
                      </p>
                      <p className={`${theme.textSecondary}`}>Days</p>
                      <p className={`${theme.textSecondary} text-sm mt-3`}>
                        🔥 Keep the momentum going!
                      </p>
                    </motion.div>
                  </GlassCard>
                </motion.div>
              </div>
            </motion.div>
          )}

          {!analyzed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center py-16 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
            >
              <Target className={`w-12 h-12 mx-auto mb-4 ${theme.textSecondary}`} />
              <p className={`text-lg ${theme.textSecondary}`}>
                Enter a LeetCode username to get started
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Leetcode;

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useGithubAnalysis } from "../hooks/useAPI";
import { GitBranch, Star, Users, Loader, ExternalLink, Code } from "lucide-react";

function Github() {
  const { theme } = useTheme();
  const { analyzeProfile, loading } = useGithubAnalysis();
  const [username, setUsername] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = useCallback(async () => {
    if (!username.trim()) return;

    const result = await analyzeProfile(username);
    if (result.success) {
      setData(result.data);
      setAnalyzed(true);
      setError(null);
      localStorage.setItem("githubUsername", username);
    } else {
      setError(result.error);
      setAnalyzed(false);
    }
  }, [username, analyzeProfile]);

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

  const displayRepos = data?.repositories || [];
  const displayProfile = data?.profile;
  const displayStats = data?.stats;

  return (
    <div className={`min-h-screen flex ${theme.bg} transition-all duration-300`}>
      <Sidebar />

      <div className="flex-1">
        <div className="p-8 max-w-7xl mx-auto w-full">
          <Header
            title="GitHub Analysis"
            subtitle="Analyze your GitHub profile with AI insights"
          />

          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`mb-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
          >
            <label className={`block text-sm font-semibold ${theme.text} mb-3`}>
              GitHub Username
            </label>
            <div className="flex gap-3">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="Enter GitHub username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAnalyze()}
                className={`flex-1 px-4 py-3 rounded-lg border ${theme.border} ${theme.bgTertiary} ${theme.text} placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAnalyze}
                disabled={loading}
                className={`px-8 py-3 ${theme.accent} text-white font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2`}
              >
                {loading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze"
                )}
              </motion.button>
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </motion.div>

          {/* Results */}
          {analyzed && displayProfile && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Profile Card */}
              <motion.div variants={itemVariants} className={`rounded-2xl overflow-hidden border ${theme.border}`}>
                <div className={`${theme.bgSecondary} p-8`}>
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                    {/* Avatar */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                      className="flex-shrink-0"
                    >
                      <img
                        src={displayProfile.avatar}
                        alt={displayProfile.name}
                        className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-lg"
                      />
                    </motion.div>

                    {/* Profile Info */}
                    <div className="flex-1">
                      <h2 className={`text-4xl font-bold ${theme.text} mb-2`}>
                        {displayProfile.name}
                      </h2>
                      {displayProfile.bio && (
                        <p className={`${theme.textSecondary} text-lg mb-4`}>
                          "{displayProfile.bio}"
                        </p>
                      )}

                      <div className="flex flex-wrap gap-6 mb-6">
                        {displayProfile.location && (
                          <div className={`text-sm ${theme.textSecondary}`}>
                            📍 {displayProfile.location}
                          </div>
                        )}
                        <a
                          href={displayProfile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                        >
                          Visit GitHub
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className={`text-2xl font-bold text-blue-500`}>
                            {displayProfile.followers}
                          </p>
                          <p className={`text-sm ${theme.textSecondary}`}>Followers</p>
                        </div>
                        <div>
                          <p className={`text-2xl font-bold text-green-500`}>
                            {displayProfile.following}
                          </p>
                          <p className={`text-sm ${theme.textSecondary}`}>Following</p>
                        </div>
                        <div>
                          <p className={`text-2xl font-bold text-purple-500`}>
                            {displayProfile.publicRepos}
                          </p>
                          <p className={`text-sm ${theme.textSecondary}`}>Repos</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    label: "Repositories",
                    value: displayStats.total_repos?.toString() || "0",
                    icon: GitBranch,
                    color: "bg-blue-600",
                  },
                  {
                    label: "Total Stars",
                    value: displayStats.total_stars?.toString() || "0",
                    icon: Star,
                    color: "bg-yellow-600",
                  },
                  {
                    label: "Top Language",
                    value: displayStats.top_language || "Unknown",
                    icon: Code,
                    color: "bg-green-600",
                  },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className={`p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`${stat.color} p-3 rounded-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className={`text-2xl font-bold ${theme.text}`}>
                            {stat.value}
                          </p>
                          <p className={`${theme.textSecondary} text-sm`}>
                            {stat.label}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Repositories */}
              <motion.div variants={itemVariants}>
                <h3 className={`text-2xl font-bold mb-4 ${theme.text}`}>
                  Top Repositories
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {displayRepos.map((repo, idx) => (
                    <motion.a
                      key={idx}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ x: 5 }}
                      className={`p-4 rounded-lg ${theme.bgSecondary} border ${theme.border} hover:${theme.shadow} transition-all cursor-pointer block`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className={`font-semibold ${theme.text} flex items-center gap-2`}>
                            📦 {repo.name}
                          </h4>
                          {repo.description && (
                            <p className={`text-sm ${theme.textSecondary} mt-1`}>
                              {repo.description}
                            </p>
                          )}
                          <p className={`text-xs ${theme.textTertiary} mt-2`}>
                            {repo.language} • ⭐ {repo.stars} • 🍴 {repo.forks}
                          </p>
                        </div>
                        <ExternalLink className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Languages */}
              {displayStats.languages && Object.keys(displayStats.languages).length > 0 && (
                <motion.div variants={itemVariants}>
                  <h3 className={`text-2xl font-bold mb-4 ${theme.text}`}>
                    Languages Used
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(displayStats.languages).map(([lang, count], idx) => (
                      <motion.div
                        key={idx}
                        className={`p-4 rounded-lg ${theme.bgSecondary} border ${theme.border} text-center`}
                      >
                        <p className={`font-semibold ${theme.text}`}>{lang}</p>
                        <p className={`${theme.textSecondary} text-sm`}>
                          {count} repo{count > 1 ? "s" : ""}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {!analyzed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center py-16 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
            >
              <p className={`text-lg ${theme.textSecondary}`}>
                Enter a GitHub username and click "Analyze" to get started
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Github;

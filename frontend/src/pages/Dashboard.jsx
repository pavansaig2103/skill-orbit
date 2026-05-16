import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { GitBranch, Code2, Target, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [githubConnected, setGithubConnected] = useState(false);
  const [leetcodeConnected, setLeetcodeConnected] = useState(false);

  useEffect(() => {
    const github = localStorage.getItem("githubUsername");
    const leetcode = localStorage.getItem("leetcodeUsername");
    setGithubConnected(!!github);
    setLeetcodeConnected(!!leetcode);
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
    <div className={`min-h-screen flex ${theme.bg} transition-all duration-300`}>
      <Sidebar />

      <div className="flex-1">
        <div className="p-8 max-w-7xl mx-auto w-full">
          <Header
            title={`Welcome, ${user}! 👋`}
            subtitle="Your AI-powered developer career platform"
          />

          {/* Main CTA Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* GitHub & LeetCode Connection */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* GitHub Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-8 rounded-2xl border-2 ${
                  githubConnected
                    ? `${theme.bgSecondary} border-green-500`
                    : `${theme.bgSecondary} border-blue-500`
                } transition-all cursor-pointer group`}
                onClick={() => navigate("/github")}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600/20 rounded-lg">
                      <GitBranch className="w-8 h-8 text-blue-500" />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${theme.text}`}>
                        GitHub Profile
                      </h3>
                      <p className={`text-sm ${theme.textSecondary} mt-1`}>
                        {githubConnected ? "Connected" : "Connect your account"}
                      </p>
                    </div>
                  </div>
                  {githubConnected ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-blue-500" />
                  )}
                </div>

                <p className={`${theme.textSecondary} mb-6`}>
                  {githubConnected
                    ? "Your GitHub profile has been analyzed. View detailed insights and statistics."
                    : "Connect your GitHub account to analyze your repositories, languages, and contributions"}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                    githubConnected
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  {githubConnected ? "View Profile" : "Connect GitHub"}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>

              {/* LeetCode Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-8 rounded-2xl border-2 ${
                  leetcodeConnected
                    ? `${theme.bgSecondary} border-green-500`
                    : `${theme.bgSecondary} border-orange-500`
                } transition-all cursor-pointer group`}
                onClick={() => navigate("/leetcode")}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-600/20 rounded-lg">
                      <Code2 className="w-8 h-8 text-orange-500" />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${theme.text}`}>
                        LeetCode Stats
                      </h3>
                      <p className={`text-sm ${theme.textSecondary} mt-1`}>
                        {leetcodeConnected ? "Connected" : "Connect your account"}
                      </p>
                    </div>
                  </div>
                  {leetcodeConnected ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-orange-500" />
                  )}
                </div>

                <p className={`${theme.textSecondary} mb-6`}>
                  {leetcodeConnected
                    ? "Your LeetCode progress is being tracked. View your problem-solving stats."
                    : "Connect your LeetCode account to track problems solved, difficulty levels, and weak topics"}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                    leetcodeConnected
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-orange-600 hover:bg-orange-700 text-white"
                  }`}
                >
                  {leetcodeConnected ? "View Stats" : "Connect LeetCode"}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Status Banner */}
            {githubConnected && leetcodeConnected && (
              <motion.div
                variants={itemVariants}
                className={`p-6 rounded-xl ${theme.bgSecondary} border-l-4 border-green-500 bg-gradient-to-r from-green-500/10 to-transparent`}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <div>
                    <h4 className={`font-bold ${theme.text}`}>
                      ✨ Ready to Analyze!
                    </h4>
                    <p className={`${theme.textSecondary} text-sm`}>
                      Both profiles connected. Let's generate your personalized career roadmap and skill analysis.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Features Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                {
                  icon: "📊",
                  title: "Skill Gap Analysis",
                  desc: "Identify what skills you need for your career goal",
                  disabled: !githubConnected || !leetcodeConnected,
                  path: "/skills",
                },
                {
                  icon: "🗺️",
                  title: "Career Roadmap",
                  desc: "Get a personalized learning path for your role",
                  disabled: !githubConnected || !leetcodeConnected,
                  path: "/roadmap",
                },
                {
                  icon: "🤖",
                  title: "AI Career Coach",
                  desc: "Chat with AI for career guidance & tips",
                  disabled: false,
                  path: "/chat",
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={!feature.disabled ? { scale: 1.05 } : {}}
                  className={`p-6 rounded-xl ${theme.bgSecondary} border ${theme.border} cursor-pointer transition-all ${
                    feature.disabled ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  onClick={() => !feature.disabled && navigate(feature.path)}
                >
                  <p className="text-4xl mb-3">{feature.icon}</p>
                  <h4 className={`font-bold ${theme.text} mb-2`}>
                    {feature.title}
                  </h4>
                  <p className={`text-sm ${theme.textSecondary}`}>
                    {feature.desc}
                  </p>
                  {feature.disabled && (
                    <p className="text-xs text-red-500 mt-3">
                      ⚠️ Connect GitHub & LeetCode first
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Info Section */}
            <motion.div
              variants={itemVariants}
              className={`p-8 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
            >
              <h4 className={`font-bold text-lg ${theme.text} mb-4`}>
                🚀 How It Works
              </h4>
              <div className={`space-y-3 ${theme.textSecondary} text-sm`}>
                <p>
                  <span className="font-semibold text-blue-500">1. Connect:</span> Link your GitHub & LeetCode accounts
                </p>
                <p>
                  <span className="font-semibold text-orange-500">2. Analyze:</span> We'll fetch your data and profile
                </p>
                <p>
                  <span className="font-semibold text-green-500">3. Generate:</span> Get personalized career roadmaps
                </p>
                <p>
                  <span className="font-semibold text-purple-500">4. Execute:</span> Follow your roadmap and track progress
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

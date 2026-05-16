import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import GlassCard from "../components/GlassCard";
import { CheckCircle, AlertCircle, Zap, TrendingUp, Code, Target } from "lucide-react";

function Skills() {
  const { theme } = useTheme();
  const [selectedRole, setSelectedRole] = useState("fullstack");
  const [loading, setLoading] = useState(false);

  // Sample skill data based on career goals
  const skillsMap = {
    frontend: {
      title: "Frontend Developer",
      icon: "🎨",
      current: ["React", "JavaScript", "CSS", "HTML"],
      missing: ["TypeScript", "Next.js", "Testing", "Performance"],
      proficiency: 65,
    },
    backend: {
      title: "Backend Developer",
      icon: "⚙️",
      current: ["Node.js", "JavaScript", "HTTP/REST"],
      missing: ["Databases", "SQL", "Authentication", "Microservices"],
      proficiency: 50,
    },
    fullstack: {
      title: "Full Stack Developer",
      icon: "🌐",
      current: ["JavaScript", "React", "Web Basics"],
      missing: ["Backend", "Databases", "DevOps", "System Design"],
      proficiency: 55,
    },
    devops: {
      title: "DevOps Engineer",
      icon: "🚀",
      current: ["Linux", "Bash", "Git"],
      missing: ["Docker", "Kubernetes", "Cloud", "CI/CD"],
      proficiency: 40,
    },
  };

  const currentSkillData = skillsMap[selectedRole];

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
            title="Skills & Competencies"
            subtitle="Analyze your current skills and identify gaps"
          />

          {/* Role Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
          >
            <h3 className={`text-lg font-semibold ${theme.text} mb-4`}>
              Select Your Target Role
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(skillsMap).map(([key, data]) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedRole(key)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedRole === key
                      ? `${theme.accent} text-white border-current`
                      : `${theme.bgTertiary} ${theme.text} border-transparent`
                  }`}
                >
                  <p className="text-2xl mb-2">{data.icon}</p>
                  <p className="text-sm font-semibold">{data.title.split(" ")[0]}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Header Card */}
            <motion.div
              variants={itemVariants}
              className={`rounded-2xl p-8 ${theme.bgSecondary} border ${theme.border}`}
            >
              <div className="flex items-center gap-6 mb-6">
                <span className="text-5xl">{currentSkillData.icon}</span>
                <div>
                  <h2 className={`text-3xl font-bold ${theme.text}`}>
                    {currentSkillData.title}
                  </h2>
                  <p className={`${theme.textSecondary} mt-2`}>
                    Building a roadmap for your career
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className={`text-sm font-semibold ${theme.text}`}>
                    Skill Proficiency
                  </p>
                  <p className={`text-sm font-bold text-blue-500`}>
                    {currentSkillData.proficiency}%
                  </p>
                </div>
                <div className={`w-full h-4 rounded-full ${theme.bgTertiary} overflow-hidden`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${currentSkillData.proficiency}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>
              </div>
            </motion.div>

            {/* Current Skills */}
            <motion.div variants={itemVariants}>
              <h3 className={`text-2xl font-bold ${theme.text} mb-4 flex items-center gap-2`}>
                <CheckCircle className="w-6 h-6 text-green-500" />
                Skills You Have
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {currentSkillData.current.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className={`p-4 rounded-lg ${theme.bgSecondary} border border-green-500/30 bg-green-500/5`}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className={`font-semibold ${theme.text}`}>{skill}</span>
                    </div>
                    <p className={`text-xs ${theme.textSecondary} mt-1`}>
                      ✓ Proficient
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Missing Skills */}
            <motion.div variants={itemVariants}>
              <h3 className={`text-2xl font-bold ${theme.text} mb-4 flex items-center gap-2`}>
                <AlertCircle className="w-6 h-6 text-orange-500" />
                Skills to Acquire
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {currentSkillData.missing.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className={`p-4 rounded-lg ${theme.bgSecondary} border border-orange-500/30 bg-orange-500/5`}
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-500" />
                      <span className={`font-semibold ${theme.text}`}>{skill}</span>
                    </div>
                    <p className={`text-xs ${theme.textSecondary} mt-1`}>
                      Priority: High
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Learning Recommendations */}
            <motion.div variants={itemVariants}>
              <h3 className={`text-2xl font-bold ${theme.text} mb-4 flex items-center gap-2`}>
                <Zap className="w-6 h-6 text-yellow-500" />
                Next Steps
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Online Courses",
                    desc: "Take structured courses on Udemy or Coursera",
                    icon: "📚",
                  },
                  {
                    title: "Build Projects",
                    desc: "Create real projects to gain hands-on experience",
                    icon: "🏗️",
                  },
                  {
                    title: "Practice Problems",
                    desc: "Solve LeetCode problems daily for DSA",
                    icon: "🧩",
                  },
                  {
                    title: "Open Source",
                    desc: "Contribute to GitHub projects in your stack",
                    icon: "🐙",
                  },
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className={`p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
                  >
                    <p className="text-3xl mb-3">{step.icon}</p>
                    <h4 className={`font-semibold ${theme.text} mb-2`}>
                      {step.title}
                    </h4>
                    <p className={`text-sm ${theme.textSecondary}`}>
                      {step.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div variants={itemVariants}>
              <h3 className={`text-2xl font-bold ${theme.text} mb-4 flex items-center gap-2`}>
                <TrendingUp className="w-6 h-6 text-green-500" />
                Expected Timeline
              </h3>
              <GlassCard>
                <div className="space-y-4">
                  {[
                    { month: "Month 1-2", goal: "Foundation & Basics", progress: 100 },
                    { month: "Month 3-4", goal: "Intermediate Concepts", progress: 60 },
                    { month: "Month 5-6", goal: "Advanced Topics & Projects", progress: 30 },
                    { month: "Month 7-8", goal: "Interview Prep & Polish", progress: 0 },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-2">
                        <p className={`font-semibold ${theme.text}`}>
                          {item.month}: {item.goal}
                        </p>
                        <span className={`text-sm font-bold text-blue-500`}>
                          {item.progress}%
                        </span>
                      </div>
                      <div className={`w-full h-3 rounded-full ${theme.bgTertiary} overflow-hidden`}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.progress}%` }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Skills;

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Download, Share2, Edit2, Copy, Check } from "lucide-react";

function Resume() {
  const { theme } = useTheme();
  const { user, email } = useAuth();
  const [copied, setCopied] = useState(false);
  const [resumeData] = useState({
    fullName: user || "Developer Name",
    email: email || "dev@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Full Stack Developer with 3+ years of experience building scalable web applications and leading technical teams.",
    experience: [
      {
        title: "Senior Full Stack Developer",
        company: "Tech Corp",
        duration: "2022 - Present",
        description:
          "Led development of microservices architecture, improved API performance by 40%, mentored junior developers",
      },
      {
        title: "Full Stack Developer",
        company: "StartUp Inc",
        duration: "2020 - 2022",
        description:
          "Built and maintained React and Node.js applications serving 50k+ users, implemented CI/CD pipelines",
      },
      {
        title: "Junior Developer",
        company: "Code Solutions",
        duration: "2019 - 2020",
        description:
          "Developed web applications using JavaScript and HTML/CSS, fixed bugs and optimized frontend performance",
      },
    ],
    education: [
      {
        degree: "B.S. Computer Science",
        school: "University of California",
        year: "2020",
        details: "GPA: 3.8, Dean's List",
      },
      {
        degree: "Full Stack Web Development Bootcamp",
        school: "Coding Bootcamp",
        year: "2019",
        details: "Intensive 12-week program",
      },
    ],
    skills: [
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "AWS",
      "System Design",
      "TypeScript",
      "Next.js",
      "GraphQL",
      "CI/CD",
    ],
  });

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(resumeData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [resumeData.email]);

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
        <div className="p-8 max-w-5xl mx-auto w-full">
          <Header
            title="AI Resume Builder"
            subtitle="Build your professional resume with AI assistance"
          />

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-3 mb-8 flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${theme.accent} text-white font-semibold hover:opacity-90 transition-all`}
            >
              <Download className="w-4 h-4" />
              Download PDF
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-all`}
            >
              <Share2 className="w-4 h-4" />
              Share
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${theme.bgSecondary} ${theme.text} font-semibold hover:${theme.bgTertiary} transition-all`}
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </motion.button>
          </motion.div>

          {/* Resume Preview */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`p-12 rounded-xl ${theme.card} border ${theme.border} shadow-2xl space-y-8`}
          >
            {/* Header */}
            <motion.div
              variants={itemVariants}
              className={`border-b pb-6 ${theme.border}`}
            >
              <h1 className={`text-4xl font-bold ${theme.text} mb-2`}>
                {resumeData.fullName}
              </h1>
              <div className={`flex flex-wrap gap-4 text-sm ${theme.textSecondary} mb-4`}>
                <motion.button
                  whileHover={{ color: "#3b82f6" }}
                  onClick={copyEmail}
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                >
                  {resumeData.email}
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </motion.button>
                <span>•</span>
                <span>{resumeData.phone}</span>
                <span>•</span>
                <span>{resumeData.location}</span>
              </div>
              <p className={`${theme.text} leading-relaxed`}>
                {resumeData.bio}
              </p>
            </motion.div>

            {/* Experience */}
            <motion.div variants={itemVariants}>
              <h2 className={`text-2xl font-bold mb-4 ${theme.text}`}>
                💼 Experience
              </h2>
              <div className="space-y-6">
                {resumeData.experience.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className={`text-lg font-bold ${theme.text}`}>
                          {exp.title}
                        </h3>
                        <p className={`${theme.accentText} font-semibold`}>
                          {exp.company}
                        </p>
                      </div>
                      <p className={`text-sm ${theme.textSecondary}`}>
                        {exp.duration}
                      </p>
                    </div>
                    <p className={`${theme.textSecondary}`}>
                      {exp.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div variants={itemVariants}>
              <h2 className={`text-2xl font-bold mb-4 ${theme.text}`}>
                🎓 Education
              </h2>
              <div className="space-y-4">
                {resumeData.education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className={`font-bold ${theme.text}`}>
                          {edu.degree}
                        </h3>
                        <p className={`${theme.accentText} font-semibold`}>
                          {edu.school}
                        </p>
                        <p className={`text-sm ${theme.textSecondary}`}>
                          {edu.details}
                        </p>
                      </div>
                      <p className={`text-sm ${theme.textSecondary}`}>
                        {edu.year}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div variants={itemVariants}>
              <h2 className={`text-2xl font-bold mb-4 ${theme.text}`}>
                ⚡ Technical Skills
              </h2>
              <motion.div
                className="flex flex-wrap gap-3"
                variants={containerVariants}
              >
                {resumeData.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${theme.accentLight} ${theme.accentText} border ${theme.border} cursor-pointer transition-all`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
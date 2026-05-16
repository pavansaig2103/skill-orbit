import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { CheckCircle, Lock, Flame, Target } from "lucide-react";

function Roadmap() {
  const { theme } = useTheme();
  const [selectedRole, setSelectedRole] = useState("fullstack");
  const [expandedWeek, setExpandedWeek] = useState(null);

  // Roadmap data for different roles
  const roadmaps = {
    frontend: {
      title: "Frontend Developer Roadmap",
      duration: 12,
      weeks: [
        {
          week: "1-2",
          title: "HTML & CSS Foundations",
          topics: ["HTML5 Basics", "CSS Flexbox", "CSS Grid", "Responsive Design"],
          tasks: ["Build 5 static websites", "Master media queries", "Create responsive layouts"],
          difficulty: "Beginner",
        },
        {
          week: "3-4",
          title: "JavaScript Fundamentals",
          topics: ["Variables & Data Types", "Functions", "DOM Manipulation", "Events"],
          tasks: ["20 LeetCode Easy problems", "Interactive UI projects", "Event handling"],
          difficulty: "Beginner",
        },
        {
          week: "5-6",
          title: "Advanced JavaScript",
          topics: ["Closures", "Promises", "Async/Await", "ES6+ Features"],
          tasks: ["30 LeetCode problems", "Async projects", "Promise chains"],
          difficulty: "Intermediate",
        },
        {
          week: "7-9",
          title: "React Basics",
          topics: ["Components", "JSX", "State & Props", "Hooks"],
          tasks: ["Complete React tutorial", "Build 3 React apps", "Master hooks"],
          difficulty: "Intermediate",
        },
        {
          week: "10-11",
          title: "React Advanced",
          topics: ["Context API", "Redux", "React Router", "Performance"],
          tasks: ["Build complex app", "Implement state management", "Optimize performance"],
          difficulty: "Intermediate",
        },
        {
          week: "12",
          title: "Projects & Deployment",
          topics: ["Next.js", "Vercel", "Testing", "Portfolio"],
          tasks: ["Build 2 projects", "Deploy to Vercel", "Create portfolio"],
          difficulty: "Advanced",
        },
      ],
    },
    backend: {
      title: "Backend Developer Roadmap",
      duration: 12,
      weeks: [
        {
          week: "1-2",
          title: "Node.js & Express Basics",
          topics: ["Node.js Fundamentals", "Express Setup", "Routing", "Middleware"],
          tasks: ["Build simple API", "Handle requests/responses", "Middleware chains"],
          difficulty: "Beginner",
        },
        {
          week: "3-4",
          title: "Database Fundamentals",
          topics: ["SQL Basics", "Database Design", "Normalization", "Queries"],
          tasks: ["Design 2 schemas", "Write SQL queries", "Optimize queries"],
          difficulty: "Beginner",
        },
        {
          week: "5-6",
          title: "MongoDB & NoSQL",
          topics: ["MongoDB Basics", "Schemas", "Indexing", "Aggregation"],
          tasks: ["Build MongoDB API", "Practice queries", "Indexing"],
          difficulty: "Intermediate",
        },
        {
          week: "7-9",
          title: "REST API Development",
          topics: ["CRUD Operations", "Authentication", "Authorization", "Validation"],
          tasks: ["Build complete API", "JWT authentication", "Input validation"],
          difficulty: "Intermediate",
        },
        {
          week: "10-11",
          title: "Advanced Backend",
          topics: ["Microservices", "Caching", "Message Queues", "Testing"],
          tasks: ["Build scalable API", "Add caching layer", "Unit tests"],
          difficulty: "Advanced",
        },
        {
          week: "12",
          title: "Deployment & DevOps",
          topics: ["Docker", "AWS/Heroku", "CI/CD", "Monitoring"],
          tasks: ["Containerize app", "Deploy to production", "Set up monitoring"],
          difficulty: "Advanced",
        },
      ],
    },
    fullstack: {
      title: "Full Stack Developer Roadmap",
      duration: 12,
      weeks: [
        {
          week: "1-2",
          title: "Frontend Foundations",
          topics: ["HTML/CSS", "JavaScript Basics"],
          tasks: ["Build static sites", "DOM manipulation", "Responsive design"],
          difficulty: "Beginner",
        },
        {
          week: "3-4",
          title: "React Basics",
          topics: ["Components", "JSX", "State & Props", "Hooks"],
          tasks: ["2 React apps", "Master hooks", "Component design"],
          difficulty: "Beginner",
        },
        {
          week: "5-6",
          title: "Backend Foundations",
          topics: ["Node.js", "Express", "API Basics"],
          tasks: ["Build REST API", "Handle requests", "Error handling"],
          difficulty: "Intermediate",
        },
        {
          week: "7-8",
          title: "Databases",
          topics: ["SQL", "MongoDB", "Database Design"],
          tasks: ["Design schema", "CRUD operations", "Migrations"],
          difficulty: "Intermediate",
        },
        {
          week: "9-10",
          title: "Full Stack Integration",
          topics: ["Authentication", "API Integration", "Deployment"],
          tasks: ["JWT auth", "Connect frontend/backend", "Deploy app"],
          difficulty: "Intermediate",
        },
        {
          week: "11-12",
          title: "Polish & Scale",
          topics: ["Testing", "Performance", "DevOps"],
          tasks: ["Write tests", "Optimize performance", "Production setup"],
          difficulty: "Advanced",
        },
      ],
    },
    devops: {
      title: "DevOps Engineer Roadmap",
      duration: 12,
      weeks: [
        {
          week: "1-2",
          title: "Linux & Networking",
          topics: ["Linux Basics", "Command Line", "Networking Concepts"],
          tasks: ["Master bash", "Network setup", "System administration"],
          difficulty: "Beginner",
        },
        {
          week: "3-4",
          title: "Version Control",
          topics: ["Git", "GitHub", "Branching Strategies"],
          tasks: ["Git workflows", "PR management", "CI/CD basics"],
          difficulty: "Beginner",
        },
        {
          week: "5-6",
          title: "Docker Containerization",
          topics: ["Docker Basics", "Containers", "Docker Compose"],
          tasks: ["Create Dockerfiles", "Multi-container apps", "Optimization"],
          difficulty: "Intermediate",
        },
        {
          week: "7-8",
          title: "Kubernetes Orchestration",
          topics: ["K8s Basics", "Deployments", "Services"],
          tasks: ["Deploy to K8s", "Pod management", "Scaling"],
          difficulty: "Intermediate",
        },
        {
          week: "9-10",
          title: "Cloud Platforms",
          topics: ["AWS", "CI/CD Pipelines", "Monitoring"],
          tasks: ["AWS deployment", "Jenkins/GitHub Actions", "Logs & alerts"],
          difficulty: "Advanced",
        },
        {
          week: "11-12",
          title: "Infrastructure as Code",
          topics: ["Terraform", "Ansible", "Infrastructure"],
          tasks: ["IaC scripts", "Automation", "Production deployment"],
          difficulty: "Advanced",
        },
      ],
    },
  };

  const currentRoadmap = roadmaps[selectedRole];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className={`min-h-screen flex ${theme.bg} transition-all duration-300`}>
      <Sidebar />

      <div className="flex-1">
        <div className="p-8 max-w-7xl mx-auto w-full">
          <Header
            title="Learning Roadmap"
            subtitle="Week-by-week guide to master your target role"
          />

          {/* Role Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
          >
            <h3 className={`text-lg font-semibold ${theme.text} mb-4`}>
              Select Career Path
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(roadmaps).map(([key, data]) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedRole(key);
                    setExpandedWeek(null);
                  }}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    selectedRole === key
                      ? `${theme.accent} text-white border-current`
                      : `${theme.bgTertiary} ${theme.text} border-transparent`
                  }`}
                >
                  <p className="text-2xl mb-2">
                    {key === "frontend" && "🎨"}
                    {key === "backend" && "⚙️"}
                    {key === "fullstack" && "🌐"}
                    {key === "devops" && "🚀"}
                  </p>
                  <p className="text-sm font-semibold line-clamp-2">
                    {data.title.split(" ")[0]}
                  </p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Timeline Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className={`text-3xl font-bold ${theme.text}`}>
                  {currentRoadmap.title}
                </h2>
                <p className={`${theme.textSecondary} mt-2`}>
                  {currentRoadmap.duration} weeks to mastery
                </p>
              </div>
              <div className="text-right">
                <p className={`text-4xl font-bold text-blue-500`}>
                  {currentRoadmap.duration}w
                </p>
                <p className={`${theme.textSecondary} text-sm`}>Duration</p>
              </div>
            </div>
          </motion.div>

          {/* Roadmap Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {currentRoadmap.weeks.map((week, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  onClick={() =>
                    setExpandedWeek(expandedWeek === idx ? null : idx)
                  }
                  className={`p-6 rounded-xl border cursor-pointer transition-all ${
                    expandedWeek === idx
                      ? `${theme.bgSecondary} border-blue-500 bg-blue-500/5`
                      : `${theme.bgSecondary} border-transparent`
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        idx < 2 ? "bg-green-500/20" :
                        idx < 4 ? "bg-blue-500/20" :
                        idx < 6 ? "bg-purple-500/20" : "bg-orange-500/20"
                      }`}>
                        <span className={`text-lg font-bold ${
                          idx < 2 ? "text-green-600" :
                          idx < 4 ? "text-blue-600" :
                          idx < 6 ? "text-purple-600" : "text-orange-600"
                        }`}>
                          {idx + 1}
                        </span>
                      </div>
                      <div>
                        <p className={`text-sm font-semibold ${theme.textSecondary}`}>
                          Week {week.week}
                        </p>
                        <h3 className={`text-lg font-bold ${theme.text}`}>
                          {week.title}
                        </h3>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      week.difficulty === "Beginner" ? "bg-green-500/20 text-green-700" :
                      week.difficulty === "Intermediate" ? "bg-blue-500/20 text-blue-700" :
                      "bg-orange-500/20 text-orange-700"
                    }`}>
                      {week.difficulty}
                    </span>
                  </div>

                  {/* Expanded Content */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: expandedWeek === idx ? 1 : 0,
                      height: expandedWeek === idx ? "auto" : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 space-y-4">
                      <div>
                        <h4 className={`font-semibold ${theme.text} mb-2`}>Topics</h4>
                        <div className="flex flex-wrap gap-2">
                          {week.topics.map((topic, i) => (
                            <span
                              key={i}
                              className={`px-3 py-1 rounded-full text-xs ${theme.bgTertiary} ${theme.text}`}
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className={`font-semibold ${theme.text} mb-2 flex items-center gap-2`}>
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          Tasks
                        </h4>
                        <ul className="space-y-2">
                          {week.tasks.map((task, i) => (
                            <li
                              key={i}
                              className={`text-sm ${theme.textSecondary} flex items-start gap-2`}
                            >
                              <span className="text-green-500 mt-1">✓</span>
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`mt-8 p-6 rounded-xl ${theme.bgSecondary} border ${theme.border}`}
          >
            <h3 className={`text-lg font-bold ${theme.text} mb-4 flex items-center gap-2`}>
              <Flame className="w-5 h-5 text-orange-500" />
              Pro Tips
            </h3>
            <ul className="space-y-3">
              {[
                "Commit 2-3 hours daily to learning",
                "Build projects alongside learning",
                "Review concepts every week",
                "Join communities and network",
                "Document your progress",
              ].map((tip, i) => (
                <li key={i} className={`flex items-start gap-3 ${theme.textSecondary} text-sm`}>
                  <span className="text-orange-500 mt-1">⭐</span>
                  {tip}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Roadmap;

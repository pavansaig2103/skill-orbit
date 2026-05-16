import express from "express";

const router = express.Router();

// Roadmap templates
const templates = {
  frontend: {
    title: "Frontend Developer Roadmap",
    duration: 12,
    weeks: [
      {
        week: 1,
        title: "HTML & CSS Fundamentals",
        topics: ["HTML5 basics", "CSS Flexbox", "CSS Grid", "Responsive Design"],
        tasks: ["Build 5 static websites", "Master media queries"],
      },
      {
        week: 2,
        title: "JavaScript Fundamentals",
        topics: ["Variables & Data Types", "Functions", "DOM Manipulation", "Events"],
        tasks: ["20 LeetCode Easy problems", "Build interactive UI with vanilla JS"],
      },
      {
        week: 3,
        title: "Advanced JavaScript",
        topics: ["Closures", "Promises", "Async/Await", "ES6+ Features"],
        tasks: ["30 LeetCode problems", "Build projects with async"],
      },
      {
        week: 4,
        title: "React Basics",
        topics: ["Components", "JSX", "State & Props", "Hooks"],
        tasks: ["Complete React tutorial", "Build 2 small React apps"],
      },
      {
        week: "5-8",
        title: "React Advanced",
        topics: ["Context API", "Redux", "React Router", "Performance"],
        tasks: ["Build 2 complex React projects", "Implement state management"],
      },
      {
        week: "9-12",
        title: "Full Projects & Deployment",
        topics: ["Next.js", "Vercel", "Testing", "Portfolio"],
        tasks: ["Build 2-3 production-ready projects", "Deploy to production"],
      },
    ],
  },
  backend: {
    title: "Backend Developer Roadmap",
    duration: 12,
    weeks: [
      {
        week: 1,
        title: "Node.js & Express Basics",
        topics: ["Node.js fundamentals", "Express setup", "Routing", "Middleware"],
        tasks: ["Build simple API", "Handle requests/responses"],
      },
      {
        week: 2,
        title: "Database Fundamentals",
        topics: ["SQL basics", "Database design", "Normalization", "Queries"],
        tasks: ["Design 2 databases", "Write SQL queries"],
      },
      {
        week: 3,
        title: "MongoDB & NoSQL",
        topics: ["MongoDB basics", "Schemas", "Indexing", "Aggregation"],
        tasks: ["Build MongoDB API", "Practice queries"],
      },
      {
        week: "4-6",
        title: "REST API Development",
        topics: ["CRUD operations", "Authentication", "Authorization", "Validation"],
        tasks: ["Build complete REST API", "Add JWT authentication"],
      },
      {
        week: "7-10",
        title: "Advanced Backend",
        topics: ["Microservices", "Caching", "Message Queues", "Testing"],
        tasks: ["Build scalable API", "Add caching layer"],
      },
      {
        week: "11-12",
        title: "Deployment & DevOps",
        topics: ["Docker", "AWS/Heroku", "CI/CD", "Monitoring"],
        tasks: ["Containerize application", "Deploy to production"],
      },
    ],
  },
  fullstack: {
    title: "Full Stack Developer Roadmap",
    duration: 16,
    weeks: [
      {
        week: "1-4",
        title: "Frontend Foundations",
        topics: ["HTML/CSS", "JavaScript", "React Basics"],
        tasks: ["Build 3 static projects", "Learn React fundamentals"],
      },
      {
        week: "5-8",
        title: "Backend Foundations",
        topics: ["Node.js", "Express", "Databases"],
        tasks: ["Build REST API", "Design database schema"],
      },
      {
        week: "9-12",
        title: "Integration & Advanced",
        topics: ["Full stack integration", "Authentication", "Deployment"],
        tasks: ["Build 2 full-stack projects", "Deploy applications"],
      },
      {
        week: "13-16",
        title: "Professional Development",
        topics: ["System design", "Best practices", "Testing", "Portfolio"],
        tasks: ["Build portfolio", "Contribute to open source"],
      },
    ],
  },
  devops: {
    title: "DevOps Engineer Roadmap",
    duration: 12,
    weeks: [
      { week: "1-2", title: "Linux & Networking", topics: ["Linux basics", "Networking"] },
      { week: "3-4", title: "Docker", topics: ["Containerization", "Docker Compose"] },
      { week: "5-6", title: "Kubernetes", topics: ["Orchestration", "Deployments"] },
      { week: "7-9", title: "Cloud Platforms", topics: ["AWS", "CI/CD", "Monitoring"] },
      { week: "10-12", title: "IaC & Automation", topics: ["Terraform", "Ansible"] },
    ],
  },
};

// Generate roadmap
router.post("/generate", (req, res) => {
  const { role, experience_level = "intermediate", duration_weeks = 12 } = req.body;

  if (!role) {
    return res.status(400).json({ detail: "Role required" });
  }

  const template = templates[role.toLowerCase()];
  if (!template) {
    return res.status(404).json({ detail: "Roadmap template not found" });
  }

  res.json({
    data: {
      role,
      experienceLevel: experience_level,
      totalWeeks: template.duration,
      title: template.title,
      weeks: template.weeks,
      milestones: [
        `Week ${Math.floor(template.duration / 3)}: 1/3 complete`,
        `Week ${Math.floor((template.duration * 2) / 3)}: 2/3 complete`,
        `Week ${template.duration}: Roadmap complete! Ready for interviews`,
      ],
    },
  });
});

// Get template
router.get("/:role", (req, res) => {
  const { role } = req.params;

  const template = templates[role.toLowerCase()];
  if (!template) {
    return res.status(404).json({ detail: "Template not found" });
  }

  res.json({ data: template });
});

// Get weekly goals
router.post("/weekly-goals", (req, res) => {
  const { role, experience_level = "intermediate" } = req.body;

  const goals = {
    easy: 5,
    medium: 10,
    hard: 3,
    projects: 1,
  };

  const adjustedGoals = {
    beginner: { easy: 10, medium: 5, hard: 0, projects: 0.5 },
    intermediate: { easy: 5, medium: 10, hard: 3, projects: 1 },
    advanced: { easy: 0, medium: 15, hard: 10, projects: 2 },
  };

  res.json({
    data: {
      week: 1,
      role,
      goals: adjustedGoals[experience_level] || goals,
      deadline: "7 days",
    },
  });
});

export default router;

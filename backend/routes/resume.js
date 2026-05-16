import express from "express";

const router = express.Router();

// Analyze resume
router.post("/analyze", (req, res) => {
  const { resume_text, target_role } = req.body;

  if (!resume_text) {
    return res.status(400).json({ detail: "Resume text required" });
  }

  res.json({
    data: {
      score: 75,
      targetRole: target_role || "Software Engineer",
      strengths: ["Good project experience", "Strong technical skills", "Clear structure"],
      improvements: ["Add metrics to achievements", "Include more technical details", "Highlight impact"],
      keywordsMissing: ["System Design", "Cloud platforms", "DevOps"],
      match: "75%",
    },
  });
});

// Upload resume
router.post("/upload", (req, res) => {
  res.json({
    data: {
      message: "Resume uploaded successfully",
      status: "processing",
    },
  });
});

// Get improvement suggestions
router.post("/improve-suggestions", (req, res) => {
  const { resume_text } = req.body;

  if (!resume_text) {
    return res.status(400).json({ detail: "Resume text required" });
  }

  res.json({
    data: {
      suggestions: [
        "Quantify your achievements with metrics",
        "Add technologies and tools used in projects",
        "Include relevant certifications",
        "Add GitHub links to projects",
        "Highlight leadership and teamwork examples",
        "Use action verbs like 'Implemented', 'Optimized'",
      ],
    },
  });
});

// Get template
router.get("/templates/:role", (req, res) => {
  const { role } = req.params;

  const templates = {
    frontend: `Frontend Developer Resume\n\nSkills: React, Vue, TypeScript, CSS, JavaScript\n\nProjects:\n- E-commerce website with React\n- Portfolio website\n\nExperience:\n- Frontend Developer (2 years)`,
    backend: `Backend Developer Resume\n\nSkills: Node.js, Python, Java, PostgreSQL, MongoDB\n\nProjects:\n- REST API with Express\n- Microservices architecture\n\nExperience:\n- Backend Developer (2 years)`,
    fullstack: `Full Stack Developer Resume\n\nSkills: React, Node.js, TypeScript, PostgreSQL\n\nProjects:\n- Full-stack e-commerce\n- SaaS application\n\nExperience:\n- Full Stack Developer (2-3 years)`,
  };

  const template = templates[role.toLowerCase()] || templates.fullstack;

  res.json({ data: { template } });
});

export default router;

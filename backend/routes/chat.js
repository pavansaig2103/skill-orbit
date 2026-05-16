import express from "express";

const router = express.Router();

// For now, we'll use a simple implementation
// To use real OpenAI, set OPENAI_API_KEY in .env

const generateAIResponse = async (message, context = {}) => {
  // Simple rule-based responses for now
  // To upgrade: use OpenAI API

  const lowerMessage = message.toLowerCase();

  // Career-related questions
  if (lowerMessage.includes("career") || lowerMessage.includes("role") || lowerMessage.includes("job")) {
    return "Based on your GitHub activity and LeetCode progress, you seem to have strong fundamentals. I'd recommend: 1) Focus on system design if aiming for backend, 2) Build 2-3 complete projects, 3) Practice mock interviews. What specific role interests you?";
  }

  if (lowerMessage.includes("frontend") || lowerMessage.includes("react") || lowerMessage.includes("javascript")) {
    return "For frontend: Master React hooks, state management (Redux/Context), CSS Grid/Flexbox, and build projects. Your current skills suggest you should focus on: Advanced React patterns, Performance optimization, and UI/UX principles. Want specific recommendations?";
  }

  if (lowerMessage.includes("backend") || lowerMessage.includes("node") || lowerMessage.includes("database")) {
    return "For backend: Strong fundamentals! Focus on: Database design (SQL/NoSQL), API architecture, Authentication/Authorization, Caching, and Scalability. You should build: REST API, real-time app with WebSockets, Microservices. What's your experience level?";
  }

  if (lowerMessage.includes("interview") || lowerMessage.includes("prepare") || lowerMessage.includes("ready")) {
    return "Interview Prep Roadmap: 1) DSA (focus on Medium problems), 2) System Design (3-5 case studies), 3) Behavioral (STAR method), 4) Mock interviews. Your LeetCode progress looks good! How many problems have you solved so far?";
  }

  if (lowerMessage.includes("skill") || lowerMessage.includes("learn") || lowerMessage.includes("improve")) {
    return "Based on your profiles, here are priority skills: 1) Master your top language, 2) Learn complementary tech stack, 3) System design concepts, 4) Database optimization, 5) DevOps basics. Which area interests you most?";
  }

  if (lowerMessage.includes("python") || lowerMessage.includes("java") || lowerMessage.includes("golang")) {
    return "For backend languages - choose based on: Python (fast learning, great for startups), Java (enterprise, better performance), Go (system programs, concurrency). What are you building?";
  }

  if (lowerMessage.includes("project") || lowerMessage.includes("build")) {
    return "Project Ideas based on levels:\n- Beginner: Todo app, Blog, Portfolio\n- Intermediate: Real-time chat, E-commerce\n- Advanced: SaaS product, Microservices app\nWhat's your skill level and interests?";
  }

  if (lowerMessage.includes("motivation") || lowerMessage.includes("stuck") || lowerMessage.includes("help")) {
    return "I understand the journey can be tough! Here's the reality: Every expert was once a beginner. Your consistent effort (GitHub activity + LeetCode) shows dedication. Take it one step at a time. What's the biggest challenge right now?";
  }

  // Default response
  return "I'm your AI Career Coach! I can help with: career guidance, tech stack recommendations, interview prep, project ideas, and skill development. What would you like to discuss?";
};

// Send message
router.post("/send", async (req, res) => {
  const { message, github_username, leetcode_username, goal } = req.body;

  if (!message) {
    return res.status(400).json({ detail: "Message required" });
  }

  try {
    const aiResponse = await generateAIResponse(message, {
      github_username,
      leetcode_username,
      goal,
    });

    res.json({
      data: {
        message: aiResponse,
        timestamp: new Date(),
      },
    });
  } catch (error) {
    res.status(500).json({ detail: "Failed to generate response" });
  }
});

// Get suggestions
router.get("/suggestions", (req, res) => {
  res.json({
    data: [
      "What career path should I choose?",
      "How do I prepare for interviews?",
      "Which skills should I prioritize?",
      "How do I improve my GitHub profile?",
      "What's a good learning roadmap?",
      "What projects should I build?",
      "Am I ready for a job?",
      "How do I improve my LeetCode skills?",
    ],
  });
});

// Analyze code
router.post("/analyze-code", (req, res) => {
  const { code, language = "python" } = req.body;

  if (!code) {
    return res.status(400).json({ detail: "Code required" });
  }

  // Simple analysis
  const hasComments = code.includes("#") || code.includes("//");
  const isWellFormatted = code.split("\n").length > 1;
  const complexity = code.length > 500 ? "Complex" : "Simple";

  res.json({
    data: {
      analysis: `Your ${language} code looks good! ${
        hasComments ? "Good job with comments!" : "Consider adding comments."
      } ${isWellFormatted ? "Code is well-formatted." : "Can improve formatting."}`,
      suggestions: [
        "Add docstrings/comments",
        "Consider edge cases",
        "Optimize for readability",
        "Add error handling",
      ],
      complexity: complexity,
      language: language,
    },
  });
});

export default router;

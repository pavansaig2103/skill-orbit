import express from "express";
import axios from "axios";

const router = express.Router();

// Analyze skill gap
router.post("/analyze", async (req, res) => {
  const { github_username, leetcode_username, career_goal, experience_level } = req.body;

  if (!github_username || !leetcode_username || !career_goal) {
    return res.status(400).json({ detail: "Missing required fields" });
  }

  try {
    // Fetch GitHub data
    const githubRes = await axios.post("http://127.0.0.1:8000/api/github/analyze", {
      username: github_username,
    });
    const githubData = githubRes.data.data;

    // Fetch LeetCode data
    const leetcodeRes = await axios.post("http://127.0.0.1:8000/api/leetcode/analyze", {
      username: leetcode_username,
    });
    const leetcodeData = leetcodeRes.data.data;

    // Career goal skills mapping
    const careerSkills = {
      frontend: ["React", "Vue", "Angular", "TypeScript", "CSS", "JavaScript"],
      backend: ["Node.js", "Python", "Java", "Go", "PostgreSQL", "MongoDB"],
      fullstack: ["React", "Node.js", "JavaScript", "TypeScript", "PostgreSQL", "MongoDB"],
      devops: ["Docker", "Kubernetes", "AWS", "Linux", "Bash", "Python"],
      datascience: ["Python", "SQL", "Machine Learning", "TensorFlow", "Pandas", "NumPy"],
    };

    const requiredSkills = careerSkills[career_goal.toLowerCase()] || [];
    const githubLanguages = Object.keys(githubData.stats.languages || {});

    // Calculate gaps
    const hasSkills = githubLanguages.filter((lang) =>
      requiredSkills.some((skill) => lang.toLowerCase().includes(skill.toLowerCase()))
    );

    const gapSkills = requiredSkills.filter(
      (skill) =>
        !hasSkills.some((s) => s.toLowerCase().includes(skill.toLowerCase())) &&
        !githubLanguages.some((lang) => lang.toLowerCase().includes(skill.toLowerCase()))
    );

    res.json({
      data: {
        careerGoal: career_goal,
        experienceLevel: experience_level,
        currentSkills: hasSkills,
        skillGaps: gapSkills,
        githubContribution: githubData.stats.total_repos,
        leetcodeProgress: leetcodeData.solved.total,
        strengths: {
          github: githubData.stats.top_language,
          leetcode: `${leetcodeData.solved.medium} medium problems solved`,
        },
        readinessScore: Math.min(
          100,
          (hasSkills.length / requiredSkills.length) * 100 + leetcodeData.solved.total / 10
        ),
      },
    });
  } catch (error) {
    res.status(500).json({
      detail: error.message || "Failed to analyze skill gap",
    });
  }
});

// Get recommendations
router.post("/recommendations", async (req, res) => {
  const { github_username, leetcode_username, career_goal } = req.body;

  if (!github_username || !leetcode_username || !career_goal) {
    return res.status(400).json({ detail: "Missing required fields" });
  }

  try {
    // Sample recommendations based on career goal
    const recommendations = {
      frontend: [
        "Master React hooks and state management (Redux/Context API)",
        "Build 3-5 full-stack projects with React",
        "Learn CSS Grid and Flexbox deeply",
        "Practice with Next.js for server-side rendering",
        "Solve 150+ Medium LeetCode problems",
      ],
      backend: [
        "Build REST APIs with Node.js/Express",
        "Learn database design (SQL + NoSQL)",
        "Master authentication & authorization",
        "Practice microservices architecture",
        "Solve 150+ Medium LeetCode problems",
      ],
      fullstack: [
        "Master both frontend (React) and backend (Node.js)",
        "Build 3-5 complete full-stack applications",
        "Learn deployment (Heroku, Vercel, AWS)",
        "Practice system design",
        "Solve 200+ LeetCode problems",
      ],
      devops: [
        "Master Docker containerization",
        "Learn Kubernetes orchestration",
        "Practice CI/CD pipelines",
        "Study cloud platforms (AWS, GCP, Azure)",
        "Learn infrastructure as code",
      ],
      datascience: [
        "Master Python for data science",
        "Learn statistics and probability",
        "Practice with real datasets",
        "Study machine learning algorithms",
        "Build 3-5 ML projects",
      ],
    };

    const careerRecommendations = recommendations[career_goal.toLowerCase()] || [];

    res.json({
      data: {
        recommendations: careerRecommendations,
        resources: [
          "LeetCode for DSA practice",
          "GitHub for portfolio building",
          "Udemy/Coursera for structured learning",
          "YouTube for tutorials",
          "Dev.to for articles",
        ],
        timeline: "3-6 months to become job-ready",
        estimatedHours: 200,
      },
    });
  } catch (error) {
    res.status(500).json({ detail: "Failed to get recommendations" });
  }
});

export default router;

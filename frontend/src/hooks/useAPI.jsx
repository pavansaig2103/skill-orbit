import { authAPI, githubAPI, leetcodeAPI, skillAPI, roadmapAPI, aiAPI, resumeAPI } from "../services/api";
import { useCallback, useState } from "react";

/**
 * Custom hook for GitHub analysis
 */
export const useGithubAnalysis = () => {
  const [loading, setLoading] = useState(false);

  const analyzeProfile = useCallback(
    async (username) => {
      setLoading(true);
      try {
        const response = await githubAPI.analyzeProfile(username);
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("GitHub Analysis Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to analyze GitHub profile",
        };
      }
    },
    []
  );

  return { analyzeProfile, loading };
};

/**
 * Custom hook for LeetCode analysis
 */
export const useLeetcodeAnalysis = () => {
  const [loading, setLoading] = useState(false);

  const analyzeStats = useCallback(
    async (username) => {
      setLoading(true);
      try {
        const response = await leetcodeAPI.analyzeStats(username);
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("LeetCode Analysis Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to analyze LeetCode profile",
        };
      }
    },
    []
  );

  const getWeakTopics = useCallback(
    async (username) => {
      try {
        const response = await leetcodeAPI.getWeakTopics(username);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        console.error("Weak Topics Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to fetch weak topics",
        };
      }
    },
    []
  );

  return { analyzeStats, getWeakTopics, loading };
};

/**
 * Custom hook for skill gap analysis
 */
export const useSkillGapAnalysis = () => {
  const [loading, setLoading] = useState(false);

  const analyzeSkillGap = useCallback(
    async (githubUsername, leetcodeUsername, careerGoal, experienceLevel) => {
      setLoading(true);
      try {
        const response = await skillAPI.analyzeGap(
          githubUsername,
          leetcodeUsername,
          careerGoal,
          experienceLevel
        );
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("Skill Gap Analysis Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to analyze skill gap",
        };
      }
    },
    []
  );

  const getRecommendations = useCallback(
    async (githubUsername, leetcodeUsername, careerGoal) => {
      setLoading(true);
      try {
        const response = await skillAPI.getRecommendations(
          githubUsername,
          leetcodeUsername,
          careerGoal
        );
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("Recommendations Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to get recommendations",
        };
      }
    },
    []
  );

  return { analyzeSkillGap, getRecommendations, loading };
};

/**
 * Custom hook for roadmap generation
 */
export const useRoadmapGeneration = () => {
  const [loading, setLoading] = useState(false);

  const generateRoadmap = useCallback(
    async (role, experienceLevel, durationWeeks) => {
      setLoading(true);
      try {
        const response = await roadmapAPI.generateRoadmap(
          role,
          experienceLevel,
          durationWeeks
        );
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("Roadmap Generation Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to generate roadmap",
        };
      }
    },
    []
  );

  const getTemplate = useCallback(
    async (role) => {
      try {
        const response = await roadmapAPI.getTemplate(role);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        console.error("Template Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Template not found",
        };
      }
    },
    []
  );

  return { generateRoadmap, getTemplate, loading };
};

/**
 * Custom hook for AI chat
 */
export const useAIChat = () => {
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(
    async (message, context = {}) => {
      setLoading(true);
      try {
        const response = await aiAPI.chat(
          message,
          context.githubUsername,
          context.leetcodeUsername,
          context.careerGoal
        );
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("AI Chat Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to send message",
        };
      }
    },
    []
  );

  const getSuggestions = useCallback(async () => {
    try {
      const response = await aiAPI.getSuggestions();
      return {
        success: true,
        data: response.data.data || response.data,
      };
    } catch (error) {
      console.error("Suggestions Error:", error);
      return {
        success: false,
        error: error.response?.data?.detail || error.message || "Failed to fetch suggestions",
      };
    }
  }, []);

  return { sendMessage, getSuggestions, loading };
};

/**
 * Custom hook for resume analysis
 */
export const useResumeAnalysis = () => {
  const [loading, setLoading] = useState(false);

  const analyzeResume = useCallback(
    async (resumeText, targetRole) => {
      setLoading(true);
      try {
        const response = await resumeAPI.analyzeText(resumeText, targetRole);
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("Resume Analysis Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to analyze resume",
        };
      }
    },
    []
  );

  const uploadResume = useCallback(
    async (file) => {
      setLoading(true);
      try {
        const response = await resumeAPI.uploadFile(file);
        setLoading(false);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        setLoading(false);
        console.error("Resume Upload Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Failed to upload resume",
        };
      }
    },
    []
  );

  const getTemplate = useCallback(
    async (role) => {
      try {
        const response = await resumeAPI.getTemplate(role);
        return {
          success: true,
          data: response.data.data || response.data,
        };
      } catch (error) {
        console.error("Template Error:", error);
        return {
          success: false,
          error: error.response?.data?.detail || error.message || "Template not found",
        };
      }
    },
    []
  );

  return { analyzeResume, uploadResume, getTemplate, loading };
};

/**
 * Custom hook for authentication
 */
export const useAuthHook = () => {
  const [loading, setLoading] = useState(false);

  const loginUser = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const response = await authAPI.login(email, password);
      const { access_token, refresh_token, username, id } = response.data;

      localStorage.setItem("access_token", access_token);
      localStorage.setItem("refresh_token", refresh_token);
      localStorage.setItem("user", JSON.stringify({ username, email, id }));

      setLoading(false);
      return {
        success: true,
        data: { username, email, id, access_token },
      };
    } catch (error) {
      setLoading(false);
      console.error("Login Error:", error);
      return {
        success: false,
        error: error.response?.data?.detail || error.message || "Login failed",
      };
    }
  }, []);

  const signupUser = useCallback(async (username, email, password) => {
    setLoading(true);
    try {
      const response = await authAPI.signup(username, email, password);
      const { access_token, refresh_token, id } = response.data;

      localStorage.setItem("access_token", access_token);
      localStorage.setItem("refresh_token", refresh_token);
      localStorage.setItem("user", JSON.stringify({ username, email, id }));

      setLoading(false);
      return {
        success: true,
        data: { username, email, id, access_token },
      };
    } catch (error) {
      setLoading(false);
      console.error("Signup Error:", error);
      return {
        success: false,
        error: error.response?.data?.detail || error.message || "Signup failed",
      };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
  }, []);

  return { loginUser, signupUser, logout, loading };
};
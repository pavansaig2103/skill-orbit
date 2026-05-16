import axios from "axios";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");
        if (refreshToken) {
          const response = await axios.post(`${API_BASE}/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const { access_token } = response.data;
          localStorage.setItem("access_token", access_token);
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
        }
      } catch (err) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email, password) =>
    api.post("/auth/login", { email, password }),
  signup: (username, email, password) =>
    api.post("/auth/signup", { username, email, password }),
  refreshToken: (refreshToken) =>
    api.post("/auth/refresh", { refresh_token: refreshToken }),
};

// GitHub APIs
export const githubAPI = {
  analyzeProfile: (username) =>
    api.post("/github/analyze", { username }),
  getProfile: (username) =>
    api.get(`/github/${username}`),
  getRepositories: (username) =>
    api.get(`/github/${username}/repos`),
  getLanguages: (username) =>
    api.get(`/github/${username}/languages`),
};

// LeetCode APIs
export const leetcodeAPI = {
  analyzeStats: (username) =>
    api.post("/leetcode/analyze", { username }),
  getStats: (username) =>
    api.get(`/leetcode/${username}`),
  getWeakTopics: (username) =>
    api.get(`/leetcode/${username}/weak-topics`),
};

// Skill Gap APIs
export const skillAPI = {
  analyzeGap: (githubUsername, leetcodeUsername, careerGoal, experienceLevel = "intermediate") =>
    api.post("/skill-gap/analyze", {
      github_username: githubUsername,
      leetcode_username: leetcodeUsername,
      career_goal: careerGoal,
      experience_level: experienceLevel,
    }),
  getRecommendations: (githubUsername, leetcodeUsername, careerGoal) =>
    api.post("/skill-gap/recommendations", {
      github_username: githubUsername,
      leetcode_username: leetcodeUsername,
      career_goal: careerGoal,
    }),
};

// Roadmap APIs
export const roadmapAPI = {
  generateRoadmap: (role, experienceLevel = "intermediate", durationWeeks = 12) =>
    api.post("/roadmap/generate", {
      role,
      experience_level: experienceLevel,
      duration_weeks: durationWeeks,
    }),
  getTemplate: (role) =>
    api.get(`/roadmap/${role}`),
  getWeeklyGoals: (role, experienceLevel) =>
    api.post("/roadmap/weekly-goals", {
      role,
      experience_level: experienceLevel,
    }),
};

// AI Chat APIs
export const aiAPI = {
  chat: (message, githubUsername = null, leetcodeUsername = null, goal = null) =>
    api.post("/chat/send", {
      message,
      github_username: githubUsername,
      leetcode_username: leetcodeUsername,
      goal,
    }),
  getSuggestions: () =>
    api.get("/chat/suggestions"),
  analyzeCode: (code, language = "python") =>
    api.post("/chat/analyze-code", {
      code,
      language,
    }),
};

// Resume APIs
export const resumeAPI = {
  analyzeText: (resumeText, targetRole = null) =>
    api.post("/resume/analyze", {
      resume_text: resumeText,
      target_role: targetRole,
    }),
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/resume/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  getImprovementSuggestions: (resumeText) =>
    api.post("/resume/improve-suggestions", {
      resume_text: resumeText,
    }),
  getTemplate: (role) =>
    api.get(`/resume/templates/${role}`),
};

// API Client wrapper for AuthContext
export const apiClient = {
  setToken: (token) => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("access_token", token);
    }
  },

  register: async (username, email, password) => {
    try {
      const response = await authAPI.signup(username, email, password);
      const { access_token, refresh_token, id } = response.data;

      localStorage.setItem("access_token", access_token);
      localStorage.setItem("refresh_token", refresh_token);

      apiClient.setToken(access_token);

      return {
        username,
        email,
        id,
        access_token,
      };
    } catch (error) {
      throw new Error(error.response?.data?.detail || "Registration failed");
    }
  },

  login: async (email, password) => {
    try {
      const response = await authAPI.login(email, password);
      const { access_token, refresh_token, username, id } = response.data;

      localStorage.setItem("access_token", access_token);
      localStorage.setItem("refresh_token", refresh_token);

      apiClient.setToken(access_token);

      return {
        access_token,
        refresh_token,
        user: {
          username,
          email,
          id,
        },
      };
    } catch (error) {
      throw new Error(error.response?.data?.detail || "Login failed");
    }
  },

  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    delete api.defaults.headers.common["Authorization"];
  },
};

export default api;
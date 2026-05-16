import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { apiClient } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);
  const [signupData, setSignupData] = useState(null);
  const [isSignupComplete, setIsSignupComplete] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem("skillOrbitToken");
    const savedUser = localStorage.getItem("skillOrbitUser");
    const savedEmail = localStorage.getItem("skillOrbitEmail");

    if (savedToken && savedUser) {
      apiClient.setToken(savedToken);
      setToken(savedToken);
      setUser(savedUser);
      setEmail(savedEmail);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const signup = useCallback(async (username, signupEmail, password) => {
    setError(null);

    if (!username.trim() || !signupEmail.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return false;
    }

    if (username.length < 3) {
      setError("Username must be at least 3 characters");
      return false;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signupEmail)) {
      setError("Please enter a valid email address");
      return false;
    }

    try {
      const result = await apiClient.register(username, signupEmail.toLowerCase(), password);

      setSignupData({
        username: result.username,
        email: result.email,
      });
      setIsSignupComplete(true);
      return true;
    } catch (err) {
      setError(err.message || "Registration failed");
      return false;
    }
  }, []);

  const login = useCallback(async (loginEmail, loginPassword) => {
    setError(null);

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setError("Please enter email and password");
      return false;
    }

    try {
      const result = await apiClient.login(loginEmail.toLowerCase(), loginPassword);

      apiClient.setToken(result.access_token);
      setUser(result.user.username);
      setEmail(result.user.email);
      setToken(result.access_token);
      setIsAuthenticated(true);
      setIsSignupComplete(false);

      localStorage.setItem("skillOrbitToken", result.access_token);
      localStorage.setItem("skillOrbitUser", result.user.username);
      localStorage.setItem("skillOrbitEmail", result.user.email);

      return true;
    } catch (err) {
      setError(err.message || "Login failed");
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setEmail(null);
    setToken(null);
    setIsAuthenticated(false);
    setError(null);
    setSignupData(null);
    setIsSignupComplete(false);
    
    localStorage.removeItem("skillOrbitToken");
    localStorage.removeItem("skillOrbitUser");
    localStorage.removeItem("skillOrbitEmail");
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      email,
      token,
      loading,
      isAuthenticated,
      error,
      signupData,
      isSignupComplete,
      signup,
      login,
      logout,
      clearError,
    }),
    [
      user,
      email,
      token,
      loading,
      isAuthenticated,
      error,
      signupData,
      isSignupComplete,
      signup,
      login,
      logout,
      clearError,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
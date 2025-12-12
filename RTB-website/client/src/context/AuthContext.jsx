import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // Initialize state from localStorage
  const getStoredUser = () => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  // Helper to save user to localStorage
  const saveUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
    } else {
      localStorage.removeItem("user");
    }
  };

  // Fetch user function
  const fetchUser = async (authToken) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/me`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        saveUser(data.data);
        return true;
      } else if (response.status === 401) {
        // Only clear user state on 401 (unauthorized) - token is invalid
        console.log("Token invalid, clearing user state");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
        return false;
      } else {
        // For other errors, log but don't clear user state (keep stored user)
        console.error("Error fetching user:", response.status, response.statusText);
        return false;
      }
    } catch (error) {
      // Network errors - don't clear user state, keep stored user
      console.error("Network error fetching user:", error);
      // Keep the stored user if token exists
      return false;
    }
  };

  // Check if user is logged in on mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
        // Try to fetch fresh user data, but keep stored user if fetch fails
        await fetchUser(storedToken);
      } else {
        // No token, clear user
        setUser(null);
        localStorage.removeItem("user");
      }
      setLoading(false);
    };

    initAuth();
  }, []); // Only run on mount

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      // Handle non-JSON responses or network errors
      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        console.error("Error parsing response:", jsonError);
        return { 
          success: false, 
          message: `Server error: ${response.status} ${response.statusText}. Please check if the server is running.` 
        };
      }

      if (response.ok && data.success) {
        const newToken = data.data.token;
        localStorage.setItem("token", newToken);
        setToken(newToken);
        saveUser(data.data);
        return { success: true, data: data.data };
      } else {
        return { success: false, message: data.message || "Login failed" };
      }
    } catch (error) {
      console.error("Network error during login:", error);
      return { 
        success: false, 
        message: `Network error: ${error.message}. Please check if the server is running at ${API_URL}` 
      };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      // Handle non-JSON responses or network errors
      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        console.error("Error parsing response:", jsonError);
        return { 
          success: false, 
          message: `Server error: ${response.status} ${response.statusText}. Please check if the server is running.` 
        };
      }

      if (response.ok && data.success) {
        const newToken = data.data.token;
        localStorage.setItem("token", newToken);
        setToken(newToken);
        saveUser(data.data);
        return { success: true, data: data.data };
      } else {
        return { success: false, message: data.message || "Signup failed" };
      }
    } catch (error) {
      console.error("Network error during signup:", error);
      return { 
        success: false, 
        message: `Network error: ${error.message}. Please check if the server is running at ${API_URL}` 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const isAdmin = () => {
    return user?.role === "admin";
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    isAdmin,
    fetchUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


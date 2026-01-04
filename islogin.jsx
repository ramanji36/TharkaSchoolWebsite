// src/Context/islogin.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState({
    username: "",
    email: "",
    role: "",
    token: "",
  });

  // Safe load from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const storedLogin = localStorage.getItem("isLogin");

      if (storedUser && storedUser !== "undefined" && storedLogin === "true") {
        setUser(JSON.parse(storedUser));
        setIsLogin(true);
      }
    } catch (err) {
      console.warn("Failed to parse user from localStorage:", err);
      localStorage.removeItem("user");
      localStorage.removeItem("isLogin");
      setUser({ username: "", email: "", role: "", token: "" });
      setIsLogin(false);
    }
  }, []);

  // Login function
  const login = (userData) => {
    setUser(userData);
    setIsLogin(true);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("isLogin", "true");
  };

  // Logout function
  const logout = () => {
    setUser({ username: "", email: "", role: "", token: "" });
    setIsLogin(false);
    localStorage.removeItem("user");
    localStorage.removeItem("isLogin");
  };

  return (
    <AuthContext.Provider value={{ isLogin, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use in any component
export const useAuth = () => useContext(AuthContext);

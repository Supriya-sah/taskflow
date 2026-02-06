import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  // Restore login on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (username, password) => {
    // 🔹 normalize username (VERY IMPORTANT)
    const cleanUsername = username.trim().toLowerCase();

    if (cleanUsername === "supriya" && password === "Supr@123") {
      const loggedInUser = { name: "admin" };

      setUser(loggedInUser);
      setError(null);

      // 🔹 SAVE to localStorage
      localStorage.setItem("user", JSON.stringify(loggedInUser));

      return true;
    } else {
      setError("Invalid username or password");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

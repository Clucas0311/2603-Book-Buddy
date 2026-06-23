// import { Children } from "react";
import { createContext, useState, useEffect, useCallback } from "react";
const API_URL = import.meta.env.VITE_API_URL;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);

  const login = (userToken) => {
    setToken(userToken);
    localStorage.setItem("token", userToken);
  };
  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  }, []);

  //get the log in if token exists
  useEffect(() => {
    if (token && token !== "null" && token !== "undefined") {
      localStorage.setItem("token", token);

      fetch(`${API_URL}/users/me`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error("Invalid or expired token");
          }
          return res.json();
        })
        .then((data) => {
          setUser(data.user ? data.user : data);
        })
        .catch((err) => {
          console.warn("Session cleared:", err.message);
          logout();
        });
    } else {
      localStorage.removeItem("token");
      setUser(null);
    }
  }, [token, logout]);

  // const login = (userToken) => setToken(userToken);
  // const logout = () => {
  //   setToken(null);
  //   setUser(null);
  // };
  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

import { createContext, useContext, useEffect, useState } from "react";
import { getMe, loginUser, registerUser } from "../api";

const AuthContext = createContext(null);

/**
 * Holds the logged-in user's token + profile and exposes register/login/logout.
 * The token is persisted in localStorage so a refresh keeps you logged in.
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  // Whenever the token changes, fetch the matching profile (or clear it).
  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    getMe(token)
      .then(setUser)
      .catch(() => {
        // Token is missing/expired — sign the user out.
        localStorage.removeItem("token");
        setToken(null);
      });
  }, [token]);

  async function register(credentials) {
    const { token: newToken } = await registerUser(credentials);
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  async function login(credentials) {
    const { token: newToken } = await loginUser(credentials);
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  const value = { token, user, register, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

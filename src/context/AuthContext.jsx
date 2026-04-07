import React, { createContext, useState, useEffect, useCallback } from "react";
import { authService } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (token) {
        try {
          const data = await authService.getMe();
          setUser({ id: data.id, name: data.name, email: data.email, role: data.role });
        } catch {
          localStorage.removeItem("token");
          setToken(null);
        }
      }
      setLoading(false);
    };
    init();
  }, [token]);

 const login = useCallback(async (credentials) => {
  const data = await authService.login(credentials);
  const t = data.token;
  const u = { id: data.id, name: data.name, email: data.email, role: data.role };
  localStorage.setItem("token", t);
  setToken(t);
  setUser(u);
  return u;
}, []);
  const register = useCallback(async (payload) => {
    const data = await authService.register(payload);
    const t = data.token;
    const u = { id: data.id, name: data.name, email: data.email, role: data.role };
    localStorage.setItem("token", t);
    setToken(t);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }, []);

  const value = { user, token, loading, login, register, logout, isAuth: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
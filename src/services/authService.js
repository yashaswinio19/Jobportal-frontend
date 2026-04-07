import axios from "axios";

const AUTH_BASE = import.meta.env.VITE_AUTH_URL || "http://localhost:8081/api/auth";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authService = {
  register: async (userData) => {
    const { data } = await axios.post(`${AUTH_BASE}/register`, userData);
    return data;
  },

  login: async (credentials) => {
    const { data } = await axios.post(`${AUTH_BASE}/login`, credentials);
    return data;
  },

  getMe: async () => {
    const { data } = await axios.get(`${AUTH_BASE}/me`, {
      headers: getAuthHeader(),
    });
    return data;
  },

  logout: async () => {
    localStorage.removeItem("token");
  },

  getProfile: async () => {
    const { data } = await axios.get(`${AUTH_BASE}/profile`, {
      headers: getAuthHeader(),
    });
    return data;
  },
};
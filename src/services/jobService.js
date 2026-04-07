import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8081/api";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const jobService = {
  getJobs: async (params = {}) => {
    const { data } = await axios.get(`${BASE_URL}/jobs`, { params });
    return data;
  },

  getAllJobs: async (params = {}) => {
    const { data } = await axios.get(`${BASE_URL}/jobs`, { params });
    return data;
  },

  getJobById: async (id) => {
    const { data } = await axios.get(`${BASE_URL}/jobs/${id}`);
    return data;
  },

  applyForJob: async (jobId, applicationData) => {
    const { data } = await axios.post(`${BASE_URL}/jobs/${jobId}/apply`, applicationData, {
      headers: getAuthHeader(),
    });
    return data;
  },

  getMyApplications: async () => {
    const { data } = await axios.get(`${BASE_URL}/applications/my`, {
      headers: getAuthHeader(),
    });
    return data;
  },
};
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // your backend URL
});

// Example API calls
export const fetchFlowers = async () => {
  const response = await api.get("/flowers");
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/login", credentials);
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await api.post("/register", userData);
  return response.data;
};

export const fetchOrders = async (userId) => {
  const response = await api.get(`/orders?userId=${userId}`);
  return response.data;
};

export default api;

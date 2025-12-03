import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: 'Bearer ' + token } : {};
}

export const api = axios.create({
  baseURL: API_BASE,
});

export const fetchFlowers = () => api.get('/flowers');
export const fetchFlower = (id) => api.get(`/flowers/${id}`);
export const createOrder = (order) => api.post('/orders', order);
export const fetchOrders = () => api.get('/orders', { headers: authHeaders() });

export const register = (email, password, name) => api.post('/auth/register', { email, password, name });
export const login = (email, password) => api.post('/auth/login', { email, password });
export const adminCreateFlower = (data) => api.post('/flowers', data, { headers: authHeaders() });
export const adminUpdateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status }, { headers: authHeaders() });

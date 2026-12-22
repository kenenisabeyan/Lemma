import api from './api';

export const loginAdmin = async (credentials) => {
  const res = await api.post('/auth/login', credentials);
  return res.data;
};

export const fetchCurrentUser = async () => {
  const res = await api.get('/auth/me');
  return res.data;
};

export const updateAdminPassword = async (payload) => {
  const res = await api.put('/auth/password', payload);
  return res.data;
};

export const updateAdminEmail = async (payload) => {
  const res = await api.put('/auth/email', payload);
  return res.data;
};

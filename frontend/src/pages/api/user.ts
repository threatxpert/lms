// api/users.ts
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'https://lms.threatexpert.cloud/api';
const ADMIN_API_BASE = `${API_BASE}/admin`;

export const fetchUsers = async (params: {
  role?: string;
  page?: number;
  limit?: number;
  search?: string;
}) => {
  const { role, page, limit, search } = params;
  const queryParams = new URLSearchParams();
  if (role) queryParams.append('role', role);
  if (page) queryParams.append('page', page.toString());
  if (limit) queryParams.append('limit', limit.toString());
  if (search) queryParams.append('search', search);
  const res = await axios.get(`${ADMIN_API_BASE}?${queryParams.toString()}`);
  return res.data;
};

export const fetchUserById = async (userId: string) => {
  const res = await axios.get(`${API_BASE}/${userId}`);
  return res.data;
};

export const updateUser = async (userId: string, data: {
  name?: string;
  email?: string;
  role?: string;
  isApproved?: boolean;
}) => {
  const res = await axios.put(`${API_BASE}/${userId}`, data);
  return res.data;
};
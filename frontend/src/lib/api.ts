import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://lms.threatexpert.cloud/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false, // Set to false to avoid CORS issues with wildcard origin
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  register: (userData: any) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
};

// Course API endpoints
export const courseAPI = {
  getAllCourses: () => api.get('/courses'),
  getCourseById: (id: string) => api.get(`/courses/${id}`),
  enrollCourse: (courseId: string) => api.post(`/courses/${courseId}/enroll`),
  getEnrolledCourses: () => api.get('/courses/enrolled'),
};

// User API endpoints
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getProgress: () => api.get('/users/progress'),
};

// Payment API endpoints
export const paymentAPI = {
  createOrder: (courseId: string) => api.post('/payments/create-order', { courseId }),
  verifyPayment: (paymentData: any) => api.post('/payments/verify', paymentData),
};

// AI Assistant API endpoints
export const aiAssistantAPI = {
  chat: (message: string) => api.post('/ai/chat', { message }),
};

// Exam API endpoints
export const examAPI = {
  getExams: (courseId: string) => api.get(`/exams/${courseId}`),
  submitExam: (examId: string, answers: any) => api.post(`/exams/${examId}/submit`, { answers }),
};

export default api; 
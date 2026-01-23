import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AuthState,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '../types/auth';
import { authAPI,userAPI } from '../lib/api.ts';

interface AuthContextType {
  authState: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  updatePassword: (currentPassword: string, newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const getBackendUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL || 'https://lms.threatexpert.cloud/api';
  // Remove /api if present, then return base URL
  return apiUrl.replace(/\/api\/?$/, '');
};
const BACKEND_URL = getBackendUrl();

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true, // <-- Start as loading!
    error: null,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      setAuthState({
        user: JSON.parse(user),
        token,
        isAuthenticated: true,
        isLoading: true, // keep loading until backend check finishes
        error: null,
      });
      userAPI.getProfile()
        .then(response => {
          setAuthState(prev => ({
            ...prev,
            user: response.data,
            isLoading: false,
          }));
          localStorage.setItem('user', JSON.stringify(response.data));
        })
        .catch((err) => {
          if (err?.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setAuthState({
              user: null,
              token: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          } else {
            // For other errors (network, 5xx), keep user logged in and set isLoading: false
            setAuthState(prev => ({
              ...prev,
              isLoading: false,
            }));
          }
        });
    } else {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const handleAuthResponse = async (response: Response) => {
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Authentication failed');
    }

    const { token, user } = result.data || {};
    if (!token || !user) {
      throw new Error('Invalid response from server');
    }

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    return { token, user };
  };

  const login = async (credentials: LoginCredentials) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await fetch(`${BACKEND_URL}${BACKEND_URL.endsWith('/') ? '' : '/'}api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Authentication failed');
      }

      const result = await response.json();

      const { token, user } = result.data || {};
      if (!token || !user) {
        throw new Error('Invalid response from server');
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      setAuthState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Login failed',
      }));
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      const response = await fetch(`${BACKEND_URL}${BACKEND_URL.endsWith('/') ? '' : '/'}api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const { token, user } = await handleAuthResponse(response);

      setAuthState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      }));
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      const response = await fetch(`${BACKEND_URL}${BACKEND_URL.endsWith('/') ? '' : '/'}api/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      const updatedUser = result.data.user;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setAuthState(prev => ({
        ...prev,
        user: updatedUser,
        isLoading: false,
      }));
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Profile update failed',
      }));
    }
  };

  const updatePassword = async (currentPassword: string, newPassword: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      const response = await fetch(`${BACKEND_URL}${BACKEND_URL.endsWith('/') ? '' : '/'}api/auth/update-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const { token, user } = await handleAuthResponse(response);

      setAuthState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Password update failed',
      }));
    }
  };

  const logout = async () => {
    try {
      // Try to call logout API, but don't fail if it doesn't exist or errors
      const token = localStorage.getItem('token');
      if (token) {
          await fetch(`${BACKEND_URL}${BACKEND_URL.endsWith('/') ? '' : '/'}api/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }).catch(() => {
          // Ignore errors - logout locally anyway
        });
      }
    } catch (error) {
      // Ignore API errors on logout
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout, register, updateProfile, updatePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const { authState, login, logout, register, updateProfile, updatePassword } = context;

  return {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.isLoading,
    error: authState.error,
    login,
    logout,
    register,
    updateProfile,
    updatePassword,
  };
};
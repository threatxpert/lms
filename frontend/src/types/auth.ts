export type UserRole = 'student' | 'educator' | 'admin';

export interface User {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  profilePicture?: string;
  phone?: string;
  address?: string;
}

export interface Student extends User {
  role: 'student';
  education?: string;
  skills?: string[];
  achievements?: string[];
  enrolledCourses?: string[];
  completedCourses?: string[];
  certificates?: string[];
  examResults?: {
    examId: string;
    score: number;
    passed: boolean;
    date: Date;
  }[];
}

export interface Educator extends User {
  role: 'educator';
  courses?: string[];
  scheduledClasses?: string[];
  expertise?: string[];
  bio?: string;
  rating?: number;
  totalStudents?: number;
  totalRevenue?: number;
}

export interface Admin extends User {
  role: 'admin';
  permissions?: string[];
  lastLogin?: Date;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  address?: string;
} 
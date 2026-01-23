import { CartItem } from './payment';

export type UserRole = 'student' | 'educator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  joinedAt?: string;
  lastActive?: string;
  expertise?: string[]; // For educators
  enrolledCourses?: string[]; // For students
  completedCourses?: string[]; // For students
}

export interface InstructorHighlights {
  expertise: string;
  achievements: string;
  specialization: string;
  researchFocus: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  enrollmentCount: number;
  rating: number;
  level: string;
  thumbnail: string;
  topics: string[];
  instructor: string;
  instructorBio?: string;
  instructorHighlights?: InstructorHighlights;
  overview?: string;
  curriculum?: { 
    module: string; 
    description: string; 
    duration: string;
  }[];
  learningObjectives?: string[];
  careerOutcomes?: {
    roles: string[];
    averageSalary: string;
    industries: string[];
    skills: string[];
  };
  reviews?: {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
    userRole?: string;
  }[];
}

export interface Certificate {
  id: string;
  courseId: string;
  courseName: string;
  studentId: string;
  studentName: string;
  completionDate: string;
  verificationId: string;
}

export interface Exam {
  id: string;
  title: string;
  courseId: string;
  duration: number; // in minutes
  totalMarks: number;
  passMarks: number;
  questions: Question[];
}

export interface Question {
  id: string;
  type: 'mcq' | 'coding' | 'short-answer';
  content: string;
  options?: string[];
  correctAnswer?: string | string[];
  marks: number;
}

export interface LiveClass {
  id: string;
  title: string;
  courseId: string;
  instructorId: string;
  instructorName: string;
  date: string;
  time: string;
  duration: number; // in minutes
  link: string;
}

export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

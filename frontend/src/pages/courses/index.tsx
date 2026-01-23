import React from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { CourseCard } from '../../components/course/CourseCard';
import c1 from "../../assest/course thumbnails updated/1.jpg"

// Mock data - replace with actual API call
const courses = [
  {
    id: '1',
    title: 'Introduction to Cybersecurity',
    description: 'Learn the fundamentals of cybersecurity, including threats, vulnerabilities, and basic security principles.',
    price: 999,
    thumbnail: c1,
    instructor: 'John Doe',
  },
  {
    id: '2',
    title: 'Advanced Network Security',
    description: 'Deep dive into network security concepts, protocols, and implementation strategies.',
    price: 1499,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    instructor: 'Jane Smith',
  },
  {
    id: '3',
    title: 'Ethical Hacking Fundamentals',
    description: 'Learn ethical hacking techniques and tools to identify and fix security vulnerabilities.',
    price: 1999,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    instructor: 'Mike Johnson',
  },
  {
    id: '4',
    title: 'Cloud Security',
    description: 'Master cloud security concepts and best practices for securing cloud environments.',
    price: 1799,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    instructor: 'Sarah Wilson',
  },
];

export default function CoursesPage() {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Available Courses</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
} 
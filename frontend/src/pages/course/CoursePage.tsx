import React, { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuth } from '../../contexts/AuthContext';
import { Course } from '../../types/course';

export const CoursePage: React.FC = () => {
  const { authState } = useAuth();
  const [course, setCourse] = useState<Course>({
    id: '1',
    title: 'Advanced Network Security',
    description:
      'Learn advanced concepts of network security, including penetration testing, vulnerability assessment, and secure network design.',
    price: 9999,
    duration: '8 weeks',
    thumbnail: '',
    educatorId: 'educator-1',
    createdAt: new Date(),
    updatedAt: new Date(),
    modules: [
      {
        id: '1',
        title: 'Introduction to Network Security',
        description: 'Basic concepts and principles of network security',
        order: 1,
        content: [
          {
            id: '1',
            type: 'video',
            title: 'Network Security Fundamentals',
            url: 'https://example.com/video1',
            duration: '45 minutes',
            isProtected: true,
          },
        ],
      },
    ],
    enrolledStudents: [],
  });

  const handleEnroll = async () => {
    // TODO: Implement enrollment logic
    console.log('Enrolling in course:', course.id);
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Course Header */}
          <div className="relative">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50" />
            <div className="absolute bottom-0 left-0 p-6">
              <h1 className="text-3xl font-bold text-white">{course.title}</h1>
              <p className="text-white mt-2">{course.duration}</p>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Course Details */}
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-4">Course Description</h2>
                <p className="text-gray-600 mb-6">{course.description}</p>

                <h2 className="text-2xl font-bold mb-4">Course Modules</h2>
                <div className="space-y-4">
                  {course.modules.map(module => (
                    <div
                      key={module.id}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <h3 className="text-lg font-medium">{module.title}</h3>
                      <p className="text-gray-600 mt-1">{module.description}</p>
                      <div className="mt-2">
                        {module.content.map(content => (
                          <div
                            key={content.id}
                            className="flex items-center mt-2 text-sm text-gray-500"
                          >
                            <span className="mr-2">
                              {content.type === 'video' ? '▶️' : '📄'}
                            </span>
                            <span>{content.title}</span>
                            {content.duration && (
                              <span className="ml-auto">
                                {content.duration}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enrollment Card */}
              <div className="md:col-span-1">
                <div className="border rounded-lg p-6">
                  <div className="text-3xl font-bold mb-4">
                    ₹{course.price.toLocaleString()}
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center">
                      <svg
                        className="h-5 w-5 text-green-500 mr-2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      Lifetime access
                    </li>
                    <li className="flex items-center">
                      <svg
                        className="h-5 w-5 text-green-500 mr-2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      Certificate of completion
                    </li>
                    <li className="flex items-center">
                      <svg
                        className="h-5 w-5 text-green-500 mr-2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      24/7 support
                    </li>
                  </ul>
                  <button
                    onClick={handleEnroll}
                    className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}; 
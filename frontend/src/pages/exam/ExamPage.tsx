import React, { useState, useEffect } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuth } from '../../contexts/AuthContext';
import { BookOpen, Clock, DollarSign, AlertCircle, Users, Star, ChevronRight } from 'lucide-react';

export const ExamPage: React.FC = () => {
  const { authState } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('https://lms.threatexpert.cloud//api/educator/mycourses', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
          },
        });
        const data = await response.json();
        if (data.success) {
          setCourses(data.data.courses);
        }
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-lg border border-purple-100 transform hover:scale-[1.01] transition-all duration-300">
            <div className="space-y-3">
              <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-purple-600 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient">
                My Courses
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                Manage and view your course details
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 px-6 py-3 rounded-2xl shadow-sm border border-purple-100/50 hover:shadow-md transition-all duration-300">
                <span className="text-2xl font-bold text-purple-700">{courses.length}</span>
                <span className="text-gray-600 ml-2 font-medium">Total Courses</span>
              </div>
            </div>
          </div>

          {/* Courses Section */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-lg p-10 border border-purple-100">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600"></div>
              </div>
            ) : courses.length === 0 ? (
              <div className="text-center bg-gradient-to-br from-white to-purple-50/50 rounded-3xl shadow-lg p-16 border border-purple-100">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-8 transform hover:scale-105 transition-transform duration-300">
                  <BookOpen className="h-16 w-16 text-purple-600" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-800">No Courses Found</h3>
                <p className="text-gray-600 text-lg max-w-md mx-auto mb-10">
                  You haven't created any courses yet. Start by creating your first course.
                </p>
                <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  Create New Course
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.map(course => (
                  <div 
                    key={course.id} 
                    className="group bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  >
                    <div className="relative h-56 overflow-hidden rounded-t-2xl">
                      <img
                        src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                        alt={course.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute top-4 right-4">
                        <div className={`px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm ${
                          course.status === 'published' ? 'bg-green-100 text-green-700' :
                          course.status === 'draft' ? 'bg-yellow-100 text-yellow-700' :
                          course.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {course.status}
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <h2 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-200">
                        {course.title}
                      </h2>
                      <p className="text-gray-600 text-base mb-6 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-gray-600">
                          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-100 transition-colors duration-300">
                            <Clock className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Duration</span>
                            <p className="text-base font-semibold">{course.duration} min</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center group-hover:bg-green-100 transition-colors duration-300">
                            <DollarSign className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Price</span>
                            <p className="text-base font-semibold">₹{course.price}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                            <Users className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Enrollments</span>
                            <p className="text-base font-semibold">{course.enrollmentCount || 0}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          <span className="text-base font-semibold text-gray-700">4.8</span>
                        </div>
                        <button className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold text-base transition-colors duration-200 group-hover:gap-3">
                          View Details
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
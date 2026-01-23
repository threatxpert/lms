import React from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuth } from '../../contexts/AuthContext';

export const StudentDashboard: React.FC = () => {
  const { authState } = useAuth();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Profile Section */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-medium">Personal Information</h3>
              <p className="text-gray-600">Name: {authState.user?.name}</p>
              <p className="text-gray-600">Email: {authState.user?.email}</p>
            </div>
            <div>
              <h3 className="text-lg font-medium">Education & Skills</h3>
              <p className="text-gray-600">Education: Computer Science</p>
              <p className="text-gray-600">Skills: JavaScript, React, Node.js</p>
            </div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Enrolled Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Course Card */}
            <div className="border rounded-lg p-4">
              <img
                src="https://via.placeholder.com/300x200"
                alt="Course Thumbnail"
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-medium">Introduction to Cybersecurity</h3>
              <p className="text-gray-600">Progress: 45%</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div
                  className="bg-indigo-600 h-2.5 rounded-full"
                  style={{ width: '45%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Classes */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Upcoming Classes</h2>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-medium">Advanced Network Security</h3>
              <p className="text-gray-600">Date: May 15, 2024</p>
              <p className="text-gray-600">Time: 10:00 AM - 12:00 PM</p>
              <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                Join Class
              </button>
            </div>
          </div>
        </div>

        {/* Recent Exams */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Recent Exams</h2>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-medium">Midterm Assessment</h3>
              <p className="text-gray-600">Score: 85/100</p>
              <p className="text-gray-600">Status: Completed</p>
              <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                View Results
              </button>
            </div>
          </div>
        </div>

        {/* Certificates */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Certificates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-medium">Cybersecurity Fundamentals</h3>
              <p className="text-gray-600">Issued: April 1, 2024</p>
              <p className="text-gray-600">Verification Code: ABC123</p>
              <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                Download Certificate
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}; 
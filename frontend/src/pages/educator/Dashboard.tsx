import React, { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuth } from '../../contexts/AuthContext';

export const EducatorDashboard: React.FC = () => {
  const { authState } = useAuth();
  const [activeTab, setActiveTab] = useState('courses');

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
              <h3 className="text-lg font-medium">Account Settings</h3>
              <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                Change Password
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white shadow rounded-lg">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('courses')}
                className={`${
                  activeTab === 'courses'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Courses
              </button>
              {/* <button
                onClick={() => setActiveTab('classes')}
                className={`${
                  activeTab === 'classes'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                 Live Classes 
              </button> */}



             






              <button
                onClick={() => setActiveTab('exams')}
                className={`${
                  activeTab === 'exams'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Exams
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`${
                  activeTab === 'analytics'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Analytics
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'courses' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Your Courses</h3>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                    Upload New Course
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Course Card */}
                  <div className="border rounded-lg p-4">
                    <img
                      src="https://via.placeholder.com/300x200"
                      alt="Course Thumbnail"
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    <h4 className="text-lg font-medium">Advanced Network Security</h4>
                    <p className="text-gray-600">Enrolled Students: 45</p>
                    <p className="text-gray-600">Revenue: ₹45,000</p>
                    <button className="mt-2 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                      Manage Course
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'classes' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Scheduled Classes</h3>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                    Schedule New Class
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Network Security Workshop</h4>
                    <p className="text-gray-600">Date: May 15, 2024</p>
                    <p className="text-gray-600">Time: 10:00 AM - 12:00 PM</p>
                    <p className="text-gray-600">Registered Students: 30</p>
                    <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                      Start Class
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'exams' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Exams</h3>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                    Create New Exam
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Midterm Assessment</h4>
                    <p className="text-gray-600">Course: Network Security</p>
                    <p className="text-gray-600">Total Marks: 100</p>
                    <p className="text-gray-600">Average Score: 75%</p>
                    <button className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                      View Results
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Course Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Students</h4>
                    <p className="text-3xl font-bold">120</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Revenue</h4>
                    <p className="text-3xl font-bold">₹1,20,000</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Average Rating</h4>
                    <p className="text-3xl font-bold">4.8/5</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}; 
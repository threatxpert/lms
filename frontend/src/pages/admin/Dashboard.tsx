import React, { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuth } from '../../contexts/AuthContext';

export const AdminDashboard: React.FC = () => {
  const { authState } = useAuth();
  const [activeTab, setActiveTab] = useState('users');

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Student' });
  const [users, setUsers] = useState([
    { name: 'John Doe', email: 'john@example.com', role: 'Student' },
  ]);

  const handleAddUser = async () => {
    try {
      const response = await fetch('https://lms.threatexpert.cloud//api/admin/add-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 'Authorization': `Bearer ${authState.token}`, // Uncomment if auth required
        },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        throw new Error('Failed to add user');
      }

      // Optional: get response data
      const createdUser = await response.json();

      setUsers([...users, createdUser]);
      setShowAddUserModal(false);
      setNewUser({ name: '', email: '', role: 'Student' });
      alert('User added successfully!');
    } catch (error) {
      console.error(error);
      alert('Error adding user');
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-md w-96">
              <h2 className="text-xl font-bold mb-4">Add New User</h2>
              <input
                type="text"
                placeholder="Name"
                className="w-full mb-2 p-2 border rounded"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full mb-2 p-2 border rounded"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
              <select
                className="w-full mb-4 p-2 border rounded"
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option value="Student">Student</option>
                <option value="Educator">Educator</option>
                <option value="Admin">Admin</option>
              </select>
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  className="px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Admin Profile Section */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Admin Profile</h2>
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

        {/* Tabs */}
        <div className="bg-white shadow rounded-lg">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
              {['users', 'content', 'analytics'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`${
                    activeTab === tab
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                >
                  {tab === 'users'
                    ? 'User Management'
                    : tab === 'content'
                    ? 'Content Management'
                    : 'Platform Analytics'}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'users' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">User Management</h3>
                  <button
                    onClick={() => setShowAddUserModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    Add New User
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{user.role}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button className="text-indigo-600 hover:text-indigo-900">Edit</button>
                            <button className="ml-4 text-red-600 hover:text-red-900">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Content Management</h3>
                  <div className="space-x-2">
                    <button className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                      Upload Course
                    </button>
                    <button className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                      Upload Ebook
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Courses</h4>
                    <p className="text-3xl font-bold">25</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Ebooks</h4>
                    <p className="text-3xl font-bold">15</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Materials</h4>
                    <p className="text-3xl font-bold">100</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Platform Analytics</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Users</h4>
                    <p className="text-3xl font-bold">1,200</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Active Users</h4>
                    <p className="text-3xl font-bold">850</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Total Hours</h4>
                    <p className="text-3xl font-bold">10</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="text-lg font-medium">Avg. Rating</h4>
                    <p className="text-3xl font-bold">4.7/5</p>
                  </div>
                </div>
                <div className="mt-4">
                  <button className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                    Download Report
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
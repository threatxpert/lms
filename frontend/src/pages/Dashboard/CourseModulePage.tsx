import React, { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';

const AddModule = ({ token }: { token: string }) => {
  const [form, setForm] = useState({
    title: '',
    videoLink: '',
    description: '',
    order: '',
  });
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const getToken = () => localStorage.getItem('token');

  // Fetch published courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = getToken();
        const res = await fetch('https://lms.threatexpert.cloud//api/educator/mycourses', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const published = (data.data?.courses || []).filter((c: any) => c.status === 'published');
        setCourses(published);
        if (published.length > 0) setSelectedCourseId(published[0].id);
      } catch {
        setCourses([]);
      }
    };
    fetchCourses();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResponse(null);

    // Validation
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.order || isNaN(Number(form.order))) return setError('Order is required and must be a number.');
    if (!form.videoLink.trim()) return setError('Video link is required.');
    if (!form.description.trim()) return setError('Description is required.');
    if (!selectedCourseId) return setError('Please select a course.');

    try {
      setLoading(true);
      const token = getToken();
      const res = await fetch(
        `https://lms.threatexpert.cloud//api/educator/courses/${selectedCourseId}/modules`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: form.title,
            videoLink: form.videoLink,
            order: Number(form.order),
            description: form.description,
          }),
        }
      );

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Upload failed');
      setResponse(result);

      setForm({
        title: '',
        videoLink: '',
        description: '',
        order: '',
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">Add Course Module</h1>
            <p className="text-gray-600">Add a new module to your course</p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Course *</label>
              <select
                value={selectedCourseId}
                onChange={e => setSelectedCourseId(e.target.value)}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 bg-gray-50 hover:bg-white"
              >
                {courses.length === 0 && <option value="">No published courses</option>}
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 bg-gray-50 hover:bg-white"
                placeholder="e.g., Introduction to React"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Video Link *</label>
              <input
                type="url"
                name="videoLink"
                value={form.videoLink}
                onChange={handleChange}
                required
                placeholder="https://youtube.com/watch?v=... or direct video link"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 bg-gray-50 hover:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 bg-gray-50 hover:bg-white resize-none"
                placeholder="Write a short description..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order *</label>
              <input
                type="number"
                name="order"
                value={form.order}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 bg-gray-50 hover:bg-white"
                placeholder="Enter display order (e.g., 1)"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-xl text-white font-semibold transition-all duration-200 transform hover:scale-[1.02] ${
                loading 
                  ? 'bg-purple-300 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-md hover:shadow-lg'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Uploading...
                </span>
              ) : (
                'Add Module'
              )}
            </button>

            {response && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm text-center">
                ✅ {response.message || 'Module added successfully!'}
              </div>
            )}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm text-center">
                ❌ {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddModule;

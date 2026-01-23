import React, { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';

const CourseMaterialUpload = ({ token }: { token: string }) => {
  const [form, setForm] = useState({
    title: '',
    type: 'pdf',
    description: '',
    isReadOnly: 'false',
    duration: '',
    order: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResponse(null);

    if (!file) return setError('Please select a file to upload.');
    if (form.type === 'video' && !form.duration)
      return setError('Duration is required for video materials.');

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== '') formData.append(key, value.toString());
    });
    formData.append('file', file);

    try {
      setLoading(true);
      const token = getToken();
      const res = await fetch(
        `https://lms.threatexpert.cloud//api/educator/courses/${selectedCourseId}/materials`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || 'Upload failed');
      setResponse(result);

      setForm({
        title: '',
        type: 'pdf',
        description: '',
        isReadOnly: 'false',
        duration: '',
        order: '',
      });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
    <div className="min-h-screen bg-[#f9f7fd] py-10 px-4">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Upload Course Material</h1>
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="col-span-2 bg-white p-8 rounded-xl shadow-md space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Course *</label>
            <select
              value={selectedCourseId}
              onChange={e => setSelectedCourseId(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="e.g., Introduction to React"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
            >
              <option value="pdf">PDF</option>
              <option value="video">Video</option>
              <option value="image">Image</option>
              <option value="doc">DOC</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="Write a short description..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Read Only</label>
              <select
                name="isReadOnly"
                value={form.isReadOnly}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="false">False</option>
                <option value="true">True</option>
              </select>
            </div>

            {form.type === 'video' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration *</label>
                <input
                  type="number"
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
                  placeholder="e.g., 60"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
            <input
              type="number"
              name="order"
              value={form.order}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="Optional: Enter display order"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">File *</label>
            <input
              type="file"
              onChange={handleFileChange}
              ref={fileInputRef}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold transition duration-200 ${
              loading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700'
            }`}
          >
            {loading ? 'Uploading...' : 'Upload Material'}
          </button>

          {response && (
            <p className="text-green-600 text-sm text-center mt-2">✅ {response.message || 'Upload successful!'}</p>
          )}
          {error && (
            <p className="text-red-600 text-sm text-center mt-2">❌ {error}</p>
          )}
        </form>

        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center justify-center text-center border border-dashed border-gray-300">
          <div className="text-4xl text-gray-400 mb-3">📁</div>
          <p className="text-gray-700 font-medium mb-1">Upload Guidelines</p>
          <p className="text-sm text-gray-500">PDF, DOC, VIDEO, or IMAGE<br /> Max 100MB</p>
        </div>
      </div>
    </div>
    </DashboardLayout>
  );
};

export default CourseMaterialUpload;

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/sonner';

const SchedulePage = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [loadingCourses, setLoadingCourses] = useState(true);

  const [liveClasses, setLiveClasses] = useState<any[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    scheduledDate: '',
    duration: '',
    meetingLink: '',
  });

  // Fetch published courses
  useEffect(() => {
    const fetchCourses = async () => {
      setLoadingCourses(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://lms.threatexpert.cloud//api/educator/mycourses', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const published = (data.data?.courses || []).filter((c: any) => c.status === 'published');
        setCourses(published);
        if (published.length > 0) setSelectedCourseId(published[0].id);
      } catch {
        setCourses([]);
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, []);

  // Fetch live classes for selected course
  useEffect(() => {
    if (!selectedCourseId) {
      setLiveClasses([]);
      return;
    }
    const fetchLiveClasses = async () => {
      setLiveLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`https://lms.threatexpert.cloud//api/educator/courses/${selectedCourseId}/live-classes`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setLiveClasses(data.data?.liveClasses || []);
      } catch {
        setLiveClasses([]);
      } finally {
        setLiveLoading(false);
      }
    };
    fetchLiveClasses();
  }, [selectedCourseId]);

  // Handle form changes
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Open dialog to add class
  const handleOpenDialog = () => {
    setForm({
      title: '',
      description: '',
      scheduledDate: '',
      duration: '',
      meetingLink: '',
    });
    setOpenDialog(true);
  };

  // Close dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  // Add new live class
  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `https://lms.threatexpert.cloud//api/educator/courses/${selectedCourseId}/live-classes`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to schedule live class');
      toast.success('Live class scheduled successfully!');
      setOpenDialog(false);
      // Refresh live classes
      setLiveClasses(prev => [...prev, data.data.liveClass]);
    } catch (err: any) {
      toast.error(err.message || 'Failed to schedule live class');
    }
  };

  // Delete a live class
  const handleDeleteLiveClass = async (classId: string) => {
    if (!window.confirm('Are you sure you want to delete this live class?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/live-classes/${classId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete live class');
      toast.success('Live class deleted!');
      setLiveClasses(liveClasses.filter(lc => lc.id !== classId));
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete live class');
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-purple-700">Schedule & Manage Live Classes</h1>
        {/* Course Selector */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center gap-4">
          <label className="block font-medium text-lg text-gray-700">Select Course</label>
          <select
            value={selectedCourseId}
            onChange={e => setSelectedCourseId(e.target.value)}
            className="w-full md:w-80 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
          >
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          <Button onClick={handleOpenDialog} disabled={!selectedCourseId} className="md:ml-auto">
            + Add Live Class
          </Button>
        </div>

        {/* Live Classes List */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-6 text-purple-700">Scheduled Live Classes</h2>
          {liveLoading ? (
            <div className="flex justify-center py-10">
              <span className="text-gray-500">Loading live classes...</span>
            </div>
          ) : liveClasses.length === 0 ? (
            <div className="flex justify-center py-10">
              <span className="text-gray-400">No live classes scheduled for this course.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {liveClasses.map(lc => (
                <div key={lc.id} className="border rounded-xl p-5 bg-gradient-to-br from-purple-50 to-white shadow hover:shadow-lg transition">
                  <div className="font-semibold text-lg text-purple-800 mb-1">{lc.title}</div>
                  <div className="text-sm text-gray-700 mb-2">{lc.description}</div>
                  <div className="flex flex-wrap gap-4 text-xs text-gray-600 mb-2">
                    <span>
                      <b>Scheduled:</b> {new Date(lc.scheduledDate).toLocaleString()}
                    </span>
                    <span>
                      <b>Duration:</b> {lc.duration} min
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 mb-2">
                    <b>Meeting Link:</b>{' '}
                    <a
                      href={lc.meetingLink}
                      className="text-blue-600 underline break-all"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {lc.meetingLink}
                    </a>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="destructive" onClick={() => handleDeleteLiveClass(lc.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Live Class Dialog */}
      <Dialog open={openDialog} onOpenChange={handleCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Schedule Live Class for: <span className="text-purple-700">{courses.find(c => c.id === selectedCourseId)?.title}</span>
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSchedule} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <Input
                name="title"
                value={form.title}
                onChange={handleFormChange}
                required
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleFormChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Scheduled Date & Time</label>
              <Input
                type="datetime-local"
                name="scheduledDate"
                value={form.scheduledDate}
                onChange={handleFormChange}
                required
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
              <Input
                type="number"
                name="duration"
                value={form.duration}
                onChange={handleFormChange}
                required
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Meeting Link</label>
              <Input
                name="meetingLink"
                value={form.meetingLink}
                onChange={handleFormChange}
                required
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <DialogFooter>
              <Button type="submit" className="bg-purple-700 hover:bg-purple-800">
                Schedule
              </Button>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Cancel
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default SchedulePage;

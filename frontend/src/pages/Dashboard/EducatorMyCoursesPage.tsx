import React, { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Pencil, Trash2, Send } from "lucide-react";

const EducatorMyCoursesPage: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewedCourse, setViewedCourse] = useState<any | null>(null);
  const [materials, setMaterials] = useState<any[]>([]);
  const [materialsLoading, setMaterialsLoading] = useState(false);
  const [modules, setModules] = useState<any[]>([]);
  const [modulesLoading, setModulesLoading] = useState(false);
  const navigate = useNavigate();

  const fetchMyCourses = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("https://lms.threatexpert.cloud//api/educator/mycourses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch courses');
      }
      const data = await res.json();
      setCourses(Array.isArray(data.data?.courses) ? data.data.courses : []);
    } catch {
      toast.error("Failed to fetch your courses");
    } finally {
      setLoading(false);
    }
  };

  const fetchMaterials = async (courseId: string) => {
    setMaterialsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("https://lms.threatexpert.cloud//api/educator/materials", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      // Filter materials for this course
      setMaterials((data.data?.materials || []).filter((m: any) => m.courseId === courseId));
    } catch {
      toast.error("Failed to fetch course materials");
      setMaterials([]);
    } finally {
      setMaterialsLoading(false);
    }
  };

  // Fetch modules for a course
  const fetchModules = async (courseId: string) => {
    setModulesLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/courses/${courseId}/modules`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setModules(Array.isArray(data.data?.modules) ? data.data.modules : []);
    } catch {
      toast.error("Failed to fetch modules");
      setModules([]);
    } finally {
      setModulesLoading(false);
    }
  };

  const handleView = (course: any) => {
    setViewedCourse(course);
    fetchMaterials(course.id);
    fetchModules(course.id);
  };

  const handleCloseDialog = () => {
    setViewedCourse(null);
    setMaterials([]);
    setModules([]);
  };

  const handleDelete = async (courseId: string) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/courses/${courseId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete course");
      }
      toast.success("Course deleted successfully");
      fetchMyCourses();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete course");
    }
  };

  const handleEdit = (courseId: string) => {
    navigate(`/dashboard/upload-course?edit=${courseId}`);
  };

  const handleSubmitForReview = async (courseId: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/courses/${courseId}/submit`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to submit course for review");
      toast.success("Course submitted for review!");
      fetchMyCourses();
    } catch (err: any) {
      toast.error(err.message || "Failed to submit course for review");
    }
  };

  const handleSubmitMaterialForReview = async (materialId: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/materials/${materialId}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ approve: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to submit material for review");
      toast.success("Material submitted for admin review!");
      // Optionally refresh materials
      fetchMaterials(viewedCourse.id);
    } catch (err: any) {
      toast.error(err.message || "Failed to submit material for review");
    }
  };

  // Delete a module
  const handleDeleteModule = async (moduleId: string) => {
    if (!window.confirm("Are you sure you want to delete this module?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/modules/${moduleId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete module");
      }
      toast.success("Module deleted successfully");
      if (viewedCourse) fetchModules(viewedCourse.id);
    } catch (err: any) {
      toast.error(err.message || "Failed to delete module");
    }
  };

  // Edit a module (navigate to edit page or open dialog as per your app)
  const handleEditModule = (moduleId: string) => {
    navigate(`/dashboard/edit-module/${moduleId}`);
  };

  // Submit module for review
  const handleSubmitModuleForReview = async (moduleId: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/modules/${moduleId}/submit`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to submit module for review");
      toast.success("Module submitted for review!");
      if (viewedCourse) fetchModules(viewedCourse.id);
    } catch (err: any) {
      toast.error(err.message || "Failed to submit module for review");
    }
  };

  useEffect(() => {
    fetchMyCourses();
  }, []);

  return (
    <DashboardLayout>
      <div className="px-6 py-8 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">📚 My Courses</h1>

        {loading ? (
          <div className="text-center text-lg text-gray-600">Loading...</div>
        ) : courses.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">No courses found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="bg-white shadow-md rounded-xl overflow-hidden transition hover:shadow-lg">
                <CardContent className="p-5">
                  {typeof course.thumbnail === 'string' && course.thumbnail && (
                    <img
                      src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                      alt={course.title}
                      className="w-full h-44 object-cover rounded mb-4"
                    />
                  )}
                  <h3 className="text-xl font-semibold text-gray-800">{course.title}</h3>
                  <p className="text-sm text-gray-500 mb-1">
                    {course.category || 'Uncategorized'} • {course.level || 'All Levels'}
                  </p>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-2">{course.description}</p>

                  <div className="flex justify-between text-sm font-medium text-gray-700 mb-4">
                    <span>₹{course.price}</span>
                    <span>{course.duration} hrs</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(course.id)}>
                      ✏️ Edit
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(course.id)}>
                      🗑 Delete
                    </Button>
                    {course.status === 'draft' && (
                      <Button size="sm" onClick={() => handleSubmitForReview(course.id)}>
                        🚀 Submit for Review
                      </Button>
                    )}
                    {course.status === 'published' && (
                      <span className="px-3 py-1 rounded bg-green-100 text-green-700 text-xs font-semibold self-center">
                        ✅ Published
                      </span>
                    )}
                    {course.status === 'pending' && (
                      <span className="px-3 py-1 rounded bg-yellow-100 text-yellow-700 text-xs font-semibold self-center">
                        ⏳ Pending
                      </span>
                    )}
                    <Button size="sm" variant="secondary" onClick={() => handleView(course)}>
                      🔍 View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* View Course Dialog */}
      <Dialog open={!!viewedCourse} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-h-[85vh] overflow-y-auto p-6 rounded-2xl shadow-2xl border border-white/20 bg-white/70 backdrop-blur-lg transition-all duration-300 animate-fadeIn scale-95">
          <DialogHeader>
            <DialogTitle className="text-3xl font-extrabold text-gray-900 drop-shadow-sm">
              {viewedCourse?.title || 'Course Details'}
            </DialogTitle>
          </DialogHeader>

          {viewedCourse && (
            <div className="space-y-4 text-sm text-gray-800">
              <p><span className="font-semibold">📄 Description:</span> {viewedCourse.description}</p>
              <p><span className="font-semibold">🗂 Category:</span> {viewedCourse.category || 'Uncategorized'}</p>
              <p><span className="font-semibold">🎯 Level:</span> {viewedCourse.level || 'All Levels'}</p>
              <p><span className="font-semibold">💰 Price:</span> ₹{viewedCourse.price}</p>
              <p><span className="font-semibold">⏱ Duration:</span> {viewedCourse.duration} hrs</p>
              <p>
                <span className="font-semibold">📌 Status:</span>
                <span className={`ml-2 px-2 py-1 rounded text-xs font-bold uppercase ${
                  viewedCourse.status === 'published' ? 'bg-green-200 text-green-800' :
                  viewedCourse.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                  'bg-gray-200 text-gray-800'
                }`}>
                  {viewedCourse.status}
                </span>
              </p>
              <p><span className="font-semibold">📅 Created:</span> {new Date(viewedCourse.createdAt).toLocaleString()}</p>
              <p><span className="font-semibold">🛠 Updated:</span> {new Date(viewedCourse.updatedAt).toLocaleString()}</p>

              <hr className="my-4 border-gray-300" />

              <h3 className="text-xl font-semibold sticky top-0 bg-white/80 backdrop-blur py-2 z-10">📦 Materials</h3>
              {materialsLoading ? (
                <p className="text-gray-500">Loading materials...</p>
              ) : materials.length === 0 ? (
                <p className="text-gray-500">No materials found for this course.</p>
              ) : (
                <div className="space-y-4">
                  {materials.map((mat) => (
                    <div key={mat.id} className="border border-gray-200 rounded-lg p-4 bg-white hover:bg-gray-50 transition shadow-sm">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium text-gray-900">
                          📘 {mat.title}
                          <span className="ml-2 text-xs text-gray-500">({mat.type})</span>
                        </div>
                        {mat.status === 'draft' && (
                          <Button
                            size="sm"
                            className="text-xs"
                            onClick={() => handleSubmitMaterialForReview(mat.id)}
                          >
                            Submit for Review
                          </Button>
                        )}
                      </div>
                      <p className="text-gray-700 mb-2">{mat.description}</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs text-gray-600">
                        <div><b>🔒 Read Only:</b> {mat.isReadOnly ? 'Yes' : 'No'}</div>
                        {mat.duration && <div><b>⏳ Duration:</b> {mat.duration} min</div>}
                        <div><b>📐 Order:</b> {mat.order}</div>
                        <div><b>📂 Status:</b> {mat.status}</div>
                      </div>
                      <a
                        href={`https://lms.threatexpert.cloud//${mat.filePath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 underline text-xs mt-2 inline-block"
                      >
                        🔗 View File
                      </a>
                    </div>
                  ))}
                </div>
              )}

              <hr className="my-4 border-gray-300" />

              <h3 className="text-xl font-semibold sticky top-0 bg-white/80 backdrop-blur py-2 z-10">📚 Modules</h3>
              {modulesLoading ? (
                <p className="text-gray-500">Loading modules...</p>
              ) : modules.length === 0 ? (
                <p className="text-gray-500">No modules found for this course.</p>
              ) : (
                <div className="space-y-4">
                  {modules.map((mod) => (
                    <div key={mod.id} className="border border-gray-200 rounded-lg p-4 bg-white hover:bg-gray-50 transition shadow-sm">
                      <div className="flex justify-between items-center mb-2">
                        <div>
                          <span className="font-medium text-gray-900">#{mod.order} {mod.title}</span>
                          <span className="ml-2 text-xs text-gray-500">({mod.status})</span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="icon" variant="ghost" onClick={() => handleEditModule(mod.id)} title="Edit">
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => handleDeleteModule(mod.id)} title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          {(mod.status === "draft" || mod.status === "rejected") && (
                            <Button size="icon" variant="ghost" onClick={() => handleSubmitModuleForReview(mod.id)} title="Submit for Review">
                              <Send className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-700 mb-1">
                        <b>Video:</b>{" "}
                        <a href={mod.videoLink} target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">
                          {mod.videoLink}
                        </a>
                      </div>
                      <div className="text-xs text-gray-700 mb-1">
                        <b>Description:</b> {mod.description}
                      </div>
                      <div className="text-xs text-gray-700 mb-1">
                        <b>Status:</b> {mod.status}
                      </div>
                      <div className="text-xs text-gray-500">
                        <b>Created:</b> {new Date(mod.createdAt).toLocaleString()} | <b>Updated:</b> {new Date(mod.updatedAt).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={handleCloseDialog}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default EducatorMyCoursesPage;
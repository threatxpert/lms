import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/sonner';
import { PlusCircle, Edit, Trash2, BookOpen, FileText, Video, File, Users, CheckCircle2, Clock, Eye } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: number;
  thumbnail?: string | File;
  enrollmentCount: number;
  status: 'draft' | 'published' | 'rejected' | string;
  createdAt: string;
  updatedAt: string;
  rejectionReason?: string | null;
  approvedBy?: string | null;
  publishedAt?: string | null;
  creatorId: string;
  category?: string;
  level?: string;
  videoLink?: string;
  tags?: string;
}

interface ApiResponse {
  status: string;
  data: {
    courses: Course[];
    total: number;
    page: number;
    pages: number;
  };
}

const ContentManagementPage = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [pendingCourses, setPendingCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingPending, setIsLoadingPending] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Partial<Course>>({
    title: '',
    description: '',
    price: '0',
    category: '',
    level: '',
    duration: 0,
  });
  const [pendingExams, setPendingExams] = useState<any[]>([]);
  const [viewedCourse, setViewedCourse] = useState<Course | null>(null);
  const [viewedExam, setViewedExam] = useState<any | null>(null);
  const [pendingLiveClasses, setPendingLiveClasses] = useState<any[]>([]);
  const [isLoadingPendingLive, setIsLoadingPendingLive] = useState(false);
  const [pendingMaterials, setPendingMaterials] = useState<any[]>([]);
  const [isLoadingPendingMaterials, setIsLoadingPendingMaterials] = useState(false);
  const [viewedPendingItem, setViewedPendingItem] = useState<any | null>(null);
  const [viewedPendingType, setViewedPendingType] = useState<string | null>(null);
  const [pendingModules, setPendingModules] = useState<any[]>([]);
  const [isLoadingPendingModules, setIsLoadingPendingModules] = useState(false);
  const [pendingEbooks, setPendingEbooks] = useState<any[]>([]);
  const [isLoadingPendingEbooks, setIsLoadingPendingEbooks] = useState(false);

  const getToken = () => localStorage.getItem('token');

  const handleAuthError = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.error('Session expired. Please login again.');
    navigate('/login');
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      const token = getToken();
      const response = await fetch('https://lms.threatexpert.cloud//api/educator/courses', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        throw new Error('Failed to fetch courses');
      }

      const data: ApiResponse = await response.json();
      const fetchedCourses = Array.isArray(data.data?.courses) ? data.data.courses : [];
      setCourses(fetchedCourses);
    } catch (err) {
      console.error(err);
      toast.error('Error fetching courses');
      setCourses([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch pending courses for admin approval
  const fetchPendingCourses = async () => {
    setIsLoadingPending(true);
    try {
      const token = getToken();
      const response = await fetch('https://lms.threatexpert.cloud//api/admin/approvals/courses', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch pending courses');
      }
      const data = await response.json();
      // Use data.data.items instead of data.data.courses
      setPendingCourses(Array.isArray(data.data?.items) ? data.data.items : []);
    } catch (err: any) {
      toast.error(err.message || 'Error fetching pending courses');
      setPendingCourses([]);
    } finally {
      setIsLoadingPending(false);
    }
  };

  // Fetch all pending exams (not by course)
  const fetchPendingExams = async () => {
    try {
      const token = getToken();
      const res = await fetch('https://lms.threatexpert.cloud//api/admin/pending-exams', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch pending exams');
      }
      const data = await res.json();
      setPendingExams(Array.isArray(data.data?.exams) ? data.data.exams : []);
    } catch (err: any) {
      toast.error(err.message || 'Error fetching pending exams');
      setPendingExams([]);
    }
  };

  // Fetch pending live classes for admin approval
  const fetchPendingLiveClasses = async () => {
    setIsLoadingPendingLive(true);
    try {
      const token = getToken();
      const response = await fetch('https://lms.threatexpert.cloud//api/admin/pending-live-classes', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch pending live classes');
      }
      const data = await response.json();
      setPendingLiveClasses(Array.isArray(data.data?.liveClasses) ? data.data.liveClasses : []);
    } catch (err: any) {
      toast.error(err.message || 'Error fetching pending live classes');
      setPendingLiveClasses([]);
    } finally {
      setIsLoadingPendingLive(false);
    }
  };

  const fetchPendingMaterials = async () => {
    setIsLoadingPendingMaterials(true);
    try {
      const token = getToken();
      const response = await fetch('https://lms.threatexpert.cloud//api/admin/pending-materials', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch pending materials');
      }
      const data = await response.json();
      setPendingMaterials(Array.isArray(data.data?.materials) ? data.data.materials : []);
    } catch (err: any) {
      toast.error(err.message || 'Error fetching pending materials');
      setPendingMaterials([]);
    } finally {
      setIsLoadingPendingMaterials(false);
    }
  };

  // Fetch pending modules for admin approval
  const fetchPendingModules = async () => {
    setIsLoadingPendingModules(true);
    try {
      const token = getToken();
      const response = await fetch('https://lms.threatexpert.cloud//api/admin/pending-modules', {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch pending modules');
      }
      const data = await response.json();
      setPendingModules(Array.isArray(data.data?.modules) ? data.data.modules : []);
    } catch (err: any) {
      toast.error(err.message || 'Error fetching pending modules');
      setPendingModules([]);
    } finally {
      setIsLoadingPendingModules(false);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    if (!confirm('Are you sure you want to delete this course?')) return;
    const token = getToken();

    try {
      const response = await fetch(`https://lms.threatexpert.cloud//api/educator/courses/${id}`, {
        method: 'DELETE',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        throw new Error('Failed to delete course');
      }
      toast.success('Course deleted successfully');
      fetchCourses();
    } catch (err) {
      console.error(err);
      toast.error('Error deleting course');
    }
  };

  const handleViewCourse = (id: string) => {
    navigate(`/courses/${id}`);
  };

  const handleEditCourse = (course: Course) => {
    setSelectedCourse(course);
    setIsEditMode(true);
    setIsDialogOpen(true);
  };

  const handleCreateCourse = () => {
    setSelectedCourse({
      title: '',
      description: '',
      price: '0',
      category: '',
      level: '',
      duration: 0,
    });
    setIsEditMode(false);
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    const token = getToken();
    const url = isEditMode
      ? `https://lms.threatexpert.cloud//api/educator/courses/${selectedCourse.id}`
      : 'https://lms.threatexpert.cloud//api/educator/courses';
    const method = isEditMode ? 'PUT' : 'POST';

    const formData = new FormData();
    formData.append('title', selectedCourse.title || '');
    formData.append('description', selectedCourse.description || '');
    formData.append('price', selectedCourse.price || '0');
    formData.append('category', selectedCourse.category || '');
    formData.append('level', selectedCourse.level || '');
    formData.append('duration', String(selectedCourse.duration || 0));
    if (selectedCourse.thumbnail instanceof File) {
      formData.append('thumbnail', selectedCourse.thumbnail);
    }

    try {
      const response = await fetch(url, {
        method,
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Something went wrong');
      }
      const data = await response.json();

      toast.success(isEditMode ? 'Course updated successfully' : 'Course created successfully');
      fetchCourses();
      setIsDialogOpen(false);
      setSelectedCourse({
        title: '',
        description: '',
        price: '0',
        category: '',
        level: '',
        duration: 0,
      });
    } catch (error: any) {
      console.error('Error:', error.message);
      toast.error(error.message || 'Failed to save course');
    }
  };

  // Approve a course
  const handleApproveCourse = async (courseId: string) => {
    try {
      const token = getToken();
      const response = await fetch(`https://lms.threatexpert.cloud//api/admin/courses/${courseId}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ approved: true }),
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve course');
      }
      const data = await response.json();
      toast.success('Course approved!');
      fetchPendingCourses();
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve course');
    }
  };

  // Approve an exam
  const handleApproveExam = async (examId: string) => {
    try {
      const token = getToken();
      const response = await fetch(`https://lms.threatexpert.cloud//api/admin/exams/${examId}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ approved: true }),
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve exam');
      }
      const data = await response.json();
      toast.success('Exam approved!');
      fetchPendingExams();
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve exam');
    }
  };

  // Approve a live class
  const handleApproveLiveClass = async (classId: string) => {
    try {
      const token = getToken();
      const response = await fetch(`https://lms.threatexpert.cloud//api/admin/live-classes/${classId}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ approved: true }),
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve live class');
      }
      const data = await response.json();
      toast.success('Live class approved!');
      fetchPendingLiveClasses();
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve live class');
    }
  };

  // Approve a material
  const handleApproveMaterial = async (materialId: string) => {
    try {
      const token = getToken();
      const response = await fetch(`https://lms.threatexpert.cloud//api/admin/materials/${materialId}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ approved: true }),
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve material');
      }
      const data = await response.json();
      toast.success('Material approved!');
      // Optionally refresh materials list here
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve material');
    }
  };

  // Approve a module
  const handleApproveModule = async (moduleId: string) => {
    try {
      const token = getToken();
      const response = await fetch(`https://lms.threatexpert.cloud//api/admin/modules/${moduleId}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ approved: true }),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve module');
      }
      const data = await response.json();
      toast.success('Module approved!');
      fetchPendingModules();
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve module');
    }
  };

  // Group pending exams by course
  const examsByCourse = Array.isArray(pendingExams)
    ? pendingExams.reduce((acc: any, exam: any) => {
        const courseId = exam.course?.id || 'uncategorized';
        if (!acc[courseId]) acc[courseId] = [];
        acc[courseId].push(exam);
        return acc;
      }, {})
    : {};

  // Build a lookup map for courseId -> course title
  const courseTitleMap = [...courses, ...pendingCourses].reduce((acc, course) => {
    acc[course.id] = course.title;
    return acc;
  }, {} as Record<string, string>);

  // Fetch pending courses and exams on mount
  useEffect(() => {
    fetchPendingCourses();
    fetchPendingExams();
    fetchPendingLiveClasses();
    fetchPendingMaterials();
    fetchPendingModules();
    fetchPendingEbooks();
  }, []);

  // Fetch pending ebooks for admin approval
  const fetchPendingEbooks = async () => {
    setIsLoadingPendingEbooks(true);
    try {
      const token = getToken();
      if (!token) {
        toast.error('Authentication token missing');
        handleAuthError();
        return;
      }
      
      const response = await fetch('https://lms.threatexpert.cloud//api/admin/pending-ebooks', {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to fetch pending ebooks: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Pending ebooks response:', data); // Debug log
      
      // Handle response format - ebooks are in data.data.ebooks
      const ebooks = data.data?.ebooks || [];
      setPendingEbooks(Array.isArray(ebooks) ? ebooks : []);
      
      if (!Array.isArray(ebooks) || ebooks.length === 0) {
        console.log('No pending ebooks found');
      }
    } catch (err: any) {
      console.error('Error fetching pending ebooks:', err);
      toast.error(err.message || 'Error fetching pending ebooks');
      setPendingEbooks([]);
    } finally {
      setIsLoadingPendingEbooks(false);
    }
  };

  // Approve an ebook
  const handleApproveEbook = async (ebookId: string) => {
    try {
      const token = getToken();
      const response = await fetch(`https://lms.threatexpert.cloud//api/admin/ebooks/${ebookId}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ approved: true }),
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleAuthError();
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve ebook');
      }
      const data = await response.json();
      toast.success('Ebook approved!');
      fetchPendingEbooks();
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve ebook');
    }
  };

  // Filter published courses for the "Courses" tab
  const publishedCourses = courses;

  // Filter pending courses for the "Pending Approvals" tab
  const pendingCoursesFiltered = pendingCourses.filter(
    (course) => course.status !== "published" && course.status !== "draft"
  );

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <Tabs defaultValue="courses" className="w-full">
          <TabsList className="mb-8 flex gap-4">
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" /> Courses
            </TabsTrigger>
            <TabsTrigger value="pending" className="flex items-center gap-2">
              <Clock className="w-5 h-5" /> Pending Approvals
            </TabsTrigger>
            <TabsTrigger value="ebooks" className="flex items-center gap-2">
              <FileText className="w-5 h-5" /> Ebooks
            </TabsTrigger>
          </TabsList>

          {/* Courses Tab */}
          <TabsContent value="courses">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold flex items-center gap-2 text-purple-700">
                <BookOpen className="w-7 h-7" /> Manage Courses
              </h2>
              <Button variant="outline" className="flex items-center gap-2" onClick={handleCreateCourse}>
                <PlusCircle size={18} /> Add Course
              </Button>
            </div>
            {isLoading ? (
              <div className="text-center py-16 text-gray-500">Loading courses...</div>
            ) : Array.isArray(publishedCourses) && publishedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {publishedCourses.map((course) => {
                  // Parse tags for display
                  let tagsArr: string[] = [];
                  if (course.tags) {
                    try {
                      tagsArr = JSON.parse(
                        typeof course.tags === 'string'
                          ? course.tags.replace(/^"+|"+$/g, '')
                          : course.tags
                      );
                    } catch {
                      tagsArr = [];
                    }
                  }
                  return (
                    <div
                      key={course.id}
                      className="bg-white border border-purple-100 rounded-2xl shadow-lg p-6 flex flex-col hover:shadow-xl transition"
                    >
                      {course.thumbnail && (
                        <img
                          src={
                            typeof course.thumbnail === 'string'
                              ? course.thumbnail.startsWith('https')
                                ? course.thumbnail
                                : `https://lms.threatexpert.cloud//uploads/${course.thumbnail}`
                              : ''
                          }
                          alt={course.title}
                          className="w-full h-44 object-cover rounded-xl mb-4 border"
                        />
                      )}
                      <h3 className="text-xl font-semibold mb-1 text-purple-800">{course.title}</h3>
                      <p className="text-sm text-gray-500 mb-2">
                        {course.category || 'Uncategorized'} • {course.level || 'All Levels'}
                      </p>
                      <p className="text-sm text-gray-700 line-clamp-3 mb-2">{course.description}</p>
                      {/* Tags as chips */}
                      {tagsArr.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className="text-xs text-gray-400 font-semibold">Tags:</span>
                          {tagsArr.map((tag, idx) => (
                            <span
                              key={idx}
                              className="inline-block bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>₹{course.price}</span>
                        <span>{course.duration} hrs</span>
                      </div>
                      <div className="flex gap-2 mt-auto">
                        <Button size="sm" variant="outline" onClick={() => handleViewCourse(course.id)}>
                          <Eye className="w-4 h-4 mr-1" /> View
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleEditCourse(course)}>
                          <Edit size={16} className="mr-1" /> Edit
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDeleteCourse(course.id)}>
                          <Trash2 size={16} className="mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 text-gray-400">No courses available.</div>
            )}
          </TabsContent>

          {/* Pending Approvals Tab */}
          <TabsContent value="pending">
            <div className="flex flex-col gap-12">
              {/* Pending Courses */}
              <section className="bg-white border border-yellow-100 rounded-2xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 text-yellow-700">
                    <BookOpen className="w-6 h-6" /> Pending Course Approvals
                  </h2>
                  <Button variant="outline" onClick={() => { fetchPendingCourses(); fetchPendingExams(); }}>
                    <Clock className="w-4 h-4 mr-1" /> Refresh
                  </Button>
                </div>
                {isLoadingPending ? (
                  <div className="text-center py-10 text-gray-500">Loading pending courses...</div>
                ) : pendingCoursesFiltered.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">No pending courses.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingCoursesFiltered.map((course) => (
                      <div key={course.id} className="bg-yellow-50 border border-yellow-200 rounded-xl shadow p-5 flex flex-col hover:shadow-lg transition">
                        <div className="flex items-center gap-2 mb-2">
                          <BookOpen className="w-5 h-5 text-yellow-600" />
                          <h3 className="text-lg font-semibold">{course.title}</h3>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">{course.category || 'Uncategorized'} • {course.level || 'All Levels'}</p>
                        <p className="text-sm text-gray-700 mb-2">{course.description}</p>
                        <div className="flex justify-between text-xs text-gray-600 mb-2">
                          <span>₹{course.price}</span>
                          <span>{course.duration} hrs</span>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button size="sm" variant="outline" onClick={() => { setViewedPendingItem(course); setViewedPendingType('course'); }}>
                            <Eye className="w-4 h-4 mr-1" /> View
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApproveCourse(course.id)}>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Pending Exams */}
              <section className="bg-white border border-blue-100 rounded-2xl shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-blue-700">
                  <FileText className="w-6 h-6" /> Pending Exams
                </h2>
                {Object.keys(examsByCourse).length === 0 ? (
                  <div className="text-center py-10 text-gray-400">No pending exams.</div>
                ) : (
                  Object.entries(examsByCourse).map(([courseId, exams]: [string, any[]]) => (
                    <div key={courseId} className="mb-8">
                      <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        {courseTitleMap[courseId] || exams[0].course?.title || "Uncategorized"}
                      </h3>
                      <div className="space-y-3">
                        {exams.map((exam) => (
                          <div key={exam.id} className="flex flex-col md:flex-row md:items-center justify-between border rounded-xl px-4 py-3 bg-blue-50 shadow-sm hover:shadow transition">
                            <div>
                              <span className="font-medium">{exam.title}</span>
                              <span className="ml-2 text-xs text-gray-500">
                                by {exam.creator?.name} | Course: {courseTitleMap[courseId] || exam.course?.title || "N/A"}
                              </span>
                            </div>
                            <div className="flex gap-2 mt-2 md:mt-0">
                              <Button size="sm" variant="outline" onClick={() => setViewedExam(exam)}>
                                <Eye className="w-4 h-4 mr-1" /> View
                              </Button>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApproveExam(exam.id)}>
                                <CheckCircle2 className="w-4 h-4 mr-1" /> Approve Exam
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </section>

              {/* Pending Live Classes */}
              <section className="bg-white border border-purple-100 rounded-2xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 text-purple-700">
                    <Video className="w-6 h-6" /> Pending Live Classes
                  </h2>
                  <Button variant="outline" onClick={fetchPendingLiveClasses}>
                    <Clock className="w-4 h-4 mr-1" /> Refresh
                  </Button>
                </div>
                {isLoadingPendingLive ? (
                  <div className="text-center py-10 text-gray-500">Loading pending live classes...</div>
                ) : pendingLiveClasses.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">No pending live classes.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingLiveClasses.map((live) => (
                      <div key={live.id} className="bg-purple-50 border border-purple-200 rounded-xl shadow p-5 flex flex-col hover:shadow-lg transition">
                        <div className="flex items-center gap-2 mb-2">
                          <Video className="w-5 h-5 text-purple-600" />
                          <h3 className="text-lg font-semibold">{live.title}</h3>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">{live.description}</p>
                        <div className="text-xs text-gray-600 mb-2">
                          <span>Scheduled: {new Date(live.scheduledDate).toLocaleString()}</span>
                          <br />
                          <span>Duration: {live.duration} min</span>
                          <br />
                          <span>Meeting Link: <a href={live.meetingLink} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">{live.meetingLink}</a></span>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApproveLiveClass(live.id)}>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => { setViewedPendingItem(live); setViewedPendingType('live'); }}>
                            <Eye className="w-4 h-4 mr-1" /> View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Pending Materials */}
              <section className="bg-white border border-green-100 rounded-2xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 text-green-700">
                    <File className="w-6 h-6" /> Pending Materials
                  </h2>
                  <Button variant="outline" onClick={fetchPendingMaterials}>
                    <Clock className="w-4 h-4 mr-1" /> Refresh
                  </Button>
                </div>
                {isLoadingPendingMaterials ? (
                  <div className="text-center py-10 text-gray-500">Loading pending materials...</div>
                ) : pendingMaterials.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">No pending materials.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingMaterials.map((mat) => (
                      <div key={mat.id} className="bg-green-50 border border-green-200 rounded-xl shadow p-5 flex flex-col hover:shadow-lg transition">
                        <div className="flex items-center gap-2 mb-2">
                          <File className="w-5 h-5 text-green-600" />
                          <h3 className="text-lg font-semibold">{mat.title}</h3>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">{mat.type}</p>
                        <p className="text-sm text-gray-700 mb-2">{mat.description}</p>
                        <div className="text-xs text-gray-600 mb-2">
                          <span>Order: {mat.order}</span>
                          <br />
                          <span>Status: {mat.status}</span>
                          <br />
                          <span>Course: {mat.Course?.title || 'N/A'}</span>
                          <br />
                          <a
                            href={`https://lms.threatexpert.cloud//${mat.filePath}`}
                            className="text-blue-600 underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApproveMaterial(mat.id)}>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => { setViewedPendingItem(mat); setViewedPendingType('material'); }}>
                            <Eye className="w-4 h-4 mr-1" /> View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Pending Modules */}
              <section className="bg-white border border-indigo-100 rounded-2xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 text-indigo-700">
                    <BookOpen className="w-6 h-6" /> Pending Module Approvals
                  </h2>
                  <Button variant="outline" onClick={fetchPendingModules}>
                    <Clock className="w-4 h-4 mr-1" /> Refresh
                  </Button>
                </div>
                {isLoadingPendingModules ? (
                  <div className="text-center py-10 text-gray-500">Loading pending modules...</div>
                ) : pendingModules.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">No pending modules.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingModules.map((mod) => (
                      <div key={mod.id} className="bg-indigo-50 border border-indigo-200 rounded-xl shadow p-5 flex flex-col hover:shadow-lg transition">
                        <div className="flex items-center gap-2 mb-2">
                          <BookOpen className="w-5 h-5 text-indigo-600" />
                          <h3 className="text-lg font-semibold">{mod.title}</h3>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">
                          Course: {mod.Course?.title || 'N/A'}<br />
                          Educator: {mod.Course?.creator?.name} ({mod.Course?.creator?.email})
                        </p>
                        <p className="text-sm text-gray-700 mb-2">{mod.description}</p>
                        <div className="text-xs text-gray-600 mb-2">
                          <span>Order: {mod.order}</span>
                          <br />
                          <span>Status: {mod.status}</span>
                          <br />
                          <span>Created: {new Date(mod.createdAt).toLocaleString()}</span>
                          <br />
                          <span>Updated: {new Date(mod.updatedAt).toLocaleString()}</span>
                          <br />
                          <span>
                            Video:{" "}
                            <a href={mod.videoLink} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">
                              {mod.videoLink}
                            </a>
                          </span>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApproveModule(mod.id)}>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </TabsContent>

          {/* Ebooks Tab */}
          <TabsContent value="ebooks">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-700">
                  <FileText className="w-6 h-6" /> Manage Ebooks
                </h2>
                <Button variant="outline" onClick={fetchPendingEbooks}>
                  <Clock className="w-4 h-4 mr-1" /> Refresh
                </Button>
              </div>

              {/* Pending Ebooks */}
              <section className="bg-white border border-purple-100 rounded-2xl shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" /> Pending Ebook Approvals
                </h3>
                {isLoadingPendingEbooks ? (
                  <div className="text-center py-10 text-gray-500">Loading pending ebooks...</div>
                ) : pendingEbooks.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">No pending ebooks.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingEbooks.map((ebook) => (
                      <div key={ebook.id} className="bg-purple-50 border border-purple-200 rounded-xl shadow p-5 flex flex-col hover:shadow-lg transition">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="w-5 h-5 text-purple-600" />
                          <h3 className="text-lg font-semibold">{ebook.title}</h3>
                        </div>
                        {ebook.author && (
                          <p className="text-xs text-gray-600 mb-1">Author: {ebook.author}</p>
                        )}
                        {ebook.category && (
                          <p className="text-xs text-gray-500 mb-1">{ebook.category}</p>
                        )}
                        <p className="text-sm text-gray-700 mb-2 line-clamp-2">{ebook.description || 'No description'}</p>
                        <div className="flex justify-between text-xs text-gray-600 mb-2">
                          <span>₹{ebook.price || '0'}</span>
                        </div>
                        <div className="flex gap-2 mt-auto">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApproveEbook(ebook.id)}>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Course Details Dialog */}
      <Dialog open={!!viewedCourse} onOpenChange={() => setViewedCourse(null)}>
        <DialogContent className="max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Course Details</DialogTitle>
          </DialogHeader>
          {viewedCourse && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold">{viewedCourse.title}</h2>
              <p>{viewedCourse.description}</p>
              <p>Category: {viewedCourse.category}</p>
              <p>Level: {viewedCourse.level}</p>
              <p>Price: ₹{viewedCourse.price}</p>
              <p>Duration: {viewedCourse.duration} hrs</p>
              <p>Status: <span className="inline-block px-2 py-1 rounded bg-gray-100">{viewedCourse.status}</span></p>
              {viewedCourse.thumbnail && (
                <img
                  src={
                    typeof viewedCourse.thumbnail === 'string'
                      ? viewedCourse.thumbnail.startsWith('https')
                        ? viewedCourse.thumbnail
                        : `https://lms.threatexpert.cloud//uploads/${viewedCourse.thumbnail}`
                      : ''
                  }
                  alt={viewedCourse.title}
                  className="w-full h-40 object-cover rounded mb-3"
                />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Exam Details Dialog */}
      <Dialog open={!!viewedExam} onOpenChange={() => setViewedExam(null)}>
        <DialogContent className="max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Exam Details</DialogTitle>
          </DialogHeader>
          {viewedExam && (
            <div className="space-y-2">
              <h2 className="text-lg font-bold">{viewedExam.title}</h2>
              <p>Status: <span className="inline-block px-2 py-1 rounded bg-gray-100">{viewedExam.status}</span></p>
              <p>Course: {viewedExam.course?.title || courseTitleMap[viewedExam.course?.id] || "N/A"}</p>
              <p>Created by: {viewedExam.creator?.name} ({viewedExam.creator?.email})</p>
              <div>
                <h4 className="font-semibold mt-2 mb-2 text-base">Questions:</h4>
                <div className="space-y-4">
                  {viewedExam.ExamQuestions?.map((q: any, idx: number) => (
                    <div key={q.id} className="border rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-base">Q{idx + 1}: {q.questionText}</span>
                        <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">{q.questionType?.toUpperCase()}</span>
                      </div>
                      {Array.isArray(q.options) && (
                        <ul className="list-disc ml-6 mb-2">
                          {q.options.map((opt: string, i: number) => (
                            <li
                              key={i}
                              className={
                                opt === q.correctAnswer
                                  ? "font-semibold text-green-700"
                                  : ""
                              }
                            >
                              {opt}
                              {opt === q.correctAnswer && (
                                <span className="ml-2 text-green-600 text-xs">(Correct)</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="text-xs text-gray-500">
                        Marks: {q.marks} | Order: {q.order}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add/Edit Course Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isEditMode ? 'Edit Course' : 'Add New Course'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input
                value={selectedCourse.title || ''}
                onChange={(e) => setSelectedCourse({ ...selectedCourse, title: e.target.value })}
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={selectedCourse.description || ''}
                onChange={(e) => setSelectedCourse({ ...selectedCourse, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Price</Label>
                <Input
                  type="number"
                  value={selectedCourse.price || '0'}
                  onChange={(e) => setSelectedCourse({ ...selectedCourse, price: e.target.value })}
                />
              </div>
              <div>
                <Label>Duration (in hours)</Label>
                <Input
                  type="number"
                  value={selectedCourse.duration?.toString() || '0'}
                  onChange={(e) =>
                    setSelectedCourse({ ...selectedCourse, duration: parseFloat(e.target.value) || 0 })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category</Label>
                <Input
                  value={selectedCourse.category || ''}
                  onChange={(e) => setSelectedCourse({ ...selectedCourse, category: e.target.value })}
                />
              </div>
              <div>
                <Label>Level</Label>
                <Input
                  value={selectedCourse.level || ''}
                  onChange={(e) => setSelectedCourse({ ...selectedCourse, level: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Thumbnail</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setSelectedCourse({ ...selectedCourse, thumbnail: e.target.files?.[0] })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSubmit}>{isEditMode ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pending Item Details Dialog */}
      <Dialog
        open={!!viewedPendingItem}
        onOpenChange={() => setViewedPendingItem(null)}
      >
        <DialogContent className="max-h-[90vh] w-full max-w-3xl overflow-y-auto p-8">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-purple-700">
              {viewedPendingType === 'course' && (
                <>
                  <BookOpen className="w-7 h-7 text-purple-500" />
                  Pending Course Details
                </>
              )}
              {viewedPendingType === 'exam' && (
                <>
                  <FileText className="w-7 h-7 text-blue-500" />
                  Pending Exam Details
                </>
              )}
              {viewedPendingType === 'live' && (
                <>
                  <Video className="w-7 h-7 text-purple-500" />
                  Pending Live Class Details
                </>
              )}
              {viewedPendingType === 'material' && (
                <>
                  <File className="w-7 h-7 text-green-500" />
                  Pending Material Details
                </>
              )}
              {viewedPendingType === 'module' && (
                <>
                  <BookOpen className="w-7 h-7 text-indigo-500" />
                  Pending Module Details
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          {viewedPendingItem && (
            <div className="space-y-6 text-base">
              {/* Course */}
              {viewedPendingType === 'course' && (
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Left: Thumbnail and Video */}
                  <div className="md:w-1/3 flex flex-col gap-6">
                    {viewedPendingItem.thumbnail && (
                      <img
                        src={
                          typeof viewedPendingItem.thumbnail === 'string'
                            ? viewedPendingItem.thumbnail.startsWith('https')
                              ? viewedPendingItem.thumbnail
                              : `https://lms.threatexpert.cloud//uploads/${viewedPendingItem.thumbnail}`
                            : ''
                        }
                        alt={viewedPendingItem.title}
                        className="w-full h-56 object-cover rounded-xl border shadow"
                      />
                    )}
                    {viewedPendingItem.videoLink && (
                      <div>
                        <div className="font-semibold mb-2 flex items-center gap-2 text-purple-700">
                          <Video className="w-5 h-5" /> Course Video
                        </div>
                        <div className="aspect-video rounded-xl overflow-hidden border shadow">
                          <iframe
                            width="100%"
                            height="100%"
                            src={
                              viewedPendingItem.videoLink.includes('youtube.com') || viewedPendingItem.videoLink.includes('youtu.be')
                                ? `https://www.youtube.com/embed/${
                                    viewedPendingItem.videoLink.split('v=')[1]?.split('&')[0] ||
                                    viewedPendingItem.videoLink.split('/').pop()
                                  }`
                                : viewedPendingItem.videoLink
                            }
                            title="Course Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </div>
                    )}
                    {/* Tags as chips */}
                    {viewedPendingItem.tags && (() => {
                      let tagsArr: string[] = [];
                      try {
                        tagsArr = JSON.parse(
                          typeof viewedPendingItem.tags === 'string'
                            ? viewedPendingItem.tags.replace(/^"+|"+$/g, '')
                            : viewedPendingItem.tags
                        );
                      } catch {
                        tagsArr = [];
                      }
                      return tagsArr.length > 0 ? (
                        <div>
                          <div className="font-semibold mb-2 flex items-center gap-2 text-purple-700">
                            <FileText className="w-5 h-5" /> Tags
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {tagsArr.map((tag, idx) => (
                              <span
                                key={idx}
                                className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium shadow"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null;
                    })()}
                  </div>
                  {/* Right: Details */}
                  <div className="md:w-2/3 flex flex-col gap-4">
                    <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-purple-800">
                      <BookOpen className="w-6 h-6 text-purple-500" />
                      {viewedPendingItem.title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-400" /> Description:
                        </span>
                        <div className="text-gray-800">{viewedPendingItem.description}</div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-gray-400" /> Category:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.category || <span className="text-gray-400">N/A</span>}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" /> Level:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.level || <span className="text-gray-400">N/A</span>}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-400" /> Price:
                        </span>
                        <span className="text-green-700 font-semibold">₹{viewedPendingItem.price}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" /> Duration:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.duration} hrs</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-gray-400" /> Status:
                        </span>
                        <span className="inline-block ml-2 px-2 py-1 rounded bg-yellow-100 text-yellow-800 font-semibold">
                          {viewedPendingItem.status}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" /> Enrollment Count:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.enrollmentCount}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" /> Created At:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.createdAt && new Date(viewedPendingItem.createdAt).toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" /> Updated At:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.updatedAt && new Date(viewedPendingItem.updatedAt).toLocaleString()}</span>
                      </div>
                      {viewedPendingItem.rejectionReason && (
                        <div className="md:col-span-2">
                          <span className="font-semibold text-red-700 flex items-center gap-2">
                            <Trash2 className="w-4 h-4 text-red-400" /> Rejection Reason:
                          </span>
                          <span className="text-red-700">{viewedPendingItem.rejectionReason}</span>
                        </div>
                      )}
                      {viewedPendingItem.approvedBy && (
                        <div>
                          <span className="font-semibold text-gray-700 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-400" /> Approved By:
                          </span>
                          <span className="text-gray-800">{viewedPendingItem.approvedBy}</span>
                        </div>
                      )}
                      {viewedPendingItem.publishedAt && (
                        <div>
                          <span className="font-semibold text-gray-700 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-400" /> Published At:
                          </span>
                          <span className="text-gray-800">{new Date(viewedPendingItem.publishedAt).toLocaleString()}</span>
                        </div>
                      )}
                      <div className="md:col-span-2">
                        <span className="font-semibold text-gray-700 flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" /> Creator:
                        </span>
                        <span className="text-gray-800">{viewedPendingItem.creator?.name} ({viewedPendingItem.creator?.email})</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Exam */}
              {viewedPendingType === 'exam' && (
                <>
                  <h2 className="text-lg font-bold">{viewedPendingItem.title}</h2>
                  <p><b>Status:</b> <span className="inline-block px-2 py-1 rounded bg-gray-100">{viewedPendingItem.status}</span></p>
                  <p><b>Course:</b> {viewedPendingItem.course?.title || "N/A"}</p>
                  <p><b>Created by:</b> {viewedPendingItem.creator?.name} ({viewedPendingItem.creator?.email})</p>
                  <p><b>Created At:</b> {viewedPendingItem.createdAt && new Date(viewedPendingItem.createdAt).toLocaleString()}</p>
                  <p><b>Updated At:</b> {viewedPendingItem.updatedAt && new Date(viewedPendingItem.updatedAt).toLocaleString()}</p>
                  <div>
                    <h4 className="font-semibold mt-2 mb-2 text-base">Questions:</h4>
                    <div className="space-y-4">
                      {viewedPendingItem.ExamQuestions?.map((q: any, idx: number) => (
                        <div key={q.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-base">Q{idx + 1}: {q.questionText}</span>
                            <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">{q.questionType?.toUpperCase()}</span>
                          </div>
                          {Array.isArray(q.options) && (
                            <ul className="list-disc ml-6 mb-2">
                              {q.options.map((opt: string, i: number) => (
                                <li
                                  key={i}
                                  className={
                                    opt === q.correctAnswer
                                      ? "font-semibold text-green-700"
                                      : ""
                                  }
                                >
                                  {opt}
                                  {opt === q.correctAnswer && (
                                    <span className="ml-2 text-green-600 text-xs">(Correct)</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="text-xs text-gray-500">
                            Marks: {q.marks} | Order: {q.order}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
              {/* Live Class */}
              {viewedPendingType === 'live' && (
                <>
                  <h2 className="text-lg font-bold">{viewedPendingItem.title}</h2>
                  <p><b>Description:</b> {viewedPendingItem.description}</p>
                  <p><b>Scheduled:</b> {viewedPendingItem.scheduledDate && new Date(viewedPendingItem.scheduledDate).toLocaleString()}</p>
                  <p><b>Duration:</b> {viewedPendingItem.duration} min</p>
                  <p><b>Meeting Link:</b> <a href={viewedPendingItem.meetingLink} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">{viewedPendingItem.meetingLink}</a></p>
                  <p><b>Status:</b> <span className="inline-block px-2 py-1 rounded bg-gray-100">{viewedPendingItem.status}</span></p>
                  <p><b>Created At:</b> {viewedPendingItem.createdAt && new Date(viewedPendingItem.createdAt).toLocaleString()}</p>
                  <p><b>Updated At:</b> {viewedPendingItem.updatedAt && new Date(viewedPendingItem.updatedAt).toLocaleString()}</p>
                  <p><b>Creator:</b> {viewedPendingItem.creator?.name} ({viewedPendingItem.creator?.email})</p>
                  <p><b>Course:</b> {viewedPendingItem.Course?.title || viewedPendingItem.course?.title || 'N/A'}</p>
                </>
              )}
              {/* Material */}
              {viewedPendingType === 'material' && (
                <>
                  <h2 className="text-lg font-bold">{viewedPendingItem.title}</h2>
                  <p><b>Description:</b> {viewedPendingItem.description}</p>
                  <p><b>Type:</b> {viewedPendingItem.type}</p>
                  <p><b>Order:</b> {viewedPendingItem.order}</p>
                  <p><b>Status:</b> {viewedPendingItem.status}</p>
                  <p><b>Read Only:</b> {viewedPendingItem.isReadOnly ? "Yes" : "No"}</p>
                  <p><b>Duration:</b> {viewedPendingItem.duration || "N/A"}</p>
                  <p><b>Course:</b> {viewedPendingItem.Course?.title || 'N/A'}</p>
                  <p><b>Created At:</b> {viewedPendingItem.createdAt && new Date(viewedPendingItem.createdAt).toLocaleString()}</p>
                  <p><b>Updated At:</b> {viewedPendingItem.updatedAt && new Date(viewedPendingItem.updatedAt).toLocaleString()}</p>
                  <p><b>Creator:</b> {viewedPendingItem.creator?.name} ({viewedPendingItem.creator?.email})</p>
                  <a
                    href={`https://lms.threatexpert.cloud//${viewedPendingItem.filePath}`}
                    className="text-blue-600 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View File
                  </a>
                </>
              )}
              {/* Module */}
              {viewedPendingType === 'module' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold">{viewedPendingItem.title}</h2>
                  <p><b>Status:</b> <span className="inline-block px-2 py-1 rounded bg-gray-100">{viewedPendingItem.status}</span></p>
                  <p><b>Course:</b> {viewedPendingItem.Course?.title || "N/A"}</p>
                  <p><b>Educator:</b> {viewedPendingItem.Course?.creator?.name} ({viewedPendingItem.Course?.creator?.email})</p>
                  <p><b>Order:</b> {viewedPendingItem.order}</p>
                  <p><b>Video Link:</b> <a href={viewedPendingItem.videoLink} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">{viewedPendingItem.videoLink}</a></p>
                  <p><b>Created At:</b> {viewedPendingItem.createdAt && new Date(viewedPendingItem.createdAt).toLocaleString()}</p>
                  <p><b>Updated At:</b> {viewedPendingItem.updatedAt && new Date(viewedPendingItem.updatedAt).toLocaleString()}</p>
                  <p><b>Creator:</b> {viewedPendingItem.creator?.name} ({viewedPendingItem.creator?.email})</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ContentManagementPage;
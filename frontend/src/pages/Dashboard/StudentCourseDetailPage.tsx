import { useEffect, useState, Fragment } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Clock, AlertCircle, Video, FileText, Users, ListChecks, PlayCircle, ChevronUp } from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import ReactPlayer from 'react-player';

interface Module {
  id: string | number;
  title: string;
  videoLink: string;
  order: number;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: number;
  thumbnail?: string;
  enrollmentCount: number;
  createdAt: string;
  videoLink?: string | null;
  level?: string | null;
  category?: string | null;
  tags?: string | null;
  status: string;
  creator: {
    name: string;
    email: string;
  };
}

interface Exam {
  id: string;
  title: string;
  status: string;
  totalMarks: number;
  duration: number;
}

interface Material {
  id: string;
  title: string;
  fileUrl: string;
  description: string;
}

// Update LiveClass interface for new fields
interface LiveClass {
  id: string;
  courseId: string;
  title: string;
  description: string;
  scheduledDate: string;
  duration: number;
  meetingLink: string | null;
  status: string;
  recordingUrl: string | null;
  ClassAttendances: {
    id: string;
    attendanceStatus: string;
  }[];
}

const StudentCourseDetailPage = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [liveClasses, setLiveClasses] = useState<{ upcoming: LiveClass[]; past: LiveClass[] }>({ upcoming: [], past: [] });
  const [progress, setProgress] = useState<{ completionPercentage: number; streak: number } | null>(null);

  const [loading, setLoading] = useState(true);
  const [modulesLoading, setModulesLoading] = useState(true);
  const [examsLoading, setExamsLoading] = useState(true);
  const [materialsLoading, setMaterialsLoading] = useState(true);
  const [liveClassesLoading, setLiveClassesLoading] = useState(true);
  const [expandedModule, setExpandedModule] = useState<string | number | null>(null);
  const [expandedExam, setExpandedExam] = useState<string | number | null>(null);
  const [expandedMaterial, setExpandedMaterial] = useState<string | number | null>(null);
  const [expandedLiveClass, setExpandedLiveClass] = useState<string | number | null>(null);

  const navigate = useNavigate();
  const getToken = () => localStorage.getItem('token');

  // Fetch all courses and find the current course
  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      try {
        const token = getToken();
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        const found = (data.data?.courses || []).find((c: Course) => c.id === courseId);
        setCourse(found || null);
      } catch {
        toast.error('Failed to fetch course details');
      } finally {
        setLoading(false);
      }
    };
    if (courseId) fetchCourse();
  }, [courseId]);

  // Fetch modules, exams, materials, live classes, and POST progress
  useEffect(() => {
    const token = getToken();

    const fetchModules = async () => {
      setModulesLoading(true);
      try {
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/modules`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setModules(Array.isArray(data.data?.modules) ? data.data.modules : []);
      } catch {
        toast.error('Failed to fetch modules');
        setModules([]);
      } finally {
        setModulesLoading(false);
      }
    };

    const fetchExams = async () => {
      setExamsLoading(true);
      try {
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/exams`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setExams(Array.isArray(data.data?.exams) ? data.data.exams : []);
      } catch {
        toast.error('Failed to fetch exams');
        setExams([]);
      } finally {
        setExamsLoading(false);
      }
    };

    const fetchMaterials = async () => {
      setMaterialsLoading(true);
      try {
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/materials`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setMaterials(Array.isArray(data.data?.materials) ? data.data.materials : []);
      } catch {
        toast.error('Failed to fetch materials');
        setMaterials([]);
      } finally {
        setMaterialsLoading(false);
      }
    };

    const fetchLiveClasses = async () => {
      setLiveClassesLoading(true);
      try {
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/live-classes`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setLiveClasses({
          upcoming: Array.isArray(data.data?.upcomingClasses) ? data.data.upcomingClasses : [],
          past: Array.isArray(data.data?.pastClasses) ? data.data.pastClasses : [],
        });
      } catch {
        toast.error('Failed to fetch live classes');
        setLiveClasses({ upcoming: [], past: [] });
      } finally {
        setLiveClassesLoading(false);
      }
    };

    // POST progress and set it
    const postProgress = async () => {
      try {
        const token = getToken();
        // Example: calculate completionPercentage based on modules completed, here just a demo value
        const completionPercentage = modules.length > 0 ? Math.round((1 / modules.length) * 100) : 10;
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/progress`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ completionPercentage }),
        });
        const data = await res.json();
        if (data.success && data.data) setProgress(data.data);
      } catch {
        setProgress(null);
      }
    };

    if (courseId) {
      fetchModules();
      fetchExams();
      fetchMaterials();
      fetchLiveClasses();
      postProgress();
    }
    // eslint-disable-next-line
  }, [courseId]);

  // Start an exam
  const handleStartExam = (examId: string) => {
    // Navigate to the exams page (you can pass examId as state or query if needed)
    navigate('/dashboard/exams');
  };

  // Submit an exam (example, you may need to pass answers)
  const handleSubmitExam = async (examId: string, answers: any) => {
    try {
      const token = getToken();
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/exams/${examId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ answers })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to submit exam');
      toast.success('Exam submitted!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit exam');
    }
  };

  // Register for a live class
  const handleRegisterLiveClass = async (classId: string) => {
    try {
      const token = getToken();
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/live-classes/${classId}/register`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to register for live class');
      toast.success('Registered for live class!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to register for live class');
    }
  };

  // Update course progress
  const handleUpdateProgress = async (completionPercentage: number) => {
    try {
      const token = getToken();
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/progress`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completionPercentage }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setProgress(data.data);
        toast.success('Progress updated!');
      } else {
        toast.error(data.message || 'Failed to update progress');
      }
    } catch {
      toast.error('Failed to update progress');
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading course details...</p>
            </div>
          ) : !course ? (
            <div className="text-center py-16">
              <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
              <p className="text-red-500 text-lg font-medium">Course not found.</p>
            </div>
          ) : (
            <>
              <div className="flex flex-col md:flex-row gap-8 mb-10">
                <div className="w-full md:w-72 h-48 md:h-64 relative group">
                  <img
                    src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                    alt={course.title}
                    className="w-full h-full object-cover rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">{course.title}</h1>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">{course.status}</Badge>
                    {course.level && <Badge variant="secondary" className="bg-purple-100 text-purple-700">{course.level}</Badge>}
                    {course.category && <Badge variant="secondary" className="bg-blue-100 text-blue-700">{course.category}</Badge>}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{course.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="text-lg font-semibold text-gray-900">₹{course.price}</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="text-lg font-semibold text-gray-900">{course.duration} weeks</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500">Enrolled</p>
                      <p className="text-lg font-semibold text-gray-900">{course.enrollmentCount}</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500">Created</p>
                      <p className="text-lg font-semibold text-gray-900">{new Date(course.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {course.creator && (
                    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Educator</p>
                      <p className="font-medium text-gray-900">{course.creator.name}</p>
                      <p className="text-sm text-gray-600">{course.creator.email}</p>
                    </div>
                  )}
                  {course.tags && (() => {
                    let tags: string[] = [];
                    try {
                      let cleaned = course.tags;
                      if (typeof cleaned === 'string' && cleaned.startsWith('"') && cleaned.endsWith('"')) {
                        cleaned = cleaned.slice(1, -1);
                      }
                      if (typeof cleaned === 'string') {
                        cleaned = cleaned.replace(/\\"/g, '"');
                      }
                      tags = JSON.parse(cleaned);
                    } catch {
                      return (
                        <div className="flex flex-wrap gap-2 mt-4">
                          <Badge variant="secondary" className="bg-gray-100 text-gray-700">{String(course.tags)}</Badge>
                        </div>
                      );
                    }
                    return (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {tags.map((tag: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="bg-indigo-100 text-indigo-700">{tag}</Badge>
                        ))}
                      </div>
                    );
                  })()}
                  {progress && (
                    <div className="flex gap-4 mt-6">
                      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg">
                        <p className="text-sm opacity-90">Progress</p>
                        <p className="text-2xl font-bold">{progress.completionPercentage}%</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl shadow-lg">
                        <p className="text-sm opacity-90">Streak</p>
                        <p className="text-2xl font-bold">{progress.streak} days</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Tabs defaultValue="modules" className="w-full">
                <TabsList className="mb-8 flex flex-wrap gap-2 bg-white/80 backdrop-blur-sm p-1 rounded-xl shadow-sm">
                  <TabsTrigger value="modules" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
                    <BookOpen className="w-4 h-4 mr-2" /> Modules
                  </TabsTrigger>
                  <TabsTrigger value="exams" className="data-[state=active]:bg-indigo-100 data-[state=active]:text-indigo-700">
                    <ListChecks className="w-4 h-4 mr-2" /> Exams
                  </TabsTrigger>
                  <TabsTrigger value="materials" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-700">
                    <FileText className="w-4 h-4 mr-2" /> Materials
                  </TabsTrigger>
                  <TabsTrigger value="live-classes" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
                    <Users className="w-4 h-4 mr-2" /> Live Classes
                  </TabsTrigger>
                </TabsList>

                {/* Modules Tab */}
                

<TabsContent value="modules">
  {modulesLoading ? (
    <div className="text-center py-12">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading modules...</p>
    </div>
  ) : modules.length === 0 ? (
    <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
      <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <p className="text-gray-500">No modules available yet.</p>
    </div>
  ) : (
    <div className="space-y-4">
      {modules
        .sort((a, b) => a.order - b.order)
        .map((mod) => {
          const isOpen = expandedModule === mod.id;
          return (
            <div
              key={mod.id}
              className={`border-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300 ${
                isOpen ? 'border-purple-400 shadow-lg scale-[1.01]' : 'border-gray-200 hover:border-purple-200'
              }`}
            >
              <button
                className={`w-full flex items-center justify-between px-6 py-5 focus:outline-none transition-colors ${
                  isOpen ? 'bg-purple-50' : 'hover:bg-gray-50'
                }`}
                onClick={() => setExpandedModule(isOpen ? null : mod.id)}
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Video className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{mod.title}</h3>
                    <p className="text-sm text-gray-500">Order: {mod.order}</p>
                  </div>
                </div>
                <span className="ml-4 text-purple-700 text-xl flex items-center">
                  <ChevronUp className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`} />
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-2 bg-purple-50 rounded-b-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Order</p>
                      <p className="font-medium text-gray-900">{mod.order}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Created</p>
                      <p className="font-medium text-gray-900">
                        {mod.createdAt ? new Date(mod.createdAt).toLocaleString() : ''}
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Updated</p>
                      <p className="font-medium text-gray-900">
                        {mod.updatedAt ? new Date(mod.updatedAt).toLocaleString() : ''}
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">ID</p>
                      <p className="font-medium text-gray-900">{mod.id}</p>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
                    <p className="text-sm text-gray-500 mb-1">Description</p>
                    <p className="text-gray-900">{mod.description}</p>
                  </div>
                  <div className="aspect-video w-full max-w-2xl mx-auto mb-4 rounded-xl overflow-hidden shadow-lg">
                    {mod.videoLink ? (
                      <ReactPlayer
                        url={mod.videoLink}
                        controls={true}
                        width="100%"
                        height="100%"
                        config={{
                          file: {
                            attributes: {
                              controlsList: 'nodownload',
                              disablePictureInPicture: true,
                            },
                          },
                          youtube: {
                            playerVars: {
                              rel: 0, // No related videos
                              modestbranding: 1, // Minimal YouTube logo
                              controls: 1, // Show controls
                              showinfo: 0, // Hide title and uploader info (may be deprecated)
                              iv_load_policy: 3, // Disable video annotations
                              disablekb: 1, // Disable keyboard controls
                            },
                          },
                        }}
                        onContextMenu={(e) => e.preventDefault()}
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center bg-gray-100">
                        <div className="text-center">
                          <Video className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500">Video cannot be played.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
    </div>
  )}
</TabsContent>;



                {/* Exams Tab */}
                <TabsContent value="exams">
                  {examsLoading ? (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                      <p className="text-gray-600">Loading exams...</p>
                    </div>
                  ) : exams.length === 0 ? (
                    <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
                      <ListChecks className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No exams available yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {exams.map((exam) => {
                        const isOpen = expandedExam === exam.id;
                        return (
                          <div
                            key={exam.id}
                            className={`border-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300 ${
                              isOpen ? 'border-indigo-400 shadow-lg scale-[1.01]' : 'border-gray-200 hover:border-indigo-200'
                            }`}
                          >
                            <button
                              className={`w-full flex items-center justify-between px-6 py-5 focus:outline-none transition-colors ${
                                isOpen ? 'bg-indigo-50' : 'hover:bg-gray-50'
                              }`}
                              onClick={() => setExpandedExam(isOpen ? null : exam.id)}
                              aria-expanded={isOpen}
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                  <ListChecks className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                  <h3 className="font-bold text-lg text-gray-900">{exam.title}</h3>
                                  <p className="text-sm text-gray-500">Duration: {exam.duration} min</p>
                                </div>
                              </div>
                              <span className="ml-4 text-indigo-700 text-xl flex items-center">
                                <ChevronUp className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`} />
                              </span>
                            </button>
                            {isOpen && (
                              <div className="px-6 pb-6 pt-2 bg-indigo-50 rounded-b-2xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                  <div className="bg-white p-4 rounded-xl shadow-sm">
                                    <p className="text-sm text-gray-500 mb-1">Total Marks</p>
                                    <p className="font-medium text-gray-900">{exam.totalMarks}</p>
                                  </div>
                                  <div className="bg-white p-4 rounded-xl shadow-sm">
                                    <p className="text-sm text-gray-500 mb-1">Duration</p>
                                    <p className="font-medium text-gray-900">{exam.duration} minutes</p>
                                  </div>
                                  <div className="bg-white p-4 rounded-xl shadow-sm">
                                    <p className="text-sm text-gray-500 mb-1">Status</p>
                                    <p className="font-medium text-gray-900">{exam.status}</p>
                                  </div>
                                  <div className="bg-white p-4 rounded-xl shadow-sm">
                                    <p className="text-sm text-gray-500 mb-1">ID</p>
                                    <p className="font-medium text-gray-900">{exam.id}</p>
                                  </div>
                                </div>
                                <Button
                                  size="lg"
                                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                  onClick={() => handleStartExam(exam.id)}
                                >
                                  <PlayCircle className="w-5 h-5 mr-2" /> Start Exam
                                </Button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>

                {/* Materials Tab */}
                <TabsContent value="materials">
                  {materialsLoading ? (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600 mx-auto mb-4"></div>
                      <p className="text-gray-600">Loading materials...</p>
                    </div>
                  ) : materials.length === 0 ? (
                    <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No materials available yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {materials.map((mat) => {
                        const isOpen = expandedMaterial === mat.id;
                        return (
                          <div
                            key={mat.id}
                            className={`border-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300 ${
                              isOpen ? 'border-green-400 shadow-lg scale-[1.01]' : 'border-gray-200 hover:border-green-200'
                            }`}
                          >
                            <button
                              className={`w-full flex items-center justify-between px-6 py-5 focus:outline-none transition-colors ${
                                isOpen ? 'bg-green-50' : 'hover:bg-gray-50'
                              }`}
                              onClick={() => setExpandedMaterial(isOpen ? null : mat.id)}
                              aria-expanded={isOpen}
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                  <FileText className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                  <h3 className="font-bold text-lg text-gray-900">{mat.title}</h3>
                                  <p className="text-sm text-gray-500">Click to view details</p>
                                </div>
                              </div>
                              <span className="ml-4 text-green-700 text-xl flex items-center">
                                <ChevronUp className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`} />
                              </span>
                            </button>
                            {isOpen && (
                              <div className="px-6 pb-6 pt-2 bg-green-50 rounded-b-2xl">
                                <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
                                  <p className="text-sm text-gray-500 mb-1">Description</p>
                                  <p className="text-gray-900">{mat.description}</p>
                                </div>
                                <Button
                                  asChild
                                  size="lg"
                                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                >
                                  <a
                                    href={`https://lms.threatexpert.cloud/${mat.filePath}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center"
                                  >
                                    <FileText className="w-5 h-5 mr-2" /> Download Material
                                  </a>
                                </Button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>

                {/* Live Classes Tab */}
                <TabsContent value="live-classes">
                  {liveClassesLoading ? (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>
                      <p className="text-gray-600">Loading live classes...</p>
                    </div>
                  ) : liveClasses.upcoming.length === 0 && liveClasses.past.length === 0 ? (
                    <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
                      <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No live classes available yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {/* Upcoming Classes */}
                      {liveClasses.upcoming.length > 0 && (
                        <div>
                          <h3 className="text-xl font-semibold mb-4 text-blue-700 flex items-center gap-2">
                            <Users className="w-5 h-5" /> Upcoming Classes
                          </h3>
                          <div className="space-y-4">
                            {liveClasses.upcoming.map((cls) => {
                              const isOpen = expandedLiveClass === cls.id;
                              // Check if user is registered
                              const isRegistered = cls.ClassAttendances && cls.ClassAttendances.length > 0 && cls.ClassAttendances[0].attendanceStatus === 'registered';
                              return (
                                <div
                                  key={cls.id}
                                  className={`border-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300 ${
                                    isOpen ? 'border-blue-400 shadow-lg scale-[1.01]' : 'border-gray-200 hover:border-blue-200'
                                  }`}
                                >
                                  <button
                                    className={`w-full flex items-center justify-between px-6 py-5 focus:outline-none transition-colors ${
                                      isOpen ? 'bg-blue-50' : 'hover:bg-gray-50'
                                    }`}
                                    onClick={() => setExpandedLiveClass(isOpen ? null : cls.id)}
                                    aria-expanded={isOpen}
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                        <Users className="w-5 h-5 text-blue-600" />
                                      </div>
                                      <div>
                                        <h3 className="font-bold text-lg text-gray-900">{cls.title}</h3>
                                        <p className="text-sm text-gray-500">
                                          {new Date(cls.scheduledDate).toLocaleString()}
                                        </p>
                                      </div>
                                    </div>
                                    <span className="ml-4 text-blue-700 text-xl flex items-center">
                                      <ChevronUp className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`} />
                                    </span>
                                  </button>
                                  {isOpen && (
                                    <div className="px-6 pb-6 pt-2 bg-blue-50 rounded-b-2xl">
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                        <div className="bg-white p-4 rounded-xl shadow-sm">
                                          <p className="text-sm text-gray-500 mb-1">Duration</p>
                                          <p className="font-medium text-gray-900">{cls.duration} minutes</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl shadow-sm">
                                          <p className="text-sm text-gray-500 mb-1">Scheduled</p>
                                          <p className="font-medium text-gray-900">{new Date(cls.scheduledDate).toLocaleString()}</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl shadow-sm col-span-2">
                                          <p className="text-sm text-gray-500 mb-1">Description</p>
                                          <p className="text-gray-900">{cls.description}</p>
                                        </div>
                                      </div>
                                      <div className="flex gap-3 items-center flex-wrap">
                                        {!isRegistered ? (
                                          <Button
                                            size="lg"
                                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                            onClick={() => handleRegisterLiveClass(cls.id)}
                                          >
                                            Register Now
                                          </Button>
                                        ) : cls.meetingLink ? (
                                          <Button
                                            size="lg"
                                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                            onClick={() => window.open(cls.meetingLink, '_blank')}
                                          >
                                            Join Live Class
                                          </Button>
                                        ) : null}
                                      </div>
                                      {cls.ClassAttendances && cls.ClassAttendances.length > 0 && (
                                        <div className="mt-4 bg-white/80 p-3 rounded-xl text-sm text-gray-600">
                                          <b>Your Status:</b> {cls.ClassAttendances[0].attendanceStatus}
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Past Classes */}
                      {liveClasses.past.length > 0 && (
                        <div>
                          <h3 className="text-xl font-semibold mb-4 text-gray-700 flex items-center gap-2">
                            <Users className="w-5 h-5" /> Past Classes
                          </h3>
                          <div className="space-y-4">
                            {liveClasses.past.map((cls) => {
                              const isOpen = expandedLiveClass === cls.id;
                              return (
                                <div
                                  key={cls.id}
                                  className={`border-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300 ${
                                    isOpen ? 'border-gray-400 shadow-lg scale-[1.01]' : 'border-gray-200 hover:border-gray-300'
                                  }`}
                                >
                                  <button
                                    className={`w-full flex items-center justify-between px-6 py-5 focus:outline-none transition-colors ${
                                      isOpen ? 'bg-gray-50' : 'hover:bg-gray-50'
                                    }`}
                                    onClick={() => setExpandedLiveClass(isOpen ? null : cls.id)}
                                    aria-expanded={isOpen}
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                        <Users className="w-5 h-5 text-gray-600" />
                                      </div>
                                      <div>
                                        <h3 className="font-bold text-lg text-gray-900">{cls.title}</h3>
                                        <p className="text-sm text-gray-500">
                                          {new Date(cls.scheduledDate).toLocaleString()}
                                        </p>
                                      </div>
                                    </div>
                                    <span className="ml-4 text-gray-700 text-xl flex items-center">
                                      <ChevronUp className={`w-5 h-5 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`} />
                                    </span>
                                  </button>
                                  {isOpen && (
                                    <div className="px-6 pb-6 pt-2 bg-gray-50 rounded-b-2xl">
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                        <div className="bg-white p-4 rounded-xl shadow-sm">
                                          <p className="text-sm text-gray-500 mb-1">Duration</p>
                                          <p className="font-medium text-gray-900">{cls.duration} minutes</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl shadow-sm">
                                          <p className="text-sm text-gray-500 mb-1">Scheduled</p>
                                          <p className="font-medium text-gray-900">{new Date(cls.scheduledDate).toLocaleString()}</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl shadow-sm col-span-2">
                                          <p className="text-sm text-gray-500 mb-1">Description</p>
                                          <p className="text-gray-900">{cls.description}</p>
                                        </div>
                                      </div>
                                      {cls.recordingUrl && (
                                        <Button
                                          asChild
                                          size="lg"
                                          className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                        >
                                          <a
                                            href={cls.recordingUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            Watch Recording
                                          </a>
                                        </Button>
                                      )}
                                      {cls.ClassAttendances && cls.ClassAttendances.length > 0 && (
                                        <div className="mt-4 bg-white/80 p-3 rounded-xl text-sm text-gray-600">
                                          <b>Your Status:</b> {cls.ClassAttendances[0].attendanceStatus}
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentCourseDetailPage;
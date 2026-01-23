import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Search, BookOpen, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/sonner';
import { useNavigate } from 'react-router-dom';

interface Course {
  id: string;
  title?: string;
  instructor?: string;
  image?: string;
  hasNewContent?: boolean;
  progress?: number;
  completedModules?: number;
  modules?: number;
  nextLesson?: string;
  nextLessonDate?: string;
  hasAssignments?: boolean;
  level?: string;
  category?: string;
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
  completionPercentage?: number;
  enrollmentDate?: string;
}

const StudentCoursesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('enrolled');
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);

  const getToken = () => localStorage.getItem('token');

  useEffect(() => {
    const fetchCourses = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const token = getToken();
        const enrolledResponse = await fetch('https://lms.threatexpert.cloud//api/student/enrolled-courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const availableResponse = await fetch('https://lms.threatexpert.cloud//api/educator/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!enrolledResponse.ok || !availableResponse.ok) {
          throw new Error('Failed to fetch courses');
        }

        const enrolledData = await enrolledResponse.json();
        const enrolledCoursesRaw = Array.isArray(enrolledData.data?.enrolledCourses)
          ? enrolledData.data.enrolledCourses
          : [];

        setEnrolledCourses(
          enrolledCoursesRaw.map((enrollment: any) => ({
            ...enrollment.course,
            enrollmentDate: enrollment.enrollmentDate,
            completionPercentage: enrollment.completionPercentage,
            lastAccessedAt: enrollment.lastAccessedAt,
            certificateIssued: enrollment.certificateIssued,
            streak: enrollment.streak,
            // add any other enrollment fields you want to display
          }))
        );

        const availableData = await availableResponse.json();

        setAvailableCourses(Array.isArray(availableData) ? availableData : (availableData.data?.courses ?? []));
      } catch (error: any) {
        toast.error(error.message || 'Error fetching courses');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [user]);

  const filteredEnrolledCourses = enrolledCourses.filter(course =>
    (course.title?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
    (course.instructor?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
  );

  const filteredAvailableCourses = availableCourses.filter(course => {
    const search = searchQuery.toLowerCase();
    return (
      (course.title?.toLowerCase().includes(search) ?? false) ||
      (course.instructor?.toLowerCase().includes(search) ?? false) ||
      (course.level?.toLowerCase().includes(search) ?? false)
    );
  });

  const handleContinueCourse = async (courseId: string) => {
    try {
      const token = getToken();
      // Example payload, replace with actual materialId and completionPercentage as needed
      const payload = {
        materialId: 456,
        completionPercentage: 10,
      };
      await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/continue`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      // Optionally handle error
    }
    navigate(`/student/courses/${courseId}`); // <-- absolute path
  };

  const handleEnrollCourse = async (courseId: string) => {
    const course = availableCourses.find(c => c.id === courseId);
    if (!course) {
      toast.error("Course not found.");
      return;
    }
    if (course.status !== 'published') {
      toast.error("You can only enroll in published courses.");
      return;
    }
    setLoading(true);
    try {
      const token = getToken();
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/enroll`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Successfully enrolled in course!");
        // Optionally refresh enrolled/available courses here
      } else {
        toast.error(data.message || "Failed to enroll in course.");
      }
    } catch (err) {
      toast.error("Failed to enroll in course.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid date';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const hasEnrolledCourses = enrolledCourses.length > 0;

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
            <div>
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                My Courses
              </h1>
              <p className="text-gray-600 mt-2">
                {hasEnrolledCourses
                  ? "Continue your learning journey"
                  : "Discover and enroll in our cybersecurity courses"}
              </p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 bg-white/80 backdrop-blur-sm border-gray-200 focus:border-purple-500 focus:ring-purple-500 rounded-xl shadow-sm"
              />
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 p-1 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm">
              <TabsTrigger 
                value="enrolled"
                className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 rounded-lg transition-all duration-200"
              >
                Enrolled Courses
              </TabsTrigger>
              <TabsTrigger 
                value="available"
                className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 rounded-lg transition-all duration-200"
              >
                Available Courses
              </TabsTrigger>
            </TabsList>

            <TabsContent value="enrolled" className="mt-8">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                </div>
              ) : hasEnrolledCourses ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredEnrolledCourses.map((course) => (
                    <div
                      key={course.id}
                      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                          alt={course.title}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                              {course.completionPercentage ?? 0}% Complete
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-semibold text-xl mb-2 text-gray-900 group-hover:text-purple-600 transition-colors duration-200">
                          {course.title ?? 'Untitled'}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Instructor: {course.instructor ?? 'N/A'}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">{course.status ?? 'N/A'}</Badge>
                          <Badge variant="secondary" className="bg-purple-100 text-purple-700">{course.level ?? 'N/A'}</Badge>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">{course.category ?? 'N/A'}</Badge>
                        </div>
                        <div className="space-y-2 mb-6">
                          <p className="text-sm text-gray-500">
                            Enrolled: {course.enrollmentDate ? formatDate(course.enrollmentDate) : 'N/A'}
                          </p>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${course.completionPercentage ?? 0}%` }}
                            ></div>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleContinueCourse(course.id)}
                          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                        >
                          Continue Learning
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <BookOpen className="h-10 w-10 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Enrolled Courses</h3>
                  <p className="text-gray-600 max-w-sm mx-auto mb-8">
                    Start your learning journey by exploring our available courses.
                  </p>
                  <Button
                    onClick={() => setActiveTab('available')}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium px-6 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    Browse Courses
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="available" className="mt-8">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredAvailableCourses.map((course) => (
                    <div
                      key={course.id}
                      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                          alt={course.title}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-semibold text-xl mb-2 text-gray-900 group-hover:text-purple-600 transition-colors duration-200">
                          {course.title ?? 'Untitled'}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Instructor: {course.instructor ?? course.creatorId ?? 'N/A'}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">{course.status ?? 'N/A'}</Badge>
                          <Badge variant="secondary" className="bg-purple-100 text-purple-700">{course.level ?? 'N/A'}</Badge>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">{course.category ?? 'N/A'}</Badge>
                        </div>
                        <Button
                          onClick={() => handleEnrollCourse(course.id)}
                          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={course.status !== 'published'}
                        >
                          {course.status === 'published' ? 'Enroll Now' : 'Coming Soon'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentCoursesPage;
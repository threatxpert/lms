import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Video, Link as LinkIcon, Clock } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description?: string;
  duration?: number;
  price?: string;
  thumbnail?: string;
  status?: string;
}

interface LiveClass {
  id: string;
  title: string;
  scheduledDate: string;
  duration: number;
  description: string;
  meetingLink: string;
  status: string;
}

const LiveClassesPage = () => {
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [liveClasses, setLiveClasses] = useState<{ upcoming: LiveClass[]; past: LiveClass[] }>({ upcoming: [], past: [] });
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [registeredClassIds, setRegisteredClassIds] = useState<string[]>([]);
  const [registeringId, setRegisteringId] = useState<string | null>(null);

  // Fetch enrolled courses on mount
  useEffect(() => {
    const fetchCourses = async () => {
      setLoadingCourses(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://lms.threatexpert.cloud//api/student/enrolled-courses', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setEnrolledCourses(data.data?.enrolledCourses || []);
        const courseList = (data.data?.enrolledCourses || []).map((enroll: any) => ({
          id: enroll.course.id,
          title: enroll.course.title,
          description: enroll.course.description,
          duration: enroll.course.duration,
          price: enroll.course.price,
          thumbnail: enroll.course.thumbnail,
          status: enroll.course.status,
        }));
        setCourses(courseList);
        if (courseList.length) {
          setSelectedCourseId(courseList[0].id);
        }
      } catch {
        setCourses([]);
        setEnrolledCourses([]);
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, []);

  // Fetch live classes for selected course
  useEffect(() => {
    if (!selectedCourseId) {
      setLiveClasses({ upcoming: [], past: [] });
      return;
    }
    const fetchLiveClasses = async () => {
      setLoadingClasses(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${selectedCourseId}/live-classes`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setLiveClasses({
          upcoming: data.data?.upcomingClasses || [],
          past: data.data?.pastClasses || [],
        });
      } catch {
        setLiveClasses({ upcoming: [], past: [] });
      } finally {
        setLoadingClasses(false);
      }
    };
    fetchLiveClasses();
  }, [selectedCourseId]);

  const upcomingClasses = liveClasses.upcoming || [];
  const pastClasses = liveClasses.past || [];

  // Find selected course details
  const selectedCourse = enrolledCourses.find(
    (enroll) => enroll.course.id === selectedCourseId
  )?.course;

  // Register for a class
  const handleRegister = async (classId: string) => {
    setRegisteringId(classId);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `https://lms.threatexpert.cloud//api/student/live-classes/${classId}/register`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (res.ok) {
        setRegisteredClassIds((prev) => [...prev, classId]);
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch {
      alert('Registration failed');
    } finally {
      setRegisteringId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
            <div>
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Live Classes
              </h1>
              <p className="text-gray-600 mt-2">
                View and join your scheduled live classes
              </p>
            </div>
          </div>

          {/* Course Selector */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm">
            <Label className="text-base font-semibold mb-3 block text-gray-700">Select Course</Label>
            <Select
              value={selectedCourseId}
              onValueChange={setSelectedCourseId}
              disabled={loadingCourses || courses.length === 0}
            >
              <SelectTrigger className="w-full md:w-96 h-12 text-lg border-gray-200 focus:border-purple-500 focus:ring-purple-500 rounded-xl shadow-sm">
                <SelectValue>
                  {loadingCourses
                    ? "Loading..."
                    : courses.find(c => c.id === selectedCourseId)?.title || "Select a course"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {courses.map(course => (
                  <SelectItem key={course.id} value={course.id} className="text-base">
                    {course.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Selected Course Details */}
          {selectedCourse && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={`https://lms.threatexpert.cloud//uploads/${selectedCourse.thumbnail}`}
                    alt={selectedCourse.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">{selectedCourse.title}</h2>
                  <p className="text-gray-600 text-base mb-4">{selectedCourse.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="bg-purple-50 px-4 py-2 rounded-lg">
                      <span className="text-gray-600">Duration: </span>
                      <span className="font-semibold text-purple-700">{selectedCourse.duration} min</span>
                    </div>
                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <span className="text-gray-600">Price: </span>
                      <span className="font-semibold text-blue-700">₹{selectedCourse.price}</span>
                    </div>
                    <div className="bg-green-50 px-4 py-2 rounded-lg">
                      <span className="text-gray-600">Status: </span>
                      <span className="font-semibold text-green-700">{selectedCourse.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tabs Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm p-6">
            <Tabs value={activeTab} onValueChange={tab => setActiveTab(tab as 'upcoming' | 'past')}>
              <TabsList className="grid w-full grid-cols-2 p-1 bg-gray-100 rounded-xl">
                <TabsTrigger 
                  value="upcoming"
                  className="data-[state=active]:bg-white data-[state=active]:text-purple-700 data-[state=active]:shadow-sm rounded-lg text-lg font-medium transition-all duration-200"
                >
                  Upcoming Classes
                </TabsTrigger>
                <TabsTrigger 
                  value="past"
                  className="data-[state=active]:bg-white data-[state=active]:text-purple-700 data-[state=active]:shadow-sm rounded-lg text-lg font-medium transition-all duration-200"
                >
                  Past Classes
                </TabsTrigger>
              </TabsList>

              {/* Upcoming Classes */}
              <TabsContent value="upcoming" className="mt-6">
                {loadingClasses ? (
                  <div className="flex items-center justify-center py-16">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                  </div>
                ) : upcomingClasses.length === 0 ? (
                  <div className="text-center bg-white rounded-xl shadow-sm p-12 border border-gray-100">
                    <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Calendar className="h-10 w-10 text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2 text-gray-800">No Upcoming Classes</h3>
                    <p className="text-gray-600 text-base max-w-md mx-auto">
                      {selectedCourseId
                        ? "No upcoming live classes scheduled for this course."
                        : "Select a course to view its live classes."}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {upcomingClasses.map(cls => {
                      const isRegistered = Array.isArray(cls.ClassAttendances) &&
                        cls.ClassAttendances.some(
                          (att: any) => att.attendanceStatus === "registered"
                        );

                      return (
                        <div key={cls.id} className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                          <div className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                                <Video className="w-6 h-6 text-purple-600" />
                              </div>
                              <h3 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-200">
                                {cls.title}
                              </h3>
                            </div>
                            <div className="space-y-3 mb-6">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-5 h-5 text-purple-500" />
                                <span className="font-medium">Scheduled:</span>
                                <span>{cls.scheduledDate && new Date(cls.scheduledDate).toLocaleString()}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Clock className="w-5 h-5 text-purple-500" />
                                <span className="font-medium">Duration:</span>
                                <span>{cls.duration} min</span>
                              </div>
                            </div>
                            <div className="flex gap-3">
                              {isRegistered ? (
                                <a
                                  href={
                                    cls.meetingLink.startsWith('http://') || cls.meetingLink.startsWith('https://')
                                      ? cls.meetingLink
                                      : `https://${cls.meetingLink}`
                                  }
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold text-base transition-all duration-200 shadow-sm hover:shadow-md"
                                >
                                  <LinkIcon className="w-5 h-5" />
                                  Join Meeting
                                </a>
                              ) : (
                                <Button
                                  onClick={() => handleRegister(cls.id)}
                                  disabled={registeringId === cls.id}
                                  className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold text-base px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  {registeringId === cls.id ? 'Registering...' : 'Register to View Link'}
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </TabsContent>

              {/* Past Classes */}
              <TabsContent value="past" className="mt-6">
                {loadingClasses ? (
                  <div className="flex items-center justify-center py-16">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                  </div>
                ) : pastClasses.length === 0 ? (
                  <div className="text-center bg-white rounded-xl shadow-sm p-12 border border-gray-100">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Video className="h-10 w-10 text-gray-400" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2 text-gray-800">No Past Classes</h3>
                    <p className="text-gray-600 text-base max-w-md mx-auto">
                      {selectedCourseId
                        ? "No past live classes for this course."
                        : "Select a course to view its live classes."}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pastClasses.map(cls => (
                      <div key={cls.id} className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center">
                              <Video className="w-6 h-6 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-200">
                              {cls.title}
                            </h3>
                          </div>
                          <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-gray-600">
                              <Calendar className="w-5 h-5 text-gray-400" />
                              <span className="font-medium">Scheduled:</span>
                              <span>{cls.scheduledDate && new Date(cls.scheduledDate).toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Clock className="w-5 h-5 text-gray-400" />
                              <span className="font-medium">Duration:</span>
                              <span>{cls.duration} min</span>
                            </div>
                          </div>
                          {cls.meetingLink && (
                            <a
                              href={cls.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold text-base transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <LinkIcon className="w-5 h-5" />
                              View Recording
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LiveClassesPage;

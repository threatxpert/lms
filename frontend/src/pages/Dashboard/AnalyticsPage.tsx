
import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  TooltipProps
} from 'recharts';
import { UserRound, Users, Book, GraduationCap, TrendingUp, Award, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/sonner';

const pieColors = ['#5E17EB', '#8B5CF6', '#A78BFA', '#C4B5FD'];

const formatCurrency = (value: number) => {
  return `₹${value.toLocaleString()}`;
};

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded shadow-md border border-gray-100">
        <p className="font-medium">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.name === 'revenue' ? formatCurrency(entry.value as number) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AnalyticsPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const role = user?.role?.toLowerCase() || 'educator';
        const endpoint = role === 'admin' 
          ? 'https://lms.threatexpert.cloud//api/admin/dashboard'
          : 'https://lms.threatexpert.cloud//api/educator/dashboard';

        const res = await fetch(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch dashboard data');
        }

        const data = await res.json();
        setDashboardData(data.data);
      } catch (error: any) {
        console.error('Failed to fetch analytics:', error);
        toast.error(error.message || 'Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center">
            <Loader2 className="h-12 w-12 text-accardme-purple animate-spin" />
            <p className="mt-4 text-lg text-gray-600">Loading analytics...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const isAdmin = user?.role?.toLowerCase() === 'admin';
  const isEducator = user?.role?.toLowerCase() === 'educator';

  // Prepare data for charts based on role
  const courseData = isAdmin 
    ? dashboardData?.courseCounts
    : dashboardData?.recentCourses?.map((course: any) => ({
        name: course.title?.substring(0, 20) || 'Course',
        enrollments: course.enrollmentCount || 0,
      })) || [];

  const enrollmentData = isAdmin
    ? [
        { name: 'Students', value: dashboardData?.userCounts?.students || 0 },
        { name: 'Educators', value: dashboardData?.userCounts?.educators || 0 },
      ]
    : [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Gain insights into your platform's performance and user engagement.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {isAdmin ? (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <UserRound className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.userCounts?.students || 0}</div>
                  <p className="text-xs text-muted-foreground">Registered students</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Educators</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.userCounts?.educators || 0}</div>
                  <p className="text-xs text-muted-foreground">Registered educators</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
                  <Book className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.courseCounts?.total || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    {dashboardData?.courseCounts?.published || 0} published
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {formatCurrency(dashboardData?.businessMetrics?.totalRevenue || 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">From all courses</p>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
                  <Book className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.coursesCount || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    {dashboardData?.publishedCoursesCount || 0} published
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.totalEnrollments || 0}</div>
                  <p className="text-xs text-muted-foreground">Across all courses</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {(dashboardData?.pendingApprovals?.courses || 0) + 
                     (dashboardData?.pendingApprovals?.materials || 0) + 
                     (dashboardData?.pendingApprovals?.exams || 0) + 
                     (dashboardData?.pendingApprovals?.liveClasses || 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">Awaiting review</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming Classes</CardTitle>
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.upcomingClasses?.length || 0}</div>
                  <p className="text-xs text-muted-foreground">Scheduled live classes</p>
                </CardContent>
              </Card>
            </>
          )}
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            {isAdmin && <TabsTrigger value="users">Users</TabsTrigger>}
          </TabsList>
          
          <TabsContent value="overview" className="mt-6 space-y-6">
            {isAdmin ? (
              <>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>User Distribution</CardTitle>
                      <CardDescription>Students vs Educators</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={enrollmentData}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {enrollmentData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Course Status</CardTitle>
                      <CardDescription>Published vs Pending Courses</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Published', value: dashboardData?.courseCounts?.published || 0 },
                              { name: 'Pending', value: dashboardData?.courseCounts?.pending || 0 },
                            ]}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            <Cell fill="#5E17EB" />
                            <Cell fill="#F59E0B" />
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Business Metrics</CardTitle>
                    <CardDescription>Key performance indicators</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Enrollments</p>
                        <p className="text-2xl font-bold">{dashboardData?.businessMetrics?.totalEnrollments || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Revenue</p>
                        <p className="text-2xl font-bold">
                          {formatCurrency(dashboardData?.businessMetrics?.totalRevenue || 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Courses</p>
                        <p className="text-2xl font-bold">{dashboardData?.courseCounts?.total || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Users</p>
                        <p className="text-2xl font-bold">
                          {(dashboardData?.userCounts?.students || 0) + (dashboardData?.userCounts?.educators || 0)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <>
                {courseData.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Course Enrollments</CardTitle>
                      <CardDescription>Enrollments per course</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={courseData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="enrollments" fill="#5E17EB" name="Enrollments" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}
                
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Approvals</CardTitle>
                    <CardDescription>Items awaiting admin review</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Courses</p>
                        <p className="text-2xl font-bold">{dashboardData?.pendingApprovals?.courses || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Materials</p>
                        <p className="text-2xl font-bold">{dashboardData?.pendingApprovals?.materials || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Exams</p>
                        <p className="text-2xl font-bold">{dashboardData?.pendingApprovals?.exams || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Live Classes</p>
                        <p className="text-2xl font-bold">{dashboardData?.pendingApprovals?.liveClasses || 0}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
          
          <TabsContent value="courses" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{isAdmin ? 'All Courses' : 'My Courses'}</CardTitle>
                <CardDescription>
                  {isAdmin 
                    ? 'Overview of all courses on the platform'
                    : 'Your course performance and statistics'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isAdmin ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold">{dashboardData?.courseCounts?.total || 0}</p>
                        <p className="text-sm text-muted-foreground">Total Courses</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{dashboardData?.courseCounts?.published || 0}</p>
                        <p className="text-sm text-muted-foreground">Published</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{dashboardData?.courseCounts?.pending || 0}</p>
                        <p className="text-sm text-muted-foreground">Pending</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {dashboardData?.recentCourses?.length > 0 ? (
                      dashboardData.recentCourses.map((course: any) => (
                        <div key={course.id} className="flex justify-between items-center p-4 border rounded-lg">
                          <div>
                            <h3 className="font-semibold">{course.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              Status: {course.status} • Enrollments: {course.enrollmentCount || 0}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground">No courses found</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          {isAdmin && (
            <TabsContent value="users" className="mt-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Statistics</CardTitle>
                  <CardDescription>Platform user overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Students</p>
                      <p className="text-2xl font-bold">{dashboardData?.userCounts?.students || 0}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Educators</p>
                      <p className="text-2xl font-bold">{dashboardData?.userCounts?.educators || 0}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Pending Educators</p>
                      <p className="text-2xl font-bold">{dashboardData?.userCounts?.pendingEducators || 0}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
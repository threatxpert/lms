import React, { useEffect, useState, FC } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  FileText,
  Loader2,
  User,
  Video,
  GraduationCap,
  LayoutDashboard,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const DashboardHome: FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://lms.threatexpert.cloud//api/dashboard', {
          credentials: 'include',
        });
        const data = await res.json();
        setDashboardData(data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center">
            <Loader2 className="h-12 w-12 text-accardme-purple animate-spin" />
            <p className="mt-4 text-lg text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!user) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh] text-center p-4">
          <p className="text-red-600 text-lg">
            No user data found. Please log in to see your dashboard.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  const role = user?.role?.toLowerCase();
  const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <section className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {fullName || 'User'}!
              </h1>
              <p className="text-gray-600 mt-1">
                {role === 'student' && 'Continue your learning journey with Threat Accardme.'}
                {role === 'educator' && 'Manage your courses and engage with your students.'}
                {role === 'admin' && 'Oversee platform operations and user management.'}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              {role === 'student' && (
                <Button
                  asChild
                  className="bg-accardme-purple hover:bg-accardme-purple-dark"
                  aria-label="Browse Courses"
                >
                  <Link to="/courses">Browse Courses</Link>
                </Button>
              )}
              {role === 'educator' && (
                <Button
                  asChild
                  className="bg-accardme-purple hover:bg-accardme-purple-dark"
                  aria-label="Create New Course"
                >
                  <Link to="/dashboard/upload-course">Create New Course</Link>
                </Button>
              )}
              {role === 'admin' && (
                <Button
                  asChild
                  className="bg-accardme-purple hover:bg-accardme-purple-dark"
                  aria-label="Manage Users"
                >
                  <Link to="/dashboard/users">Manage Users</Link>
                </Button>
              )}
            </div>
          </div>
        </section>

        {role === 'student' && <StudentDashboard data={dashboardData} />}
        {role === 'educator' && <EducatorDashboard />}
        {role === 'admin' && <AdminDashboard />}
      </div>
    </DashboardLayout>
  );
};

const StudentDashboard: FC<{ data: any }> = ({ data }) => (
  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[
      { label: 'Profile', to: '/dashboard/profile', icon: User },
      { label: 'Courses', to: '/courses', icon: BookOpen },
      { label: 'Cart', to: '/dashboard/cart', icon: LayoutDashboard },
      { label: 'Materials', to: '/dashboard/materials', icon: FileText },
      { label: 'Exams', to: '/dashboard/exams', icon: CheckCircle },
      { label: 'Progress', to: '/dashboard/progress', icon: GraduationCap },
      { label: 'Live Classes', to: '/dashboard/schedule', icon: Calendar },
      { label: 'Video Library', to: '/dashboard/videos', icon: Video },
      { label: 'AI Assistant', to: '/dashboard/assistant', icon: Award },
    ].map(({ label, to, icon: Icon }) => (
      <Card key={label} className="bg-white shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-6 flex items-center space-x-4">
          <Icon className="h-6 w-6 text-accardme-purple" />
          <div>
            <p className="text-md font-semibold text-gray-800">{label}</p>
            <Link
              to={to}
              className="text-sm text-accardme-purple hover:underline mt-1 inline-block"
            >
              Go to {label}
            </Link>
          </div>
        </CardContent>
      </Card>
    ))}
  </section>
);

const EducatorDashboard: FC = () => (
  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[
      { label: 'Profile Management', to: '/dashboard/profile', icon: User },
      { label: 'Upload Course', to: '/dashboard/upload-course', icon: BookOpen },
      { label: 'Live Scheduler', to: '/dashboard/schedule-class', icon: Calendar },
      { label: 'Upload Material', to: '/dashboard/Upload-Material', icon: FileText },
      { label: 'Create Exam', to: '/dashboard/exam-creator', icon: CheckCircle },
      { label: 'Upload eBooks', to: '/dashboard/ebooks', icon: FileText },
      { label: 'Course Insights', to: '/dashboard/insights', icon: LayoutDashboard },
    ].map(({ label, to, icon: Icon }) => (
      <Card key={label} className="bg-white shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-6 flex items-center space-x-4">
          <Icon className="h-6 w-6 text-accardme-purple" />
          <div>
            <p className="text-md font-semibold text-gray-800">{label}</p>
            <Link
              to={to}
              className="text-sm text-accardme-purple hover:underline mt-1 inline-block"
            >
              Go to {label}
            </Link>
          </div>
        </CardContent>
      </Card>
    ))}
  </section>
);

const AdminDashboard: FC = () => (
  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[
      { label: 'Admin Profile', to: '/dashboard/profile', icon: User },
      { label: 'User Management', to: '/dashboard/users', icon: LayoutDashboard },
      { label: 'Content Management', to: '/dashboard/content', icon: FileText },
      { label: 'Platform Analytics', to: '/dashboard/analytics', icon: Award },
    ].map(({ label, to, icon: Icon }) => (
      <Card key={label} className="bg-white shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-6 flex items-center space-x-4">
          <Icon className="h-6 w-6 text-accardme-purple" />
          <div>
            <p className="text-md font-semibold text-gray-800">{label}</p>
            <Link
              to={to}
              className="text-sm text-accardme-purple hover:underline mt-1 inline-block"
            >
              Go to {label}
            </Link>
          </div>
        </CardContent>
      </Card>
    ))}
  </section>
);

export default DashboardHome;

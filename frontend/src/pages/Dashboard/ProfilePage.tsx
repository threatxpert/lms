import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/sonner';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Loader2, PenLine, Save, Shield, User } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  bio: z.string().optional(),
  company: z.string().optional(),
  title: z.string().optional(),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

const ProfilePage = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState<{
    coursesEnrolled?: number;
    coursesCompleted?: number;
    certificates?: number;
    coursesCreated?: number;
    activeStudents?: number;
    avgRating?: number;
    totalUsers?: number;
    activeCourses?: number;
  }>({});
  const [loadingStats, setLoadingStats] = useState(true);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  };

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      bio: '',
      company: '',
      title: '',
    },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  const getToken = () => localStorage.getItem('token');

  const onProfileSubmit = async (data: ProfileFormValues) => {
    setIsLoading(true);
    try {
      const token = getToken()
      const response = await fetch('https://lms.threatexpert.cloud//api/auth/update', {
        method: 'PUT',
        
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
  
      const result = await response.json();
  
      if (!response.ok) throw new Error(result.message || 'Failed to update profile');
  
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error((error as Error).message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    setIsLoading(true);
    try {
      const response = await fetch('https://lms.threatexpert.cloud//api/auth/update-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        }),
      });
  
      const result = await response.json();
  
      if (!response.ok) throw new Error(result.message || 'Failed to update password');
  
      toast.success('Password updated successfully');
      passwordForm.reset();
    } catch (error) {
      console.error('Error updating password:', error);
      toast.error((error as Error).message || 'Failed to update password');
    } finally {
      setIsLoading(false);
    }
  };

  // Format date
  const formatDate = (dateString: string | Date | undefined) => {
    if (!dateString) return 'N/A';
    try {
      const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return 'N/A';
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <DashboardLayout>
      <div className="container max-w-5xl">
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Left Column - Profile Info */}
          <div className="w-full md:w-1/3">
            <Card className="bg-white shadow-md">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-accardme-purple text-white text-xl">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-xl">{user.name}</CardTitle>
                <CardDescription className="text-accardme-purple">
                  <Badge className="bg-accardme-purple hover:bg-accardme-purple-dark">
                    <div className="flex items-center space-x-1">
                      {user.role === 'admin' ? (
                        <Shield className="h-3 w-3" />
                      ) : user.role === 'educator' ? (
                        <PenLine className="h-3 w-3" />
                      ) : (
                        <User className="h-3 w-3" />
                      )}
                      <span className="capitalize">{user.role}</span>
                    </div>
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Email:</span> {user.email}</div>
                  <div><span className="font-medium">Member since:</span> {formatDate((user as any).createdAt)}</div>
                  <div><span className="font-medium">Status:</span> {(user as any).isApproved !== false ? 'Active' : 'Pending'}</div>
                </div>
              </CardContent>
            </Card>

            {/* Statistics Card */}
            <Card className="mt-4 bg-white shadow-md">
              <CardHeader><CardTitle className="text-lg">Account Statistics</CardTitle></CardHeader>
              <CardContent>
                {loadingStats ? (
                  <div className="text-center py-4">Loading statistics...</div>
                ) : (
                  <div className="space-y-3">
                    {user.role === 'student' && (
                      <>
                        <div className="flex justify-between"><span>Courses Enrolled:</span><span className="font-medium">{stats.coursesEnrolled || 0}</span></div>
                        <div className="flex justify-between"><span>Courses Completed:</span><span className="font-medium">{stats.coursesCompleted || 0}</span></div>
                        <div className="flex justify-between"><span>Certificates:</span><span className="font-medium">{stats.certificates || 0}</span></div>
                      </>
                    )}
                    {user.role === 'educator' && (
                      <>
                        <div className="flex justify-between"><span>Courses Created:</span><span className="font-medium">{stats.coursesCreated || 0}</span></div>
                        <div className="flex justify-between"><span>Active Students:</span><span className="font-medium">{stats.activeStudents || 0}</span></div>
                        <div className="flex justify-between"><span>Avg. Rating:</span><span className="font-medium">{stats.avgRating ? `${stats.avgRating}/5` : 'N/A'}</span></div>
                      </>
                    )}
                    {user.role === 'admin' && (
                      <>
                        <div className="flex justify-between"><span>Total Users:</span><span className="font-medium">{stats.totalUsers || 0}</span></div>
                        <div className="flex justify-between"><span>Active Courses:</span><span className="font-medium">{stats.activeCourses || 0}</span></div>
                        <div className="flex justify-between"><span>Platform Status:</span><span className="text-green-500 font-medium">Online</span></div>
                      </>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Forms */}
          <div className="w-full md:w-2/3">
            <Card className="bg-white shadow-md">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Update your account information and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="general" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                  </TabsList>

                  {/* General Tab */}
                  <TabsContent value="general" className="pt-4">
                    <Form {...profileForm}>
                      <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                        <FormField
                          control={profileForm.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={profileForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl><Input placeholder="john@example.com" {...field} /></FormControl>
                              <FormDescription>This email will be used for account login and notifications.</FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Separator className="my-4" />
                        <FormField
                          control={profileForm.control}
                          name="bio"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Bio</FormLabel>
                              <FormControl>
                                <textarea
                                  className="min-h-20 w-full rounded-md border px-3 py-2 text-sm"
                                  placeholder="Tell us about yourself"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={profileForm.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Company</FormLabel>
                                <FormControl><Input placeholder="Company name" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={profileForm.control}
                            name="title"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl><Input placeholder="Job title" {...field} /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <Button type="submit" disabled={isLoading}>
                          {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                          Save Changes
                        </Button>
                      </form>
                    </Form>
                  </TabsContent>

                  {/* Security Tab */}
                  <TabsContent value="security" className="pt-4">
                    <Form {...passwordForm}>
                      <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                        <FormField
                          control={passwordForm.control}
                          name="currentPassword"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Current Password</FormLabel>
                              <FormControl><Input type="password" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={passwordForm.control}
                          name="newPassword"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>New Password</FormLabel>
                              <FormControl><Input type="password" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={passwordForm.control}
                          name="confirmPassword"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Confirm Password</FormLabel>
                              <FormControl><Input type="password" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" disabled={isLoading}>
                          {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                          Change Password
                        </Button>
                      </form>
                    </Form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
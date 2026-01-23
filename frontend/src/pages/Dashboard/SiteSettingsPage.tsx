
import { useState } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/sonner';
import { Settings2, BellRing, Shield, Mail, Palette, Globe, FileCode, Database } from 'lucide-react';

const SiteSettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'BodhBox',
    siteDescription: 'A comprehensive learning platform for cybersecurity education',
    contactEmail: 'admin@threataccardme.com',
    supportPhone: '+1 (800) 123-4567',
    timezone: 'UTC-5',
  });
  
  const [emailSettings, setEmailSettings] = useState({
    smtpServer: 'smtp.example.com',
    smtpPort: '587',
    smtpUsername: 'notifications@threataccardme.com',
    senderName: 'BodhBox',
    senderEmail: 'notifications@threataccardme.com',
  });
  
  const [notificationSettings, setNotificationSettings] = useState({
    newUserRegistration: true,
    newCourseEnrollment: true,
    newCourseCreation: true,
    courseCompletion: true,
    newAssignment: true,
  });
  
  const [securitySettings, setSecuritySettings] = useState({
    enforceStrongPasswords: true,
    twoFactorAuth: false,
    sessionTimeout: '30',
    maxLoginAttempts: '5',
  });
  
  const handleGeneralSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setGeneralSettings({ ...generalSettings, [name]: value });
  };
  
  const handleEmailSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmailSettings({ ...emailSettings, [name]: value });
  };
  
  const handleNotificationToggle = (setting: keyof typeof notificationSettings) => {
    setNotificationSettings({
      ...notificationSettings,
      [setting]: !notificationSettings[setting]
    });
  };
  
  const handleSecuritySettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSecuritySettings({ ...securitySettings, [name]: value });
  };
  
  const handleSecurityToggle = (setting: keyof typeof securitySettings) => {
    if (typeof securitySettings[setting] === 'boolean') {
      setSecuritySettings({
        ...securitySettings,
        [setting]: !securitySettings[setting]
      });
    }
  };
  
  const handleSaveSettings = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Site Settings</h1>
            <p className="text-muted-foreground">
              Configure and customize your platform settings
            </p>
          </div>
          <Button onClick={handleSaveSettings}>Save Changes</Button>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <TabsTrigger value="general" className="flex items-center">
              <Settings2 className="mr-2 h-4 w-4" />
              <span>General</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center">
              <BellRing className="mr-2 h-4 w-4" />
              <span>Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="email" className="flex items-center">
              <Mail className="mr-2 h-4 w-4" />
              <span>Email</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center">
              <Shield className="mr-2 h-4 w-4" />
              <span>Security</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="general" className="mt-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Site Name</Label>
                  <Input
                    id="siteName"
                    name="siteName"
                    value={generalSettings.siteName}
                    onChange={handleGeneralSettingsChange}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Site Description</Label>
                  <Textarea
                    id="siteDescription"
                    name="siteDescription"
                    value={generalSettings.siteDescription}
                    onChange={handleGeneralSettingsChange}
                    rows={3}
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      name="contactEmail"
                      type="email"
                      value={generalSettings.contactEmail}
                      onChange={handleGeneralSettingsChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="supportPhone">Support Phone</Label>
                    <Input
                      id="supportPhone"
                      name="supportPhone"
                      value={generalSettings.supportPhone}
                      onChange={handleGeneralSettingsChange}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timezone">Default Timezone</Label>
                  <Select 
                    value={generalSettings.timezone}
                    onValueChange={(value) => setGeneralSettings({...generalSettings, timezone: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                      <SelectItem value="UTC-7">Mountain Time (UTC-7)</SelectItem>
                      <SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
                      <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                      <SelectItem value="UTC+0">Greenwich Mean Time (UTC+0)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h3 className="text-lg font-medium mb-4">Appearance</h3>
              <div className="flex items-start space-x-4">
                <div className="flex-1 grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-center h-20 bg-accardme-purple rounded-md text-white">
                      <Palette className="h-6 w-6" />
                    </div>
                    <span className="block text-center text-sm">Default</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center h-20 bg-blue-600 rounded-md text-white">
                      <Palette className="h-6 w-6" />
                    </div>
                    <span className="block text-center text-sm">Blue</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center h-20 bg-gray-800 rounded-md text-white">
                      <Palette className="h-6 w-6" />
                    </div>
                    <span className="block text-center text-sm">Dark</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="notifications" className="mt-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">Email Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">New User Registration</h4>
                    <p className="text-sm text-gray-500">Send notification when a new user registers</p>
                  </div>
                  <Switch 
                    checked={notificationSettings.newUserRegistration}
                    onCheckedChange={() => handleNotificationToggle('newUserRegistration')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">Course Enrollment</h4>
                    <p className="text-sm text-gray-500">Send notification when a student enrolls in a course</p>
                  </div>
                  <Switch 
                    checked={notificationSettings.newCourseEnrollment}
                    onCheckedChange={() => handleNotificationToggle('newCourseEnrollment')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">New Course Creation</h4>
                    <p className="text-sm text-gray-500">Send notification when an educator creates a new course</p>
                  </div>
                  <Switch 
                    checked={notificationSettings.newCourseCreation}
                    onCheckedChange={() => handleNotificationToggle('newCourseCreation')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">Course Completion</h4>
                    <p className="text-sm text-gray-500">Send notification when a student completes a course</p>
                  </div>
                  <Switch 
                    checked={notificationSettings.courseCompletion}
                    onCheckedChange={() => handleNotificationToggle('courseCompletion')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">New Assignment</h4>
                    <p className="text-sm text-gray-500">Send notification when a new assignment is posted</p>
                  </div>
                  <Switch 
                    checked={notificationSettings.newAssignment}
                    onCheckedChange={() => handleNotificationToggle('newAssignment')}
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h3 className="text-lg font-medium mb-4">Notification Templates</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Welcome Email
                </Button>
                <Button variant="outline" className="justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Course Enrollment
                </Button>
                <Button variant="outline" className="justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Password Reset
                </Button>
                <Button variant="outline" className="justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Course Completion
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="email" className="mt-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">SMTP Configuration</h3>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="smtpServer">SMTP Server</Label>
                    <Input
                      id="smtpServer"
                      name="smtpServer"
                      value={emailSettings.smtpServer}
                      onChange={handleEmailSettingsChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="smtpPort">SMTP Port</Label>
                    <Input
                      id="smtpPort"
                      name="smtpPort"
                      value={emailSettings.smtpPort}
                      onChange={handleEmailSettingsChange}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="smtpUsername">SMTP Username</Label>
                  <Input
                    id="smtpUsername"
                    name="smtpUsername"
                    value={emailSettings.smtpUsername}
                    onChange={handleEmailSettingsChange}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="smtpPassword">SMTP Password</Label>
                  <Input
                    id="smtpPassword"
                    name="smtpPassword"
                    type="password"
                    placeholder="●●●●●●●●"
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button variant="outline">Test Connection</Button>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h3 className="text-lg font-medium mb-4">Email Settings</h3>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="senderName">Sender Name</Label>
                    <Input
                      id="senderName"
                      name="senderName"
                      value={emailSettings.senderName}
                      onChange={handleEmailSettingsChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="senderEmail">Sender Email</Label>
                    <Input
                      id="senderEmail"
                      name="senderEmail"
                      type="email"
                      value={emailSettings.senderEmail}
                      onChange={handleEmailSettingsChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="security" className="mt-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">Password Policy</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">Enforce Strong Passwords</h4>
                    <p className="text-sm text-gray-500">Require minimum length and complexity</p>
                  </div>
                  <Switch 
                    checked={securitySettings.enforceStrongPasswords as boolean}
                    onCheckedChange={() => handleSecurityToggle('enforceStrongPasswords')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium">Two-Factor Authentication</h4>
                    <p className="text-sm text-gray-500">Require 2FA for admin and educator accounts</p>
                  </div>
                  <Switch 
                    checked={securitySettings.twoFactorAuth as boolean}
                    onCheckedChange={() => handleSecurityToggle('twoFactorAuth')}
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h3 className="text-lg font-medium mb-4">Session Settings</h3>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                    <Input
                      id="sessionTimeout"
                      name="sessionTimeout"
                      type="number"
                      value={securitySettings.sessionTimeout}
                      onChange={handleSecuritySettingsChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                    <Input
                      id="maxLoginAttempts"
                      name="maxLoginAttempts"
                      type="number"
                      value={securitySettings.maxLoginAttempts}
                      onChange={handleSecuritySettingsChange}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h3 className="text-lg font-medium mb-4">Advanced Security</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="justify-start">
                  <FileCode className="mr-2 h-4 w-4" />
                  View Audit Logs
                </Button>
                <Button variant="outline" className="justify-start">
                  <Database className="mr-2 h-4 w-4" />
                  Database Backup
                </Button>
                <Button variant="outline" className="justify-start">
                  <Globe className="mr-2 h-4 w-4" />
                  IP Restrictions
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default SiteSettingsPage;

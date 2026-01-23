import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from 'react-router-dom'
import RequireAuth from "./components/auth/RequireAuth"

// Pages
import Index from "./pages/Index"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import NotFound from "./pages/NotFound"
import LoginPage from "./pages/Auth/LoginPage"
import SignupPage from "./pages/Auth/SignupPage"
import CoursesPage from "./pages/CoursesPage"
import CourseDetailPage from "./pages/CourseDetailPage"
import EbooksPage from "./pages/EbooksPage"
import Terms from "./pages/Terms"
import Privacy from "./pages/Privacy"
import Refund from "./pages/Refund"

// Dashboard Pages
import DashboardHome from "./pages/Dashboard/DashboardHome"
import ProfilePage from "./pages/Dashboard/ProfilePage"
import CartPage from "./pages/Dashboard/CartPage"
import CourseUploadPage from "./pages/Dashboard/CourseUploadPage"
import UserManagementPage from "./pages/Dashboard/UserManagementPage"
import CourseModulePage from "./pages/Dashboard/CourseModulePage.tsx"
import SchedulePage from "./pages/Dashboard/SchedulePage"
import MaterialsPage from "./pages/Dashboard/MaterialsPage"
import VideosPage from "./pages/Dashboard/VideosPage"
import ExamsPage from "./pages/Dashboard/ExamsPage"
import CertificatesPage from "./pages/Dashboard/CertificatesPage"
import SettingsPage from "./pages/Dashboard/SettingsPage"
import StudentCoursesPage from "./pages/Dashboard/StudentCoursesPage"
import ContentManagementPage from "./pages/Dashboard/ContentManagementPage"
import AnalyticsPage from "./pages/Dashboard/AnalyticsPage"
import SiteSettingsPage from "./pages/Dashboard/SiteSettingsPage"
import LiveClassesPage from "./pages/Dashboard/LiveClassesPage"
import ExamCreatorPage from "./pages/Dashboard/ExamCreatorPage"
import EducatorMyCoursesPage from "./pages/Dashboard/EducatorMyCoursesPage"
import UploadEbookPage from './pages/educator/Uploadebook.tsx'
import { AIAssistantProvider } from './contexts/AIAssistantContext.tsx'
import { AuthProvider } from './contexts/AuthContext'
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage.tsx'
import UploadMaterial from './pages/Dashboard/UploadMaterial.tsx'
import StudentCourseDetailPage from './pages/Dashboard/StudentCourseDetailPage.tsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<App />}>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:courseId" element={<CourseDetailPage />} />
      <Route path="/ebooks" element={<EbooksPage />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/refund" element={<Refund />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected Routes */}
      <Route path="/dashboard" element={<RequireAuth><DashboardHome /></RequireAuth>} />
      <Route path="/dashboard/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
      <Route path="/dashboard/cart" element={<RequireAuth><CartPage /></RequireAuth>} />
      <Route path="/dashboard/schedule" element={<RequireAuth><LiveClassesPage /></RequireAuth>} />
      <Route path="/dashboard/materials" element={<RequireAuth><MaterialsPage /></RequireAuth>} />
      <Route path="/dashboard/videos" element={<RequireAuth><VideosPage /></RequireAuth>} />
      <Route path="/dashboard/exams" element={<RequireAuth><ExamsPage /></RequireAuth>} />
      <Route path="/dashboard/certificates" element={<RequireAuth><CertificatesPage /></RequireAuth>} />
      <Route path="/dashboard/settings" element={<RequireAuth><SettingsPage /></RequireAuth>} />
      <Route path="/dashboard/courses" element={<RequireAuth><StudentCoursesPage /></RequireAuth>} />
      <Route path="/student/courses/:courseId" element={<RequireAuth><StudentCourseDetailPage /></RequireAuth>} />
      {/* <Route path="/dashboard/assistant" element={<RequireAuth><AIAssistantProvider /></RequireAuth>} /> */}

      {/* Educator Routes */}
      <Route path="/dashboard/live-classes" element={<RequireAuth><LiveClassesPage /></RequireAuth>} />
      <Route path="/dashboard/schedule-class" element={<RequireAuth><SchedulePage /></RequireAuth>} />
      <Route path="/dashboard/insights" element={<RequireAuth><AnalyticsPage /></RequireAuth>} />
      <Route path="/dashboard/exam-creator" element={<RequireAuth><ExamCreatorPage /></RequireAuth>} />
      <Route path="/dashboard/uploads" element={<RequireAuth><CourseUploadPage /></RequireAuth>} />
      <Route path="/dashboard/upload-course" element={<RequireAuth><CourseUploadPage /></RequireAuth>} />
            <Route path="/dashboard/my-courses" element={<RequireAuth><EducatorMyCoursesPage /></RequireAuth>} />
            <Route path="/dashboard/ebooks" element={<RequireAuth><UploadEbookPage /></RequireAuth>} />
            <Route path="/dashboard/Upload-Material" element={<RequireAuth><UploadMaterial /></RequireAuth>} />
           <Route path="/dashboard/Course-Modules" element={<RequireAuth><CourseModulePage /></RequireAuth>} /> 


      {/* Admin Routes */}
      <Route path="/dashboard/users" element={<RequireAuth><UserManagementPage /></RequireAuth>} />
      <Route path="/dashboard/content" element={<RequireAuth><ContentManagementPage /></RequireAuth>} />
      <Route path="/dashboard/analytics" element={<RequireAuth><AnalyticsPage /></RequireAuth>} />
      <Route path="/dashboard/site-settings" element={<RequireAuth><SiteSettingsPage /></RequireAuth>} />

      {/* Catch-all route */}
      <Route path="*" element={<NotFound />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
)

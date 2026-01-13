import express from 'express';
import { 
  updateProfile,
  getDashboard,
  getCourses,
  addToCart,
  getCart,
  removeFromCart,
  getEnrolledCourses,
  getCourseMaterials,
  getCourseExams,
  getCourseLiveClasses,
  registerForLiveClass,
  startExam,
  submitExam,
  updateCourseProgress,
  enrollInCourse,
  getCourseModules
} from '../controllers/student.controller.js';
import { getCertificates } from '../controllers/certificate.controller.js';
import { authenticate, restrictTo } from '../middleware/auth.js';

const router = express.Router();

// Apply middleware to all routes
router.use(authenticate);
router.use(restrictTo('student','admin'));

// Profile routes
router.get('/dashboard', getDashboard);
router.put('/profile', updateProfile);

// Course browsing and cart
router.get('/courses', getCourses);
router.post('/cart', addToCart);
router.get('/cart', getCart);
router.delete('/cart/:courseId', removeFromCart);

// Enrolled courses
router.post('/courses/:courseId/enroll', enrollInCourse); 
router.get('/enrolled-courses', getEnrolledCourses);
router.get('/courses/:courseId/materials', getCourseMaterials);
router.get('/courses/:courseId/exams', getCourseExams);
router.get('/courses/:courseId/live-classes', getCourseLiveClasses);

// Course modules
router.get('/courses/:courseId/modules', getCourseModules);

// Live classes
router.post('/live-classes/:classId/register', registerForLiveClass);

// Exams
router.post('/exams/:examId/start', startExam);
router.post('/exams/:examId/submit', submitExam);

// Progress tracking
router.post('/courses/:courseId/progress', updateCourseProgress);

// Certificates
router.get('/certificates', getCertificates);

export default router;
import express from 'express';
import {
  getDashboard,
  getUsers,
  getUser,
  updateUser,
  approveEducator,
  getPendingApprovals,
  reviewCourse,
  reviewMaterial,
  reviewExam,
  reviewLiveClass,
  getAnalytics,
  createAdmin,
  enrollStudent,
  deleteUser,
  getAllPendingExamsFromEducators,
  getAllPendingCourseMaterials,
  getAllPendingLiveClasses,
  getAllPendingModules,
  reviewModule
} from '../controllers/admin.controller.js';
import { getPendingEbooks, reviewEbook } from '../controllers/ebook.controller.js';
import { authenticate, restrictTo, isThreatXpertAdmin } from '../middleware/auth.js';

const router = express.Router();

// Apply middleware to all routes
router.use(authenticate);
router.use(restrictTo('admin'));

// Dashboard and analytics
router.get('/dashboard', getDashboard);
router.get('/analytics', getAnalytics);

// User management
router.get('/users', getUsers);
router.get('/users/:userId', getUser);
router.put('/users/:userId', updateUser);
router.put('/educators/:userId/approve', approveEducator);
router.post('/enroll', enrollStudent);
router.delete('/users/:userId', deleteUser);

// Admin creation (ThreatXpert only)
router.post('/create', isThreatXpertAdmin, createAdmin);

// Approval queues
router.get('/pending-exams', getAllPendingExamsFromEducators);
router.get('/pending-materials', getAllPendingCourseMaterials);
router.get('/pending-live-classes', getAllPendingLiveClasses);
router.get('/approvals/:type', getPendingApprovals);
router.put('/courses/:courseId/review', reviewCourse);
router.put('/materials/:materialId/review', reviewMaterial);
router.put('/exams/:examId/review', reviewExam);
router.put('/live-classes/:classId/review', reviewLiveClass);
router.put('/modules/:moduleId/review', reviewModule);
router.get('/pending-modules', getAllPendingModules);

// Ebook approval routes
router.get('/pending-ebooks', getPendingEbooks);
router.put('/ebooks/:id/review', reviewEbook);

export default router;
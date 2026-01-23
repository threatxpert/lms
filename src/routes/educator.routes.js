import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { randomBytes } from 'crypto';
import {
  getProfile,
  updateProfile,
  getDashboard,
  createCourse,
  getCourses,
  getCourse,
  updateCourse,
  submitCourse,
  uploadMaterial,
  submitMaterial,
  createExam,
  submitExam,
  scheduleLiveClass,
  getCourseInsights,
  deleteCourse,
  getAllMaterials,
  getuserCourses,
  getExam,
  getAllExams,
  getExamById,deleteExam,
editexams,
getScheduledLiveClasses,
deleteLiveClass,editLiveClass,
getModules,
createModule,
editModule,
deleteModule,
submitModule,
viewExamScores
} from '../controllers/educator.controller.js';
import { authenticate, restrictTo } from '../middleware/auth.js';

const router = express.Router();

// ✅ Ensure the uploads directory exists
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = randomBytes(16).toString('hex') + path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueName);
  }
});

// ✅ Allowed MIME types
const allowedMimeTypes = [
  'application/pdf',
  'application/epub+zip',
  'application/x-epub+zip',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'image/jpeg',
  'image/png',
  'image/jpg'
];

// ✅ Custom file filter
const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file format. Only PDFs, ePubs, Office documents, videos, and images are allowed.'));
  }
};

// ✅ Multer instance
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 // 10MB
  }
});

// ✅ Auth middleware
router.use(authenticate);
// router.use(restrictTo('educator','admin'));

// ✅ Profile routes
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/dashboard', getDashboard);

// ✅ Course routes
router.post('/courses', upload.single('thumbnail'), createCourse);
router.get('/courses', getCourses);
router.get('/courses/:courseId', getCourse);
router.get('/mycourses', getuserCourses);

// ✅ Update course with thumbnail support
router.put('/courses/:courseId', upload.single('thumbnail'), updateCourse);
router.post('/courses/:courseId/submit', submitCourse);
router.get('/courses/:courseId/insights', getCourseInsights);
router.delete('/courses/:courseId', deleteCourse);

// ✅ Course material upload
router.post('/courses/:courseId/materials', upload.single('file'), uploadMaterial);
router.post('/materials/:materialId/submit', submitMaterial);
router.get('/materials', getAllMaterials);

// ✅ Exam routes
router.post('/courses/:courseId/exams', createExam);
router.post('/exams/:examId/submit', submitExam);
router.get('/exams', getAllExams);
router.put('/exams/:examId', editexams);
router.get('/exams/:examId', getExamById);
router.delete('/exams/:examId', deleteExam);
router.get('/exams/:examId/scores', viewExamScores);

// ✅ Module routes
router.get('/courses/:courseId/modules', getModules);
router.post('/courses/:courseId/modules', createModule);
router.put('/modules/:moduleId', editModule);
router.delete('/modules/:moduleId', deleteModule);
router.post('/modules/:moduleId/submit', submitModule);


// ✅ Live class scheduling
router.post('/courses/:courseId/live-classes', scheduleLiveClass);
router.get('/courses/:courseId/live-classes', getScheduledLiveClasses);
router.put('/live-classes/:classId', editLiveClass);
router.delete('/live-classes/:classId', deleteLiveClass);

export default router;
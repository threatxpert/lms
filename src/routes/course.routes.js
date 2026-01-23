import express from 'express';
import { Course } from '../models/course.js';
import { User } from '../models/user.js';
import { CourseMaterial } from '../models/courseMaterial.js';
import { Exam, ExamQuestion } from '../models/exam.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { authenticate } from '../middleware/auth.js';
import { Op } from 'sequelize';

const router = express.Router();

/**
 * Get published courses
 * @route GET /api/courses
 * @public
 */
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;
    
    // Build search condition
    const searchCondition = search 
      ? { 
          [Op.or]: [
            { title: { [Op.iLike]: `%${search}%` } },
            { description: { [Op.iLike]: `%${search}%` } }
          ]
        }
      : {};
    
    // Find published courses
    const { count, rows: courses } = await Course.findAndCountAll({
      where: {
        ...searchCondition,
        status: 'published'
      },
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email']
        }
      ],
      attributes: [
        'id', 
        'title', 
        'description', 
        'price', 
        'duration', 
        'thumbnail', 
        'enrollmentCount', 
        'createdAt',
        'level',
        'category'
      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });
    
    // Calculate total pages
    const totalPages = Math.ceil(count / limit);
    
    // Send response
    sendResponse(res, 200, 'Courses retrieved successfully', {
      courses,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: parseInt(page),
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Get a single course
 * @route GET /api/courses/:id
 * @public
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Find course by ID
    const course = await Course.findOne({
      where: { id, status: 'published' },
      attributes: [
        'id', 
        'title', 
        'description', 
        'price', 
        'duration', 
        'thumbnail', 
        'enrollmentCount', 
        'createdAt'
      ]
    });
    
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }
    
    // Send response
    sendResponse(res, 200, 'Course retrieved successfully', { course });
  } catch (error) {
    next(error);
  }
});

/**
 * Download course material
 * @route GET /api/courses/materials/:id
 * @protected
 */
router.get('/materials/:id/download', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // Find material
    const material = await CourseMaterial.findOne({
      where: { id, status: 'approved' },
      include: [{ model: Course }]
    });
    
    if (!material) {
      return next(new ApiError(404, 'Material not found'));
    }
    
    // Check if user is enrolled in the course or is the course creator or is an admin
    const isEnrolled = await CourseEnrollment.findOne({
      where: { userId, courseId: material.courseId }
    });
    
    const isCourseCreator = material.Course.creatorId === userId;
    const isAdmin = req.user.role === 'admin';
    
    if (!isEnrolled && !isCourseCreator && !isAdmin) {
      return next(new ApiError(403, 'You are not authorized to access this material'));
    }
    
    // Send the file
    res.download(material.filePath, `${material.title}${path.extname(material.filePath)}`);
  } catch (error) {
    next(error);
  }
});

/**
 * Get all exams for a course
 * @route GET /api/courses/:id/exams
 * @public
 */
router.get('/:id/exams', async (req, res, next) => {
  try {
    const { id } = req.params;
    const exams = await Exam.findAll({
      where: { courseId: id, status: 'approved' },
      include: [{ model: ExamQuestion }]
    });
    sendResponse(res, 200, 'Exams retrieved successfully', { exams });
  } catch (error) {
    next(error);
  }
});

/**
 * Get all materials for a course
 * @route GET /api/courses/:id/materials
 * @public
 */
router.get('/:id/materials', async (req, res, next) => {
  try {
    const { id } = req.params;
    const materials = await CourseMaterial.findAll({
      where: { courseId: id, status: 'approved' }
    });
    sendResponse(res, 200, 'Course materials retrieved successfully', { materials });
  } catch (error) {
    next(error);
  }
});

export default router;
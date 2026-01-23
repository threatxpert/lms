import { User } from '../models/user.js';
import { Course } from '../models/course.js';
import { CourseEnrollment } from '../models/courseEnrollment.js';
import { CartItem } from '../models/cart.js';
import { CourseMaterial } from '../models/courseMaterial.js';
import { Exam, ExamAttempt, ExamQuestion } from '../models/exam.js';
import { LiveClass, ClassAttendance } from '../models/liveClass.js';
import { Module } from '../models/module.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { sequelize } from '../config/database.js';
import { logger } from '../utils/logger.js';
import { Op } from 'sequelize';

/**
 * Update student profile
 * @route PUT /api/student/profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, education, skills, achievements } = req.body;
    const userId = req.user.id;
    
    logger.info(`Profile update requested for student: ${userId}`);
    
    const user = await User.findByPk(userId);
    
    if (!user) {
      logger.warn(`Profile update failed - User not found: ${userId}`);
      return next(new ApiError(404, 'User not found'));
    }
    
    if (name) user.name = name;
    if (education !== undefined) user.education = education;
    if (skills !== undefined) user.skills = skills;
    if (achievements !== undefined) user.achievements = achievements;
    
    await user.save();
    
    logger.info(`Profile updated successfully for user: ${userId}`);
    
    sendResponse(res, 200, 'Profile updated successfully', {
      user: user.getProfile()
    });
  } catch (error) {
    logger.error(`Profile update error: ${error.message}`);
    next(error);
  }
};

/**
 * Get student dashboard
 * @route GET /api/student/dashboard
 */
const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get enrollments
    const enrollments = await CourseEnrollment.findAll({
      where: { userId },
      include: [
        {
          model: Course,
          as: 'course',
          attributes: ['id', 'title', 'thumbnail', 'duration']
        }
      ],
      order: [['lastAccessedAt', 'DESC']],
      limit: 5
    });

    // Get completed courses count
    const completedCoursesCount = await CourseEnrollment.count({
      where: {
        userId,
        completionPercentage: 100
      }
    });

    // Get certificates count
    const certificatesCount = await CourseEnrollment.count({
      where: {
        userId,
        certificateIssued: true
      }
    });

    sendResponse(res, 200, 'Dashboard data retrieved successfully', {
      enrollments,
      completedCoursesCount,
      certificatesCount
    });
  } catch (error) {
    logger.error(`Dashboard error: ${error.message}`);
    next(error);
  }
};

/**
 * Get available courses
 * @route GET /api/student/courses
 */
const getCourses = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const searchCondition = search 
      ? { 
          [Op.or]: [
            { title: { [Op.iLike]: `%${search}%` } },
            { description: { [Op.iLike]: `%${search}%` } }
          ]
        }
      : {};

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
        'videoLink',
        'level',
        'category',
        'tags'
      ],
      limit: limitNum,
      offset: offset,
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / limitNum);

    sendResponse(res, 200, 'Courses retrieved successfully', {
      courses,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: pageNum,
        itemsPerPage: limitNum
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add course to cart
 * @route POST /api/student/cart
 */
const addToCart = async (req, res, next) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;

    const course = await Course.findOne({
      where: { id: courseId, status: 'published' }
    });

    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }

    // Check if already in cart
    const existing = await CartItem.findOne({
      where: { userId, courseId }
    });

    if (existing) {
      return next(new ApiError(400, 'Course already in cart'));
    }

    // Check if already enrolled
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });

    if (enrollment) {
      return next(new ApiError(400, 'Already enrolled in this course'));
    }

    await CartItem.create({ userId, courseId });

    sendResponse(res, 201, 'Course added to cart successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get cart items
 * @route GET /api/student/cart
 */
const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const cartItems = await CartItem.findAll({
      where: { userId },
      include: [
        {
          model: Course,
          attributes: ['id', 'title', 'description', 'price', 'thumbnail', 'duration']
        }
      ],
      order: [['addedAt', 'DESC']]
    });

    sendResponse(res, 200, 'Cart retrieved successfully', {
      items: cartItems
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove course from cart
 * @route DELETE /api/student/cart/:courseId
 */
const removeFromCart = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const cartItem = await CartItem.findOne({
      where: { userId, courseId }
    });

    if (!cartItem) {
      return next(new ApiError(404, 'Course not found in cart'));
    }

    await cartItem.destroy();

    sendResponse(res, 200, 'Course removed from cart successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get enrolled courses
 * @route GET /api/student/enrolled-courses
 */
const getEnrolledCourses = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const enrolledCourses = await CourseEnrollment.findAll({
      where: { userId },
      include: [
        {
          model: Course,
          as: 'course',
          attributes: [
            'id',
            'title',
            'description',
            'price',
            'duration',
            'thumbnail',
            'enrollmentCount',
            'createdAt',
            'videoLink',
            'level',
            'category',
            'tags'
          ],
          include: [
            {
              model: User,
              as: 'creator',
              attributes: ['id', 'name', 'email']
            }
          ]
        }
      ],
      order: [['enrollmentDate', 'DESC']]
    });

    sendResponse(res, 200, 'Enrolled courses retrieved successfully', {
      enrolledCourses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get course materials
 * @route GET /api/student/courses/:courseId/materials
 */
const getCourseMaterials = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    const materials = await CourseMaterial.findAll({
      where: {
        courseId,
        status: 'approved'
      },
      order: [['createdAt', 'DESC']]
    });

    sendResponse(res, 200, 'Course materials retrieved successfully', {
      materials
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get course exams
 * @route GET /api/student/courses/:courseId/exams
 */
const getCourseExams = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    const exams = await Exam.findAll({
      where: {
        courseId,
        status: 'approved'
      },
      include: [
        {
          model: ExamAttempt,
          as: 'ExamAttempts',
          where: { userId },
          required: false,
          attributes: ['id', 'score', 'status', 'startTime', 'endTime']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    sendResponse(res, 200, 'Course exams retrieved successfully', {
      exams
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get course live classes
 * @route GET /api/student/courses/:courseId/live-classes
 */
const getCourseLiveClasses = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    const liveClasses = await LiveClass.findAll({
      where: {
        courseId,
        status: 'approved'
      },
      include: [
        {
          model: ClassAttendance,
          as: 'attendances',
          where: { userId },
          required: false
        }
      ],
      order: [['scheduledDate', 'ASC']]
    });

    sendResponse(res, 200, 'Course live classes retrieved successfully', {
      liveClasses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Register for live class
 * @route POST /api/student/live-classes/:classId/register
 */
const registerForLiveClass = async (req, res, next) => {
  try {
    const { classId } = req.params;
    const userId = req.user.id;

    const liveClass = await LiveClass.findByPk(classId, {
      include: [{ model: Course }]
    });

    if (!liveClass) {
      return next(new ApiError(404, 'Live class not found'));
    }

    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId: liveClass.courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    const existing = await ClassAttendance.findOne({
      where: { userId, liveClassId: classId }
    });

    if (existing) {
      return next(new ApiError(400, 'Already registered for this live class'));
    }

    await ClassAttendance.create({ userId, liveClassId: classId });

    sendResponse(res, 201, 'Registered for live class successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Start exam
 * @route POST /api/student/exams/:examId/start
 */
const startExam = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const userId = req.user.id;

    const exam = await Exam.findByPk(examId, {
      include: [
        {
          model: ExamQuestion
        }
      ],
      order: [[ExamQuestion, 'order', 'ASC']]
    });

    if (!exam) {
      return next(new ApiError(404, 'Exam not found'));
    }

    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId: exam.courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    const existingAttempt = await ExamAttempt.findOne({
      where: { examId, userId, status: 'in_progress' }
    });

    if (existingAttempt) {
      return sendResponse(res, 200, 'Exam already started', {
        attempt: existingAttempt,
        exam
      });
    }

    const attempt = await ExamAttempt.create({
      examId,
      userId,
      startTime: new Date(),
      status: 'in_progress'
    });

    sendResponse(res, 201, 'Exam started successfully', {
      attempt,
      exam
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Submit exam
 * @route POST /api/student/exams/:examId/submit
 */
const submitExam = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const { answers } = req.body;
    const userId = req.user.id;

    const attempt = await ExamAttempt.findOne({
      where: { examId, userId, status: 'in_progress' },
      include: [
        {
          model: Exam,
          include: [{ model: ExamQuestion }]
        }
      ]
    });

    if (!attempt) {
      return next(new ApiError(404, 'Exam attempt not found'));
    }

    const questions = attempt.Exam.ExamQuestions;
    let score = 0;
    let totalMarks = 0;

    questions.forEach((question) => {
      totalMarks += question.marks;
      const userAnswer = answers[question.id];
      if (userAnswer === question.correctAnswer) {
        score += question.marks;
      }
    });

    attempt.answers = answers;
    attempt.score = score;
    attempt.status = 'completed';
    attempt.endTime = new Date();
    await attempt.save();

    sendResponse(res, 200, 'Exam submitted successfully', {
      attempt: {
        id: attempt.id,
        score,
        totalMarks,
        percentage: (score / totalMarks) * 100
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Helper functions for date comparison
 */
const isSameDay = (date1, date2) => {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
};

const isDayAfter = (date1, date2) => {
  const day1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const day2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
  const diffTime = day1 - day2;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
};

/**
 * Track course progress
 * @route POST /api/student/courses/:courseId/progress
 */
const updateCourseProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { materialId, completionPercentage } = req.body;
    const userId = req.user.id;
    
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    enrollment.completionPercentage = completionPercentage;
    enrollment.lastAccessedAt = new Date();
    
    // Update streak if necessary
    const lastStreakDate = enrollment.lastStreakDate;
    const today = new Date();
    
    if (!lastStreakDate || !isSameDay(lastStreakDate, today)) {
      if (lastStreakDate && isDayAfter(today, lastStreakDate)) {
        enrollment.streak += 1;
      } else if (!lastStreakDate) {
        enrollment.streak = 1;
      } else {
        enrollment.streak = 1;
      }
      
      enrollment.lastStreakDate = today;
    }
    
    await enrollment.save();
    
    sendResponse(res, 200, 'Progress updated successfully', {
      completionPercentage,
      streak: enrollment.streak
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Enroll in a course
 * @route POST /api/student/courses/:courseId/enroll
 */
const enrollInCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const course = await Course.findOne({
      where: { id: courseId, status: 'published' }
    });
    if (!course) {
      return next(new ApiError(404, 'Course not found or not available'));
    }

    const existing = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    if (existing) {
      return next(new ApiError(400, 'Already enrolled in this course'));
    }

    await CourseEnrollment.create({
      userId,
      courseId,
      enrollmentDate: new Date(),
      completionPercentage: 0,
      streak: 0
    });

    course.enrollmentCount = (course.enrollmentCount || 0) + 1;
    await course.save();

    sendResponse(res, 201, 'Enrolled in course successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get modules for a course (approved/published only)
 * @route GET /api/student/courses/:courseId/modules
 */
const getCourseModules = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    const modules = await Module.findAll({
      where: {
        courseId,
        status: 'published'
      },
      order: [['order', 'ASC']]
    });

    sendResponse(res, 200, 'Course modules retrieved successfully', {
      modules
    });
  } catch (error) {
    next(error);
  }
};

export { 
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
};

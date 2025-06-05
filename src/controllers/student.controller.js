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

/**
 * Update student profile
 * @route PUT /api/student/profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, education, skills, achievements } = req.body;
    const userId = req.user.id;
    
    // Find user by ID
    const user = await User.findByPk(userId);
    
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }
    
    // Update user fields
    if (name) user.name = name;
    if (education) user.education = education;
    if (skills) user.skills = skills;
    if (achievements) user.achievements = achievements;
    
    // Save changes
    await user.save();
    
    // Send response
    sendResponse(res, 200, 'Profile updated successfully', {
      user: user.getProfile()
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get student dashboard data
 * @route GET /api/student/dashboard
 */
const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    // Get enrollment data
    const enrollments = await CourseEnrollment.findAll({
      where: { userId },
      include: [{ model: Course }],
      limit: 5,
      order: [['lastAccessedAt', 'DESC']]
    });
    
    // Get upcoming live classes
    const now = new Date();
    const upcomingClasses = await LiveClass.findAll({
      include: [
        { 
          model: Course,
          include: [
            { 
              model: CourseEnrollment,
              where: { userId },
              required: true
            }
          ]
        }
      ],
      where: {
        scheduledDate: { [Op.gt]: now },
        status: 'approved'
      },
      limit: 5,
      order: [['scheduledDate', 'ASC']]
    });
    
    // Get pending exams
    const pendingExams = await Exam.findAll({
      include: [
        { 
          model: Course,
          include: [
            { 
              model: CourseEnrollment,
              where: { userId },
              required: true
            }
          ]
        },
        {
          model: ExamAttempt,
          where: { userId },
          required: false
        }
      ],
      where: {
        status: 'approved'
      },
      limit: 5
    });
    
    // Calculate streak
    const userWithEnrollments = await User.findByPk(userId, {
      include: [{ model: CourseEnrollment }]
    });
    
    const streak = userWithEnrollments.CourseEnrollments.reduce((max, enrollment) => {
      return Math.max(max, enrollment.streak);
    }, 0);
    
    // Send response
    sendResponse(res, 200, 'Dashboard data retrieved successfully', {
      enrollments,
      upcomingClasses,
      pendingExams,
      streak
    });
  } catch (error) {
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

    // Find published courses with instructor details and enroll count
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
        'videoLink',   // <-- add this
        'level',       // <-- add this
        'category',    // <-- add this
        'tags',        // <-- add this
        // If you use a subquery for enrollmentCount, add it here as well
        [
          sequelize.literal(`(
            SELECT COUNT(*)
            FROM course_enrollments AS "CourseEnrollments"
            WHERE
              "CourseEnrollments"."courseId" = "Course"."id"
          )`),
          'enrollmentCount'
        ]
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
};

/**
 * Add course to cart
 * @route POST /api/student/cart
 */
const addToCart = async (req, res, next) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;
    
    // Check if course exists and is published
    const course = await Course.findOne({
      where: { id: courseId, status: 'published' }
    });
    
    if (!course) {
      return next(new ApiError(404, 'Course not found or not available'));
    }
    
    // Check if user is already enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (enrollment) {
      return next(new ApiError(400, 'You are already enrolled in this course'));
    }
    
    // Check if course is already in cart
    const cartItem = await CartItem.findOne({
      where: { userId, courseId }
    });
    
    if (cartItem) {
      return next(new ApiError(400, 'Course is already in your cart'));
    }
    
    // Add course to cart
    await CartItem.create({ userId, courseId });
    
    // Send response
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
    
    // Find cart items with course details
    const cartItems = await CartItem.findAll({
      where: { userId },
      include: [{ model: Course }],
      order: [['addedAt', 'DESC']]
    });
    
    // Calculate total price
    const totalPrice = cartItems.reduce((sum, item) => {
      return sum + Number(item.Course.price);
    }, 0);
    
    // Send response
    sendResponse(res, 200, 'Cart items retrieved successfully', {
      cartItems,
      totalPrice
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
    
    // Find cart item
    const cartItem = await CartItem.findOne({
      where: { userId, courseId }
    });
    
    if (!cartItem) {
      return next(new ApiError(404, 'Course not found in cart'));
    }
    
    // Remove cart item
    await cartItem.destroy();
    
    // Send response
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
            'videoLink',   // <-- add this
            'level',       // <-- add this
            'category',    // <-- add this
            'tags'         // <-- add this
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
    
    // Check if user is enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    // Find course materials
    const materials = await CourseMaterial.findAll({
      where: { 
        courseId,
        status: 'approved'
      },
      order: [['order', 'ASC']]
    });
    
    // Send response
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
    
    // Check if user is enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    // Find exams with questions and user attempts
    const exams = await Exam.findAll({
      where: { 
        courseId,
        status: 'approved'
      },
      include: [
        {
          model: ExamQuestion,
          order: [['order', 'ASC']]
        },
        {
          model: ExamAttempt,
          where: { userId },
          required: false
        }
      ],
      order: [['createdAt', 'ASC']]
    });
    
    // Send response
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
    
    // Check if user is enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    // Find live classes with attendance records
    const now = new Date();
    const liveClasses = await LiveClass.findAll({
      where: { 
        courseId,
        status: 'approved'
      },
      include: [
        {
          model: ClassAttendance,
          where: { userId },
          required: false
        }
      ],
      order: [['scheduledDate', 'ASC']]
    });
    
    // Split into upcoming and past classes
    const upcomingClasses = liveClasses.filter(
      cls => new Date(cls.scheduledDate) > now
    );
    
    const pastClasses = liveClasses.filter(
      cls => new Date(cls.scheduledDate) <= now
    );
    
    // Send response
    sendResponse(res, 200, 'Course live classes retrieved successfully', {
      upcomingClasses,
      pastClasses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Register for a live class
 * @route POST /api/student/live-classes/:classId/register
 */
const registerForLiveClass = async (req, res, next) => {
  try {
    const { classId } = req.params;
    const userId = req.user.id;
    
    // Find live class
    const liveClass = await LiveClass.findByPk(classId);
    
    if (!liveClass || liveClass.status !== 'approved') {
      return next(new ApiError(404, 'Live class not found or not available'));
    }
    
    // Check if class is in the future
    const now = new Date();
    if (new Date(liveClass.scheduledDate) <= now) {
      return next(new ApiError(400, 'Cannot register for past classes'));
    }
    
    // Check if user is enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId: liveClass.courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    // Check if already registered
    const attendance = await ClassAttendance.findOne({
      where: { userId, liveClassId: classId }
    });
    
    if (attendance) {
      return next(new ApiError(400, 'You are already registered for this class'));
    }
    
    // Register for class
    await ClassAttendance.create({
      userId,
      liveClassId: classId,
      attendanceStatus: 'registered'
    });
    
    // Send response
    sendResponse(res, 201, 'Registered for live class successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Start an exam
 * @route POST /api/student/exams/:examId/start
 */
const startExam = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const userId = req.user.id;
    
    // Find exam
    const exam = await Exam.findOne({
      where: { id: examId, status: 'approved' },
      include: [{ model: ExamQuestion, order: [['order', 'ASC']] }]
    });
    
    if (!exam) {
      return next(new ApiError(404, 'Exam not found or not available'));
    }
    
    // Check if user is enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId: exam.courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    // Check if exam is already in progress
    const existingAttempt = await ExamAttempt.findOne({
      where: { 
        userId, 
        examId,
        status: 'in_progress'
      }
    });
    
    // if (existingAttempt) {
    //   return next(new ApiError(400, 'You already have an exam in progress'));
    // }
    
    // Create a new attempt
    const attempt = await ExamAttempt.create({
      userId,
      examId,
      startTime: new Date(),
      status: 'in_progress'
    });
    
    // Prepare questions without correct answers
    const questions = exam.ExamQuestions.map(q => {
      const { id, questionText, questionType, options, marks, order } = q;
      return { id, questionText, questionType, options, marks, order };
    });
    
    // Send response
    sendResponse(res, 201, 'Exam started successfully', {
      attempt: {
        id: attempt.id,
        startTime: attempt.startTime,
        duration: exam.duration
      },
      exam: {
        id: exam.id,
        title: exam.title,
        description: exam.description,
        duration: exam.duration,
        totalMarks: exam.totalMarks,
        examType: exam.examType,
        isProctored: exam.isProctored,
        requiresScreenSharing: exam.requiresScreenSharing,
        requiresMicrophone: exam.requiresMicrophone,
        requiresCamera: exam.requiresCamera
      },
      questions
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Submit an exam
 * @route POST /api/student/exams/:examId/submit
 */
const submitExam = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const { attemptId, answers } = req.body;
    const userId = req.user.id;
    
    // Find the attempt
    const attempt = await ExamAttempt.findOne({
      where: { 
        id: attemptId,
        userId, 
        examId,
        status: 'in_progress'
      }
    });
    
    if (!attempt) {
      return next(new ApiError(404, 'Active exam attempt not found'));
    }
    
    // Get the exam with questions and correct answers
    const exam = await Exam.findOne({
      where: { id: examId },
      include: [{ model: ExamQuestion }]
    });
    
    // Calculate score (basic implementation - can be expanded for coding questions)
    let score = 0;
    const questionsMap = {};
    
    exam.ExamQuestions.forEach(q => {
      questionsMap[q.id] = q;
    });
    
    // Score MCQ and short answer questions
    for (const [questionId, answer] of Object.entries(answers)) {
      const question = questionsMap[questionId];
      
      if (!question) continue;
      
      if (question.questionType === 'mcq') {
        // For MCQ, check if selected options match correct options
        const correctOptions = Array.isArray(question.correctAnswer) ? question.correctAnswer : [question.correctAnswer];
        const selectedOptions = Array.isArray(answer) ? answer : [answer];

        if (
          Array.isArray(selectedOptions) &&
          Array.isArray(correctOptions) &&
          JSON.stringify([...selectedOptions].sort()) === JSON.stringify([...correctOptions].sort())
        ) {
          score += question.marks;
        }
      } else if (question.questionType === 'short_answer') {
        // For short answer, check if answer contains keywords (simplified)
        const correctAnswer = question.correctAnswer.toLowerCase();
        const userAnswer = answer.toLowerCase();
        
        if (userAnswer.includes(correctAnswer)) {
          score += question.marks;
        }
      }
      // Coding questions would require more complex evaluation
    }
    
    // Update the attempt
    attempt.endTime = new Date();
    attempt.score = score;
    attempt.status = 'completed';
    attempt.answers = answers;
    await attempt.save();
    
    // Calculate percentage score
    const percentageScore = (score / exam.totalMarks) * 100;
    const passed = percentageScore >= exam.passingScore;
    
    // Send response
    sendResponse(res, 200, 'Exam submitted successfully', {
      score,
      totalMarks: exam.totalMarks,
      percentageScore,
      passed,
      passingScore: exam.passingScore
    });
  } catch (error) {
    next(error);
  }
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
    
    // Find enrollment
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }
    
    // Update progress
    enrollment.completionPercentage = completionPercentage;
    enrollment.lastAccessedAt = new Date();
    
    // Update streak if necessary
    const lastStreakDate = enrollment.lastStreakDate;
    const today = new Date();
    
    if (!lastStreakDate || !isSameDay(lastStreakDate, today)) {
      // Update streak only if it's a new day
      if (lastStreakDate && isDayAfter(today, lastStreakDate)) {
        // Consecutive day
        enrollment.streak += 1;
      } else if (!lastStreakDate) {
        // First day
        enrollment.streak = 1;
      } else {
        // Streak broken
        enrollment.streak = 1;
      }
      
      enrollment.lastStreakDate = today;
    }
    
    await enrollment.save();
    
    // Send response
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

    // Check if course exists and is published
    const course = await Course.findOne({
      where: { id: courseId, status: 'published' }
    });
    if (!course) {
      return next(new ApiError(404, 'Course not found or not available'));
    }

    // Check if already enrolled
    const existing = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    if (existing) {
      return next(new ApiError(400, 'Already enrolled in this course'));
    }

    // Enroll student
    await CourseEnrollment.create({
      userId,
      courseId,
      enrollmentDate: new Date(),
      completionPercentage: 0,
      streak: 0
    });

    // Increment enroll count
    course.enrollCount = (course.enrollCount || 0) + 1;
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

    // Check if user is enrolled in the course
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });

    if (!enrollment) {
      return next(new ApiError(403, 'You are not enrolled in this course'));
    }

    // Get only published modules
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

// Helper functions for dates
const isSameDay = (date1, date2) => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

const isDayAfter = (date1, date2) => {
  const one = new Date(
    date1.getFullYear(),
    date1.getMonth(),
    date1.getDate()
  );
  const two = new Date(
    date2.getFullYear(),
    date2.getMonth(),
    date2.getDate()
  );
  
  // Get time difference in days
  const diffTime = one - two;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
  return diffDays === 1;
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
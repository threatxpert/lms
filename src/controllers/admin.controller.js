import { User } from '../models/user.js';
import { Course } from '../models/course.js';
import { CourseMaterial } from '../models/courseMaterial.js';
import { Exam, ExamQuestion } from '../models/exam.js';
import { LiveClass } from '../models/liveClass.js';
import { Order } from '../models/order.js';
import { CourseEnrollment } from '../models/courseEnrollment.js';
import { Module } from '../models/module.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { sequelize } from '../config/database.js';
import { logger } from '../utils/logger.js';
import { Op } from 'sequelize';

/**
 * Get admin dashboard data
 * @route GET /api/admin/dashboard
 */
const getDashboard = async (req, res, next) => {
  try {
    logger.info('Admin dashboard data requested by user: ' + req.user.id);
    // Get user counts
    const totalStudents = await User.count({ where: { role: 'student' } });
    const totalEducators = await User.count({ where: { role: 'educator' } });
    const pendingEducators = await User.count({ 
      where: { 
        role: 'educator',
        isApproved: false
      } 
    });
    
    // Get course counts
    const totalCourses = await Course.count();
    const publishedCourses = await Course.count({ where: { status: 'published' } });
    const pendingCourses = await Course.count({ where: { status: 'pending' } });
    
    // Get approval queues counts
    const pendingMaterials = await CourseMaterial.count({ where: { status: 'pending' } });
    const pendingExams = await Exam.count({ where: { status: 'pending' } });
    const pendingLiveClasses = await LiveClass.count({ where: { status: 'pending' } });
    
    // Get enrollment and revenue data
    const totalEnrollments = await CourseEnrollment.count();
    const totalRevenue = await Order.sum('totalAmount', { 
      where: { status: 'completed' } 
    });
    
    logger.debug(`Dashboard stats: Students: ${totalStudents}, Educators: ${totalEducators}, Courses: ${totalCourses}`);

    // Get recent enrollments
    const recentEnrollments = await CourseEnrollment.findAll({
      include: [
        { model: User },
        { model: Course }
      ],
      limit: 5,
      order: [['createdAt', 'DESC']]
    });
    
    // Get recent orders
    const recentOrders = await Order.findAll({
      where: { status: 'completed' },
      include: [{ model: User }],
      limit: 5,
      order: [['createdAt', 'DESC']]
    });
    
    // Send response
    sendResponse(res, 200, 'Dashboard data retrieved successfully', {
      userCounts: {
        students: totalStudents,
        educators: totalEducators,
        pendingEducators
      },
      courseCounts: {
        total: totalCourses,
        published: publishedCourses,
        pending: pendingCourses
      },
      approvalQueues: {
        courses: pendingCourses,
        materials: pendingMaterials,
        exams: pendingExams,
        liveClasses: pendingLiveClasses
      },
      businessMetrics: {
        totalEnrollments,
        totalRevenue: totalRevenue || 0
      },
      recentActivity: {
        enrollments: recentEnrollments,
        orders: recentOrders
      }
    });
  } catch (error) {
    logger.error('Dashboard error: ' + error.message);
    next(error);
  }
};

/**
 * Get user list
 * @route GET /api/admin/users
 */
const getUsers = async (req, res, next) => {
  try {
    const { role, page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;
    
    logger.info(`Fetching users with filters - role: ${role}, page: ${page}, search: ${search}`);
    
    // Build where condition
    let whereCondition = {};
    
    if (role) {
      whereCondition.role = role;
    }
    
    if (search) {
      whereCondition = {
        ...whereCondition,
        [Op.or]: [
          { name: { [Op.iLike]: `%${search}%` } },
          { email: { [Op.iLike]: `%${search}%` } }
        ]
      };
    }
    
    // Find users
    const { count, rows: users } = await User.findAndCountAll({
      where: whereCondition,
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });
    
    // Calculate total pages
    const totalPages = Math.ceil(count / limit);
    
    logger.debug(`Found ${count} users matching criteria`);
    
    // Send response
    sendResponse(res, 200, 'Users retrieved successfully', {
      users: users.map(user => user.getProfile()),
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: parseInt(page),
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    logger.error(`Error fetching users: ${error.message}`);
    next(error);
  }
};

/**
 * Get a single user
 * @route GET /api/admin/users/:userId
 */
const getUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    
    // Find user by ID
    const user = await User.findByPk(userId);
    
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }
    
    // Get user enrollments
    const enrollments = await CourseEnrollment.findAll({
      where: { userId },
      include: [{ model: Course }]
    });
    
    // Get user orders
    const orders = await Order.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });
    
    // Get educator courses if applicable
    let courses = [];
    if (user.role === 'educator') {
      courses = await Course.findAll({
        where: { creatorId: userId },
        order: [['createdAt', 'DESC']]
      });
    }
    
    // Send response
    sendResponse(res, 200, 'User retrieved successfully', {
      user: user.getProfile(),
      enrollments,
      orders,
      courses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a user
 * @route PUT /api/admin/users/:userId
 */
const updateUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { name, email, role, isApproved } = req.body;
    
    // Find user by ID
    const user = await User.findByPk(userId);
    
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }
    
    // Update user fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (role) user.role = role;
    if (isApproved !== undefined) user.isApproved = isApproved;
    
    // Save changes
    await user.save();
    
    // Send response
    sendResponse(res, 200, 'User updated successfully', {
      user: user.getProfile()
    });
  } catch (error) {
    if (error.message === 'Admin emails must use the @threatxpert.com domain') {
      return next(new ApiError(400, error.message));
    }
    next(error);
  }
};

/**
 * Approve or reject an educator
 * @route PUT /api/admin/educators/:userId/approve
 */
const approveEducator = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { approved } = req.body;
    
    // Find user by ID
    const user = await User.findOne({
      where: { id: userId, role: 'educator' }
    });
    
    if (!user) {
      return next(new ApiError(404, 'Educator not found'));
    }
    
    // Update approval status
    user.isApproved = approved;
    
    // Save changes
    await user.save();
    
    // Send response
    sendResponse(
      res, 
      200, 
      `Educator ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get pending approval items
 * @route GET /api/admin/approvals/:type
 */
const getPendingApprovals = async (req, res, next) => {
  try {
    const { type } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    let items, count, totalPages;
    
    switch (type) {
      case 'educators':
        // Find pending educators
        const educatorResult = await User.findAndCountAll({
          where: { 
            role: 'educator',
            isApproved: false
          },
          limit,
          offset,
          order: [['createdAt', 'ASC']]
        });
        
        items = educatorResult.rows.map(user => user.getProfile());
        count = educatorResult.count;
        break;
        
      case 'courses':
        // Find pending courses
        const courseResult = await Course.findAndCountAll({
          where: { status: 'pending' },
          include: [
            { 
              model: User, 
              as: 'creator',
              attributes: ['id', 'name', 'email']
            }
          ],
          limit,
          offset,
          order: [['createdAt', 'ASC']]
        });
        
        items = courseResult.rows;
        count = courseResult.count;
        break;
        
      case 'materials':
        // Find pending materials
        const materialResult = await CourseMaterial.findAndCountAll({
          where: { status: 'pending' },
          include: [
            { 
              model: Course,
              include: [
                { 
                  model: User, 
                  as: 'creator',
                  attributes: ['id', 'name', 'email']
                }
              ]
            }
          ],
          limit,
          offset,
          order: [['createdAt', 'ASC']]
        });
        
        items = materialResult.rows;
        count = materialResult.count;
        break;
        
      case 'exams':
        // Find pending exams
        const examResult = await Exam.findAndCountAll({
          where: { status: 'pending' },
          include: [
            { 
              model: Course
            },
            {
              model: User,
              as: 'creator',
              attributes: ['id', 'name', 'email']
            }
          ],
          limit,
          offset,
          order: [['createdAt', 'ASC']]
        });
        
        items = examResult.rows;
        count = examResult.count;
        break;
        
      case 'live-classes':
        // Find pending live classes
        const liveClassResult = await LiveClass.findAndCountAll({
          where: { status: 'pending' },
          include: [
            { 
              model: Course
            },
            {
              model: User,
              as: 'creator',
              attributes: ['id', 'name', 'email']
            }
          ],
          limit,
          offset,
          order: [['createdAt', 'ASC']]
        });
        
        items = liveClassResult.rows;
        count = liveClassResult.count;
        break;
        
      default:
        return next(new ApiError(400, 'Invalid approval type'));
    }
    
    // Calculate total pages
    totalPages = Math.ceil(count / limit);
    
    // Send response
    sendResponse(res, 200, `Pending ${type} retrieved successfully`, {
      items,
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
 * Delete a user
 * @route DELETE /api/admin/users/:userId
 */
const deleteUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const user = await User.findByPk(userId);

    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    await user.destroy();

    sendResponse(res, 200, 'User deleted successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Approve or reject a course
 * @route PUT /api/admin/courses/:courseId/review
 */
const reviewCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { approved, rejectionReason } = req.body;
    const adminId = req.user.id;
    
    // Find course by ID
    const course = await Course.findOne({
      where: { id: courseId, status: 'pending' }
    });
    
    if (!course) {
      return next(new ApiError(404, 'Pending course not found'));
    }
    
    // Update course status
    if (approved) {
      course.status = 'published';
      course.approvedBy = adminId;
      course.publishedAt = new Date();
      course.rejectionReason = null;
    } else {
      course.status = 'rejected';
      course.rejectionReason = rejectionReason || 'Course rejected by admin';
    }
    
    // Save changes
    await course.save();
    
    // Send response
    sendResponse(
      res, 
      200, 
      `Course ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Approve or reject a course material
 * @route PUT /api/admin/materials/:materialId/review
 */
const reviewMaterial = async (req, res, next) => {
  try {
    const { materialId } = req.params;
    const { approved, rejectionReason } = req.body;
    
    // Find material by ID
    const material = await CourseMaterial.findOne({
      where: { id: materialId, status: 'pending' }
    });
    
    if (!material) {
      return next(new ApiError(404, 'Pending material not found'));
    }
    
    // Update material status
    if (approved) {
      material.status = 'approved';
      material.rejectionReason = null;
    } else {
      material.status = 'rejected';
      material.rejectionReason = rejectionReason || 'Material rejected by admin';
    }
    
    // Save changes
    await material.save();
    
    // Send response
    sendResponse(
      res, 
      200, 
      `Material ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Approve or reject an exam
 * @route PUT /api/admin/exams/:examId/review
 */
const reviewExam = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const { approved, rejectionReason } = req.body;
    const adminId = req.user.id;
    
    // Find exam by ID
    const exam = await Exam.findOne({
      where: { id: examId, status: 'pending' }
    });
    
    if (!exam) {
      return next(new ApiError(404, 'Pending exam not found'));
    }
    
    // Update exam status
    if (approved) {
      exam.status = 'approved';
      exam.approvedBy = adminId;
      exam.rejectionReason = null;
    } else {
      exam.status = 'rejected';
      exam.rejectionReason = rejectionReason || 'Exam rejected by admin';
    }
    
    // Save changes
    await exam.save();
    
    // Send response
    sendResponse(
      res, 
      200, 
      `Exam ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Approve or reject a live class
 * @route PUT /api/admin/live-classes/:classId/review
 */
const reviewLiveClass = async (req, res, next) => {
  try {
    const { classId } = req.params;
    const { approved, rejectionReason } = req.body;
    const adminId = req.user.id;
    
    // Find live class by ID
    const liveClass = await LiveClass.findOne({
      where: { id: classId, status: 'pending' }
    });
    
    if (!liveClass) {
      return next(new ApiError(404, 'Pending live class not found'));
    }
    
    // Update live class status
    if (approved) {
      liveClass.status = 'approved';
      liveClass.approvedBy = adminId;
      liveClass.rejectionReason = null;
    } else {
      liveClass.status = 'rejected';
      liveClass.rejectionReason = rejectionReason || 'Live class rejected by admin';
    }
    
    // Save changes
    await liveClass.save();
    
    // Send response
    sendResponse(
      res, 
      200, 
      `Live class ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get platform analytics
 * @route GET /api/admin/analytics
 */
const getAnalytics = async (req, res, next) => {
  try {
    const { timeframe = 'month' } = req.query;
    
    // Define date range based on timeframe
    const endDate = new Date();
    let startDate;
    
    switch (timeframe) {
      case 'week':
        startDate = new Date();
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case 'year':
        startDate = new Date();
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
      default:
        startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 1);
    }
    
    // Get user registrations in time period
    const newUsers = await User.count({
      where: {
        createdAt: {
          [Op.between]: [startDate, endDate]
        }
      }
    });
    
    // Get enrollments in time period
    const newEnrollments = await CourseEnrollment.count({
      where: {
        enrollmentDate: {
          [Op.between]: [startDate, endDate]
        }
      }
    });
    
    // Get revenue in time period
    const revenue = await Order.sum('totalAmount', {
      where: {
        status: 'completed',
        createdAt: {
          [Op.between]: [startDate, endDate]
        }
      }
    });
    
    // Get most popular courses
    const popularCourses = await Course.findAll({
      attributes: [
        'id',
        'title',
        'enrollmentCount',
        'createdAt',
        'price'
      ],
      order: [['enrollmentCount', 'DESC']],
      limit: 5
    });
    
    // Send response
    sendResponse(res, 200, 'Analytics data retrieved successfully', {
      timeframe,
      period: {
        start: startDate,
        end: endDate
      },
      metrics: {
        newUsers,
        newEnrollments,
        revenue: revenue || 0
      },
      popularCourses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new admin (ThreatXpert only)
 * @route POST /api/admin/create
 */
const createAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const currentUser = req.user;
    
    // Verify admin has threatxpert.com email
    if (!currentUser.email.endsWith('@threatxpert.com')) {
      return next(
        new ApiError(403, 'Only ThreatXpert admins can create other admins')
      );
    }
    
    // Verify new admin has threatxpert.com email
    if (!email.endsWith('@threatxpert.com')) {
      return next(
        new ApiError(400, 'Admin emails must use the @threatxpert.com domain')
      );
    }
    
    // Check if user with this email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return next(new ApiError(400, 'Email already in use'));
    }
    
    // Create new admin
    const admin = await User.create({
      name,
      email,
      password,
      role: 'admin',
      isApproved: true
    });
    
    // Send response
    sendResponse(res, 201, 'Admin created successfully', {
      admin: admin.getProfile()
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Manually enroll a student in a course
 * @route POST /api/admin/enroll
 */
const enrollStudent = async (req, res, next) => {
  try {
    const { userId, courseId } = req.body;
    
    // Check if user exists and is a student
    const user = await User.findOne({
      where: { id: userId, role: 'student' }
    });
    
    if (!user) {
      return next(new ApiError(404, 'Student not found'));
    }
    
    // Check if course exists and is published
    const course = await Course.findOne({
      where: { id: courseId, status: 'published' }
    });
    
    if (!course) {
      return next(new ApiError(404, 'Course not found or not published'));
    }
    
    // Check if user is already enrolled
    const enrollment = await CourseEnrollment.findOne({
      where: { userId, courseId }
    });
    
    if (enrollment) {
      return next(new ApiError(400, 'Student is already enrolled in this course'));
    }
    
    // Create enrollment
    await CourseEnrollment.create({
      userId,
      courseId,
      enrollmentDate: new Date()
    });
    
    // Update course enrollment count
    await Course.increment('enrollmentCount', {
      by: 1,
      where: { id: courseId }
    });
    
    // Send response
    sendResponse(res, 201, 'Student enrolled successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get all pending exams from educators with questions
 * @route GET /api/admin/pending-exams
 */
const getAllPendingExamsFromEducators = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: exams } = await Exam.findAndCountAll({
      where: { status: 'pending' },
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'role'],
          where: { role: 'educator' }
        },
        {
          model: Course,
          attributes: ['id', 'title']
        },
        {
          model: ExamQuestion,
          attributes: ['id', 'questionText', 'questionType', 'options', 'correctAnswer', 'marks', 'order']
        }
      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / limit);

    sendResponse(res, 200, 'Pending exams from educators retrieved successfully', {
      exams,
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
 * Get all pending scheduled live classes
 * @route GET /api/admin/pending-live-classes
 */
const getAllPendingLiveClasses = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: liveClasses } = await LiveClass.findAndCountAll({
      where: { status: 'pending' },
      include: [
        {
          model: Course,
          attributes: ['id', 'title']
        },
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'role']
        }
      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / limit);

    sendResponse(res, 200, 'Pending live classes retrieved successfully', {
      liveClasses,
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
 * Get all pending course materials
 * @route GET /api/admin/pending-materials
 */
const getAllPendingCourseMaterials = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: materials } = await CourseMaterial.findAndCountAll({
      where: { status: 'pending' },
      include: [
        {
          model: Course,
          attributes: ['id', 'title'],
          include: [
            {
              model: User,
              as: 'creator',
              attributes: ['id', 'name', 'email', 'role']
            }
          ]
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    sendResponse(res, 200, 'Pending course materials retrieved successfully', {
      materials,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: parseInt(page),
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    logger.error('getAllPendingCourseMaterials error:', error);
    next(error);
  }
};

/**
 * Get all pending modules
 * @route GET /api/admin/pending-modules
 */
const getAllPendingModules = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows: modules } = await Module.findAndCountAll({
      where: { status: 'pending' },
      include: [
        {
          model: Course,
          attributes: ['id', 'title'],
          include: [
            {
              model: User,
              as: 'creator',
              attributes: ['id', 'name', 'email', 'role']
            }
          ]
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    sendResponse(res, 200, 'Pending modules retrieved successfully', {
      modules,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: parseInt(page),
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    logger.error('getAllPendingModules error:', error);
    next(error);
  }
};

/**
 * Approve or reject a module
 * @route PUT /api/admin/modules/:moduleId/review
 */
const reviewModule = async (req, res, next) => {
  try {
    const { moduleId } = req.params;
    const { approved, rejectionReason } = req.body;
    const adminId = req.user.id;

    // Find module by ID
    const module = await Module.findOne({
      where: { id: moduleId, status: 'pending' }
    });

    if (!module) {
      return next(new ApiError(404, 'Pending module not found'));
    }

    // Update module status
    if (approved) {
      module.status = 'published';
      module.approvedBy = adminId;
      module.rejectionReason = null;
    } else {
      module.status = 'rejected';
      module.rejectionReason = rejectionReason || 'Module rejected by admin';
    }

    // Save changes
    await module.save();

    // Send response
    sendResponse(
      res,
      200,
      `Module ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

export {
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
  getAllPendingLiveClasses,
  getAllPendingCourseMaterials,
  getAllPendingModules,
  reviewModule
};
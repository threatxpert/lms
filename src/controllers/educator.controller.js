import { Course } from '../models/course.js';
import { CourseMaterial } from '../models/courseMaterial.js';
import { Exam, ExamQuestion } from '../models/exam.js';
import { LiveClass } from '../models/liveClass.js';
import { User } from '../models/user.js';
import { CourseEnrollment } from '../models/courseEnrollment.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { sequelize } from '../config/database.js';
import fs from 'fs';
import path from 'path';
import { logger } from '../utils/logger.js';
import { Op } from 'sequelize';
import { Module } from '../models/module.js';

/**
 * Get educator profile
 * @route GET /api/educator/profile
 */
const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    logger.debug(`Fetching profile for educator: ${userId}`);
    
    // Find user by ID
    const user = await User.findByPk(userId);
    
    if (!user) {
      logger.warn(`Profile fetch failed - Educator not found: ${userId}`);
      return next(new ApiError(404, 'User not found'));
    }
    
    // Send response
    sendResponse(res, 200, 'Profile retrieved successfully', {
      user: user.getProfile()
    });
  } catch (error) {
    logger.error(`Error fetching educator profile: ${error.message}`);
    next(error);
  }
};

/**
 * Update educator profile
 * @route PUT /api/educator/profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    const userId = req.user.id;
    
    // Find user by ID
    const user = await User.findByPk(userId);
    
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }
    
    // Update user fields
    if (name) user.name = name;
    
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
 * Get educator dashboard data
 * @route GET /api/educator/dashboard
 */
const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    // Get courses created by the educator
    const courses = await Course.findAll({
      where: { creatorId: userId },
      attributes: [
        'id', 
        'title', 
        'status', 
        'enrollmentCount', 
        'createdAt', 
        'publishedAt'
      ]
    });
    
    // Get pending approval items
    const pendingCourses = await Course.count({
      where: { 
        creatorId: userId,
        status: 'pending'
      }
    });
    
    const pendingMaterials = await CourseMaterial.count({
      where: { status: 'pending' },
      include: [
        {
          model: Course,
          where: { creatorId: userId }
        }
      ]
    });
    
    const pendingExams = await Exam.count({
      where: { 
        createdBy: userId,
        status: 'pending'
      }
    });
    
    const pendingLiveClasses = await LiveClass.count({
      where: { 
        createdBy: userId,
        status: 'pending'
      }
    });
    
    // Get upcoming live classes
    const now = new Date();
    const upcomingClasses = await LiveClass.findAll({
      where: {
        createdBy: userId,
        scheduledDate: { [Op.gt]: now },
        status: 'approved'
      },
      limit: 5,
      order: [['scheduledDate', 'ASC']]
    });
    
    // Calculate total enrollments
    const totalEnrollments = courses.reduce((sum, course) => {
      return sum + (course.enrollmentCount || 0);
    }, 0);
    
    // Send response
    sendResponse(res, 200, 'Dashboard data retrieved successfully', {
      coursesCount: courses.length,
      publishedCoursesCount: courses.filter(c => c.status === 'published').length,
      totalEnrollments,
      pendingApprovals: {
        courses: pendingCourses,
        materials: pendingMaterials,
        exams: pendingExams,
        liveClasses: pendingLiveClasses
      },
      upcomingClasses,
      recentCourses: courses.slice(0, 5)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new course
 * /**
/**
 * @route POST /api/educator/courses
 * @desc Create a new course (draft)
 * @access Educator
 */
const createCourse = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      title,
      description,
      price,
      duration,
      videoLink,
      level = 'beginner',
      category = 'General',
      tags = []
    } = req.body;

    const userId = req.user.id;

    // Parse duration - extract numeric value if string (e.g., "40" or "4 weeks" -> 40)
    let durationHours = duration;
    if (typeof duration === 'string') {
      // Extract first number from string
      const match = duration.match(/\d+/);
      durationHours = match ? parseInt(match[0], 10) : parseInt(duration, 10);
      if (isNaN(durationHours)) {
        return next(new ApiError(400, 'Invalid duration format. Please provide a number (hours).'));
      }
    } else {
      durationHours = parseInt(duration, 10);
      if (isNaN(durationHours)) {
        return next(new ApiError(400, 'Invalid duration format. Please provide a number (hours).'));
      }
    }

    // Handle thumbnail file
    const thumbnailPath = req.file ? path.join( req.file.filename) : null;

    const course = await Course.create(
      {
        title,
        description,
        price,
        duration: durationHours,
        thumbnail: thumbnailPath,
        videoLink,
        level,
        category,
        
        tags: tags ? JSON.stringify(tags) : null,
        creatorId: userId,
        status: 'draft'
      },
      { transaction }
    );

    await transaction.commit();

    sendResponse(res, 201, 'Course created successfully', { course });
  } catch (error) {
    await transaction.rollback();

    // Clean up uploaded thumbnail file on error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) logger.error('Failed to delete uploaded thumbnail after error:', err);
      });
    }

    next(error);
  }
};
/**
 * Delete a course
 * @route DELETE /api/educator/courses/:courseId
 */
const deleteCourse = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    // Find the course
    // const course = await Course.findOne({
    //   where: { id: courseId, creatorId: userId },
    //   transaction
    // });

    // if (!course) {
    //   await transaction.rollback();
    //   return next(new ApiError(404, 'Course not found'));
    // }

    // Delete associated enrollments
    await CourseEnrollment.destroy({
      where: { courseId },
      transaction
    });

    // Delete associated exams and questions
    const exams = await Exam.findAll({
      where: { courseId },
      transaction
    });
    for (const exam of exams) {
      await ExamQuestion.destroy({
        where: { examId: exam.id },
        transaction
      });
    }
    await Exam.destroy({
      where: { courseId },
      transaction
    });

    // Delete associated live classes
    await LiveClass.destroy({
      where: { courseId },
      transaction
    });

    // Delete associated materials and remove files
    const materials = await CourseMaterial.findAll({
      where: { courseId },
      transaction
    });
    for (const material of materials) {
      if (material.filePath && fs.existsSync(material.filePath)) {
        fs.unlinkSync(material.filePath);
      }
    }
    await CourseMaterial.destroy({
      where: { courseId },
      transaction
    });

    // Delete the course
    await Course.destroy({
      where: { id: courseId },
      transaction
    });

    await transaction.commit();

    sendResponse(res, 200, 'Course and all related content deleted successfully');
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

/**
 * Get educator's courses
 * @route GET /api/educator/courses
 */
const getCourses = async (req, res, next) => {
  try {
    const userId = req.user.id;
    // Find courses by creator ID
    const courses = await Course.findAll({
      // where: { creatorId: userId },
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
        'tags',
        'status'
      ],
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    sendResponse(res, 200, 'Courses retrieved successfully', { courses });
  } catch (error) {
    next(error);
  }
};

const getuserCourses = async (req, res, next) => {
  try {
    // if (!req.user || !req.user.id) {
    //   return next(new ApiError(401, 'Unauthorized: User not authenticated'));
    // }
    const userId = req.user.id;
    const courses = await Course.findAll({
      where: { creatorId: userId },
      order: [['createdAt', 'DESC']]
    });
    sendResponse(res, 200, 'Courses retrieved successfully', { courses });
  } catch (error) {
    next(error);
  }
}


/**
 * Get a single course
 * @route GET /api/educator/courses/:courseId
 */
const getCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;
    
    //Find course by ID and creator ID
    const course = await Course.findOne({
      where: { id: courseId },
      include: [
        { model: CourseMaterial, as: 'materials' },
        { model: Module, as: 'modules' }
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
};



/**
 * Update a course
 * @route PUT /api/educator/courses/:courseId
 */
const updateCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { title, description, price, duration, level, category, tags } = req.body;
    const userId = req.user.id;

    const course = await Course.findOne({
      where: { id: courseId}
    });

    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }

    if (course.status === 'published') {
      return next(new ApiError(400, 'Cannot update a published course'));
    }

    // Update fields only if provided
    if (title) course.title = title;
    if (description) course.description = description;
    if (price !== undefined) course.price = price;
    if (duration !== undefined) {
      // Parse duration - extract numeric value if string
      let durationHours = duration;
      if (typeof duration === 'string') {
        const match = duration.match(/\d+/);
        durationHours = match ? parseInt(match[0], 10) : parseInt(duration, 10);
        if (isNaN(durationHours)) {
          return next(new ApiError(400, 'Invalid duration format. Please provide a number (hours).'));
        }
      } else {
        durationHours = parseInt(duration, 10);
        if (isNaN(durationHours)) {
          return next(new ApiError(400, 'Invalid duration format. Please provide a number (hours).'));
        }
      }
      course.duration = durationHours;
    }
    if (level) course.level = level;
    if (category) course.category = category;
    if (tags) course.tags = tags;

    // Handle thumbnail update if file is uploaded
    if (req.file) {
      // Optional: delete old thumbnail if needed
      if (course.thumbnail && fs.existsSync(course.thumbnail)) {
        fs.unlinkSync(course.thumbnail);
      }
      course.thumbnail = `/uploads/thumbnails/${req.file.filename}`;
    }

    if (course.status === 'rejected') {
      course.status = 'draft';
      course.rejectionReason = null;
    }

    await course.save();

    sendResponse(res, 200, 'Course updated successfully', { course });
  } catch (error) {
    next(error);
  }
};

/**
 * Submit a course for approval
 * @route POST /api/educator/courses/:courseId/submit
 */
const submitCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;
    
    // Find course by ID and creator ID
    const course = await Course.findOne({
      where: { id: courseId, creatorId: userId }
    });
    
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }
    
    // Check if course is already submitted or published
    if (
      course.status !== 'draft' &&
      course.status !== 'rejected' &&
      course.status !== 'pending'
    ) {
      return next(
        new ApiError(400, `Cannot submit a course with status: ${course.status}`)
      );
    }
    
    // Update course status
    course.status = 'pending';
    
    // Save changes
    await course.save();
    
    // Send response
    sendResponse(res, 200, 'Course submitted for approval');
  } catch (error) {
    next(error);
  }
};

/**
 * Upload course material
 * @route POST /api/educator/courses/:courseId/materials
 */
const uploadMaterial = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { courseId } = req.params;
    const { title, type, description, isReadOnly, duration, order } = req.body;
    const userId = req.user.id;
    
    // Check if file was uploaded
    if (!req.file) {
      await transaction.rollback();
      return next(new ApiError(400, 'No file uploaded'));
    }
    
    // Find course by ID and creator ID
    const course = await Course.findOne({
      where: { id: courseId, creatorId: userId },
      transaction
    });
    
    if (!course) {
      await transaction.rollback();
      return next(new ApiError(404, 'Course not found'));
    }
    
    // Create material
    const material = await CourseMaterial.create(
      {
        courseId,
        title,
        type,
        description,
        filePath: req.file.path,
        isReadOnly: isReadOnly === 'true',
        duration: type === 'video' ? duration : null,
        order: order || 0,
        status: 'draft'
      },
      { transaction }
    );
    
    await transaction.commit();
    
    // Send response
    sendResponse(res, 201, 'Material uploaded successfully', { material });
  } catch (error) {
    await transaction.rollback();
    
    // Delete uploaded file if transaction failed
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) logger.error('Error deleting file:', err);
      });
    }
    
    next(error);
  }
};
/**
 * Get all materials of the educator's courses
 * @route GET /api/educator/materials
 */
const getAllMaterials = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Fetch all courses by educator
    const courses = await Course.findAll({
      where: { creatorId: userId },
      attributes: ['id', 'title']
    });

    const courseIds = courses.map(course => course.id);

    if (courseIds.length === 0) {
      return sendResponse(res, 200, 'No courses found', { materials: [] });
    }

    // Fetch materials for all these courses
    const materials = await CourseMaterial.findAll({
      where: {
        courseId: { [Op.in]: courseIds }
      },
      include: [
        {
          model: Course,
          attributes: ['title'],
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    sendResponse(res, 200, 'Course materials retrieved successfully', { materials });
  } catch (error) {
    next(error);
  }
};
/**
 * Submit material for approval
 * @route POST /api/educator/materials/:materialId/submit
 */
const submitMaterial = async (req, res, next) => {
  try {
    const { materialId } = req.params;
    const userId = req.user.id;
    
    // Find material
    const material = await CourseMaterial.findByPk(materialId, {
      include: [{ model: Course }]
    });
    
    if (!material) {
      return next(new ApiError(404, 'Material not found'));
    }
    
    // Check if user is the course creator
    if (material.Course.creatorId !== userId) {
      return next(new ApiError(403, 'Unauthorized'));
    }
    
    // Check if material is already submitted or approved
    if (material.status !== 'draft' && material.status !== 'rejected') {
      return next(
        new ApiError(400, `Cannot submit material with status: ${material.status}`)
      );
    }
    
    // Update material status
    material.status = 'pending';
    
    // Save changes
    await material.save();
    
    // Send response
    sendResponse(res, 200, 'Material submitted for approval');
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new exam
 * @route POST /api/educator/courses/:courseId/exams
 */
const createExam = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { courseId } = req.params;
    const { 
      title, 
      description, 
      duration, 
      passingScore, 
      totalMarks, 
      examType,
      isProctored,
      requiresScreenSharing,
      requiresMicrophone,
      requiresCamera,
      questions
    } = req.body;
    
    const userId = req.user.id;
    
    // Find course by ID and creator ID
    const course = await Course.findOne({
      where: { id: courseId, creatorId: userId },
      transaction
    });
    
    if (!course) {
      await transaction.rollback();
      return next(new ApiError(404, 'Course not found'));
    }
    
    // Create exam
    const exam = await Exam.create(
      {
        courseId,
        title,
        description,
        duration,
        passingScore,
        totalMarks,
        examType,
        isProctored: isProctored || false,
        requiresScreenSharing: requiresScreenSharing || false,
        requiresMicrophone: requiresMicrophone || false,
        requiresCamera: requiresCamera || false,
        createdBy: userId,
        status: 'draft'
      },
      { transaction }
    );
    
    // Create questions
    if (questions && questions.length > 0) {
      await Promise.all(
        questions.map((question, index) =>
          ExamQuestion.create(
            {
              examId: exam.id,
              questionText: question.questionText,
              questionType: question.questionType,
              options: question.options,
              correctAnswer: question.correctAnswer,
              marks: question.marks,
              order: index
            },
            { transaction }
          )
        )
      );
    }
    
    await transaction.commit();
    
    // Send response
    sendResponse(res, 201, 'Exam created successfully', { exam });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

const editexams = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    if (!req.user || !req.user.id) {
      await transaction.rollback();
      return next(new ApiError(401, 'Unauthorized: User not authenticated'));
    }
    const { examId } = req.params;
    if (!examId) {
      await transaction.rollback();
      return next(new ApiError(400, 'Missing examId parameter'));
    }
    const {
      title,
      description,
      duration,
      passingScore,
      totalMarks,
      examType,
      isProctored,
      requiresScreenSharing,
      requiresMicrophone,
      requiresCamera,
      questions
    } = req.body;
    const userId = req.user.id;
    // Find exam by ID and creator ID
    const exam = await Exam.findOne({
      where: { id: examId, createdBy: userId },
      transaction
    });
    if (!exam) {
      await transaction.rollback();
      return next(new ApiError(404, 'Exam not found'));
    }
    // Update exam fields
    if (title !== undefined) exam.title = title;
    if (description !== undefined) exam.description = description;
    if (duration !== undefined) exam.duration = duration;
    if (passingScore !== undefined) exam.passingScore = passingScore;   
    if (totalMarks !== undefined) exam.totalMarks = totalMarks;
    if (examType !== undefined) exam.examType = examType;
    exam.isProctored = isProctored || false;
    exam.requiresScreenSharing = requiresScreenSharing || false;
    exam.requiresMicrophone = requiresMicrophone || false;
    exam.requiresCamera = requiresCamera || false;
    // Save changes
    await exam.save({ transaction });
    // Update questions
    if (questions && Array.isArray(questions) && questions.length > 0) {
      // Delete existing questions
      await ExamQuestion.destroy({
        where: { examId: exam.id },
        transaction
      });
      // Create new questions
      await Promise.all(
        questions.map((question, index) =>
          ExamQuestion.create(
            {
              examId: exam.id,
              questionText: question.questionText,
              questionType: question.questionType,
              options: question.options,
              correctAnswer: question.correctAnswer,
              marks: question.marks,
              order: index
            },
            { transaction }
          )
        )
      );
    }
    await transaction.commit();
    // Send response
    sendResponse(res, 200, 'Exam updated successfully', { exam });
  } catch (error) {
    await transaction.rollback();   
    next(error);
  }
};

const getExam = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return next(new ApiError(401, 'Unauthorized: User not authenticated'));
    }
    const { examId } = req.params;
    if (!examId) {
      return next(new ApiError(400, 'Missing examId parameter'));
    }
    const userId = req.user.id;

    // Find exam by ID and creator ID
    const exam = await Exam.findOne({
      where: { id: examId, createdBy: userId },
      include: [{ model: ExamQuestion }]
    });

    if (!exam) {
      return next(new ApiError(404, 'Exam not found'));
    }

    // Send response
    sendResponse(res, 200, 'Exam retrieved successfully', { exam });
  } catch (error) {
    next(error);
  }
}

/**
 * Submit exam for approval
 * @route POST /api/educator/exams/:examId/submit
 */
const submitExam = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const userId = req.user.id;
    
    // Find exam
    const exam = await Exam.findByPk(examId, {
      include: [{ model: ExamQuestion }]
    });
    
    if (!exam) {
      return next(new ApiError(404, 'Exam not found'));
    }
    
    // Check if user is the creator
    if (exam.createdBy !== userId) {
      return next(new ApiError(403, 'Unauthorized'));
    }
    
    // Check if exam has questions
    if (!exam.ExamQuestions || exam.ExamQuestions.length === 0) {
      return next(
        new ApiError(400, 'Cannot submit an exam without questions')
      );
    }
    
    // Update exam status
    exam.status = 'pending';
    
    // Save changes
    await exam.save();
    
    // Send response
    sendResponse(res, 200, 'Exam submitted for approval');
  } catch (error) {
    next(error);
  }
};

/**
 * Schedule a live class
 * @route POST /api/educator/courses/:courseId/live-classes
 */
const scheduleLiveClass = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { title, description, scheduledDate, duration, meetingLink } = req.body;
    const userId = req.user.id;
    
    // Find course by ID and creator ID
    const course = await Course.findOne({
      where: { id: courseId, creatorId: userId }
    });
    
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }
    
    // Create live class
    const liveClass = await LiveClass.create({
      courseId,
      title,
      description,
      scheduledDate,
      duration,
      meetingLink,
      createdBy: userId,
      status: 'pending'
    });
    
    // Send response
    sendResponse(res, 201, 'Live class scheduled successfully', { liveClass });
  } catch (error) {
    next(error);
  }
};

/**
 * Get course insights
 * @route GET /api/educator/courses/:courseId/insights
 */
const getCourseInsights = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;
    
    // Find course by ID and creator ID
    const course = await Course.findOne({
      where: { id: courseId, creatorId: userId }
    });
    
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }
    
    // Get enrollment data
    const enrollments = await CourseEnrollment.findAll({
      where: { courseId },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        }
      ]
    });
    
    // Calculate average completion percentage
    const avgCompletion = enrollments.length > 0
      ? enrollments.reduce((sum, item) => sum + Number(item.completionPercentage), 0) / enrollments.length
      : 0;
    
    // Get materials
    const materials = await CourseMaterial.findAll({
      where: { courseId, status: 'approved' }
    });
    
    // Get exams
    const exams = await Exam.findAll({
      where: { courseId, status: 'approved' },
      include: [{ model: ExamAttempt }]
    });
    
    // Calculate average exam score
    let avgExamScore = 0;
    let totalAttempts = 0;
    
    exams.forEach(exam => {
      if (exam.ExamAttempts && exam.ExamAttempts.length > 0) {
        const examAttempts = exam.ExamAttempts.filter(a => a.status === 'completed');
        const examTotal = examAttempts.reduce((sum, a) => sum + a.score, 0);
        avgExamScore += examTotal;
        totalAttempts += examAttempts.length;
      }
    });
    
    if (totalAttempts > 0) {
      avgExamScore /= totalAttempts;
    }
    
    // Send response
    sendResponse(res, 200, 'Course insights retrieved successfully', {
      enrollmentCount: course.enrollmentCount,
      avgCompletionPercentage: avgCompletion,
      avgExamScore,
      materialsCount: materials.length,
      examsCount: exams.length,
      recentEnrollments: enrollments.slice(0, 5)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all exams created by the educator
 * @route GET /api/educator/exams
 */
const getAllExams = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return next(new ApiError(401, 'Unauthorized: User not authenticated'));
    }
    const userId = req.user.id;

    // Find all exams created by the user
    const exams = await Exam.findAll({
      where: { createdBy: userId },
      include: [{ model: ExamQuestion }],
      order: [['createdAt', 'DESC']]
    });

    sendResponse(res, 200, 'Exams retrieved successfully', { exams });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single exam by examId
 * @route GET /api/educator/exams/:examId
 */
const getExamById = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return next(new ApiError(401, 'Unauthorized: User not authenticated'));
    }
    const { examId } = req.params;
    if (!examId) {
      return next(new ApiError(400, 'Missing examId parameter'));
    }
    const userId = req.user.id;

    const exam = await Exam.findOne({
      where: { id: examId, createdBy: userId },
      include: [{ model: ExamQuestion }]
    });

    if (!exam) {
      return next(new ApiError(404, 'Exam not found'));
    }

    sendResponse(res, 200, 'Exam retrieved successfully', { exam });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete an exam by examId
 * @route DELETE /api/educator/exams/:examId
 */
const deleteExam = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    if (!req.user || !req.user.id) {
      await transaction.rollback();
      return next(new ApiError(401, 'Unauthorized: User not authenticated'));
    }
    const { examId } = req.params;
    if (!examId) {
      await transaction.rollback();
      return next(new ApiError(400, 'Missing examId parameter'));
    }
    const userId = req.user.id;

    // Find exam
    const exam = await Exam.findOne({
      where: { id: examId, createdBy: userId },
      transaction
    });

    if (!exam) {
      await transaction.rollback();
      return next(new ApiError(404, 'Exam not found'));
    }

    // Delete associated questions
    await ExamQuestion.destroy({
      where: { examId },
      transaction
    });

    // Delete the exam
    await Exam.destroy({
      where: { id: examId },
      transaction
    });

    await transaction.commit();
    sendResponse(res, 200, 'Exam deleted successfully');
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

/**
 * Get all scheduled live classes for an educator's course
 * @route GET /api/educator/courses/:courseId/live-classes
 */
const getScheduledLiveClasses = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    // Check if educator owns the course
    const course = await Course.findOne({ where: { id: courseId, creatorId: userId } });
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }

    const liveClasses = await LiveClass.findAll({
      where: { courseId, createdBy: userId },
      order: [['scheduledDate', 'ASC']]
    });

    sendResponse(res, 200, 'Live classes retrieved successfully', { liveClasses });
  } catch (error) {
    next(error);
  }
};

/**
 * Edit a scheduled live class
 * @route PUT /api/educator/live-classes/:classId
 */
const editLiveClass = async (req, res, next) => {
  try {
    const { classId } = req.params;
    const userId = req.user.id;
    const { title, description, scheduledDate, duration, meetingLink } = req.body;

    const liveClass = await LiveClass.findOne({
      where: { id: classId, createdBy: userId }
    });

    if (!liveClass) {
      return next(new ApiError(404, 'Live class not found'));
    }

    if (title !== undefined) liveClass.title = title;
    if (description !== undefined) liveClass.description = description;
    if (scheduledDate !== undefined) liveClass.scheduledDate = scheduledDate;
    if (duration !== undefined) liveClass.duration = duration;
    if (meetingLink !== undefined) liveClass.meetingLink = meetingLink;

    // If class was rejected, reset status to draft
    if (liveClass.status === 'rejected') {
      liveClass.status = 'draft';
      liveClass.rejectionReason = null;
    }

    await liveClass.save();

    sendResponse(res, 200, 'Live class updated successfully', { liveClass });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a scheduled live class
 * @route DELETE /api/educator/live-classes/:classId
 */
const deleteLiveClass = async (req, res, next) => {
  try {
    const { classId } = req.params;
    const userId = req.user.id;

    const liveClass = await LiveClass.findOne({
      where: { id: classId, createdBy: userId }
    });

    if (!liveClass) {
      return next(new ApiError(404, 'Live class not found'));
    }

    await liveClass.destroy();

    sendResponse(res, 200, 'Live class deleted successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new module
 * @route POST /api/educator/courses/:courseId/modules
 */
const createModule = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { title, videoLink, order, description } = req.body;
    const userId = req.user.id;

    // Check if course exists and belongs to educator
    const course = await Course.findOne({ where: { id: courseId, creatorId: userId } });
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }

    const module = await Module.create({
      courseId,
      title,
      videoLink,
      order,
      description,
      status: 'draft'
    });

    sendResponse(res, 201, 'Module created successfully', { module });
  } catch (error) {
    next(error);
  }
};

/**
 * Submit a module for approval
 * @route POST /api/educator/modules/:moduleId/submit
 */
const submitModule = async (req, res, next) => {
  try {
    const { moduleId } = req.params;
    const userId = req.user.id;

    const module = await Module.findByPk(moduleId, {
      include: [{ model: Course }]
    });

    if (!module) {
      return next(new ApiError(404, 'Module not found'));
    }

    if (module.Course.creatorId !== userId) {
      return next(new ApiError(403, 'Unauthorized'));
    }

    if (module.status !== 'draft' && module.status !== 'rejected') {
      return next(new ApiError(400, `Cannot submit module with status: ${module.status}`));
    }

    module.status = 'pending';
    await module.save();

    sendResponse(res, 200, 'Module submitted for approval');
  } catch (error) {
    next(error);
  }
};

/**
 * Edit a module
 * @route PUT /api/educator/modules/:moduleId
 */
const editModule = async (req, res, next) => {
  try {
    const { moduleId } = req.params;
    const { title, videoLink, order, description } = req.body;
    const userId = req.user.id;

    const module = await Module.findByPk(moduleId, {
      include: [{ model: Course }]
    });

    if (!module) {
      return next(new ApiError(404, 'Module not found'));
    }

    if (module.Course.creatorId !== userId) {
      return next(new ApiError(403, 'Unauthorized'));
    }

    if (title !== undefined) module.title = title;
    if (videoLink !== undefined) module.videoLink = videoLink;
    if (order !== undefined) module.order = order;
    if (description !== undefined) module.description = description;

    // If module was rejected, reset status to draft
    if (module.status === 'rejected') {
      module.status = 'draft';
      module.rejectionReason = null;
    }

    await module.save();

    sendResponse(res, 200, 'Module updated successfully', { module });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a module
 * @route DELETE /api/educator/modules/:moduleId
 */
const deleteModule = async (req, res, next) => {
  try {
    const { moduleId } = req.params;
    const userId = req.user.id;

    const module = await Module.findByPk(moduleId, {
      include: [{ model: Course }]
    });

    if (!module) {
      return next(new ApiError(404, 'Module not found'));
    }

    if (module.Course.creatorId !== userId) {
      return next(new ApiError(403, 'Unauthorized'));
    }

    await module.destroy();

    sendResponse(res, 200, 'Module deleted successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get all modules for a course
 * @route GET /api/educator/courses/:courseId/modules
 */
const getModules = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    // Check if course exists and belongs to educator
    const course = await Course.findOne({ where: { id: courseId, creatorId: userId } });
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }

    const modules = await Module.findAll({
      where: { courseId },
      order: [['order', 'ASC']]
    });

    sendResponse(res, 200, 'Modules retrieved successfully', { modules });
  } catch (error) {
    next(error);
  }
};

/**
 * View scores of all students for a specific exam
 * @route GET /api/educator/exams/:examId/scores
 */
const viewExamScores = async (req, res, next) => {
  try {
    const { examId } = req.params;
    const userId = req.user.id;

    // Find the exam and ensure educator is the creator
    const exam = await Exam.findOne({
      where: { id: examId, createdBy: userId },
    });

    if (!exam) {
      return next(new ApiError(404, 'Exam not found or unauthorized'));
    }

    // Get all completed attempts with student info
    const attempts = await exam.getExamAttempts({
      where: { status: 'completed' },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    // Format response
    const scores = attempts.map(attempt => ({
      attemptId: attempt.id,
      student: attempt.User,
      score: attempt.score,
      totalMarks: exam.totalMarks,
      passed: attempt.score >= exam.passingScore,
      submittedAt: attempt.endTime,
      answers: attempt.answers,
    }));

    sendResponse(res, 200, 'Exam scores retrieved successfully', { scores });
  } catch (error) {
    next(error);
  }
};

export {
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
  deleteCourse ,
  getAllMaterials,
  getuserCourses,
  getExam,
  getAllExams,
  editexams,
  getExamById,
  deleteExam,
  getScheduledLiveClasses,
  editLiveClass,
  deleteLiveClass,
  createModule,
  submitModule,
  editModule,
  deleteModule,
  getModules,
  viewExamScores
};
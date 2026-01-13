import { CourseEnrollment } from '../models/courseEnrollment.js';
import { Course } from '../models/course.js';
import { User } from '../models/user.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { logger } from '../utils/logger.js';
import { randomBytes } from 'crypto';

/**
 * Generate certificate verification code
 */
const generateVerificationCode = (enrollmentId) => {
  // Use enrollment ID + random bytes for uniqueness
  const randomPart = randomBytes(4).toString('hex').toUpperCase();
  const idPart = enrollmentId.replace(/-/g, '').substring(0, 8).toUpperCase();
  return `CERT-${idPart}-${randomPart}`;
};

/**
 * Issue certificate for completed course
 * @param {string} enrollmentId - Enrollment ID
 * @param {string} userId - User ID
 * @param {string} courseId - Course ID
 */
const issueCertificate = async (enrollmentId, userId, courseId) => {
  try {
    const enrollment = await CourseEnrollment.findOne({
      where: { id: enrollmentId, userId, courseId }
    });

    if (!enrollment) {
      logger.error(`Enrollment not found: ${enrollmentId}`);
      return;
    }

    // Check if certificate already issued
    if (enrollment.certificateIssued) {
      logger.info(`Certificate already issued for enrollment: ${enrollmentId}`);
      return;
    }

    // Generate verification code
    let verificationCode = generateVerificationCode(enrollment.id);
    
    // Ensure uniqueness
    let existing = await CourseEnrollment.findOne({
      where: { certificateVerificationCode: verificationCode }
    });
    
    while (existing) {
      verificationCode = generateVerificationCode(enrollment.id);
      existing = await CourseEnrollment.findOne({
        where: { certificateVerificationCode: verificationCode }
      });
    }

    // Issue certificate
    enrollment.certificateIssued = true;
    enrollment.certificateIssuedAt = new Date();
    enrollment.certificateVerificationCode = verificationCode;
    
    await enrollment.save();
    
    logger.info(`Certificate issued for enrollment: ${enrollmentId}, code: ${verificationCode}`);
  } catch (error) {
    logger.error(`Error issuing certificate: ${error.message}`);
    throw error;
  }
};

/**
 * Get student certificates
 * @route GET /api/student/certificates
 */
const getCertificates = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get all completed enrollments with certificates
    const enrollments = await CourseEnrollment.findAll({
      where: {
        userId,
        certificateIssued: true
      },
      include: [
        {
          model: Course,
          as: 'course',
          attributes: ['id', 'title', 'description', 'category', 'level']
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['certificateIssuedAt', 'DESC']]
    });

    // Format certificates for response
    const certificates = enrollments
      .filter(enrollment => enrollment.course && enrollment.user) // Filter out any with missing relations
      .map(enrollment => ({
        id: enrollment.id,
        courseId: enrollment.courseId,
        courseName: enrollment.course.title,
        studentId: enrollment.userId,
        studentName: enrollment.user.name,
        completionDate: enrollment.certificateIssuedAt ? enrollment.certificateIssuedAt.toISOString() : new Date().toISOString(),
        verificationId: enrollment.certificateVerificationCode || enrollment.id
      }));

    sendResponse(res, 200, 'Certificates retrieved successfully', {
      certificates
    });
  } catch (error) {
    logger.error(`Error fetching certificates: ${error.message}`);
    next(error);
  }
};

/**
 * Get certificate by verification code (public)
 * @route GET /api/certificates/verify/:code
 */
const verifyCertificate = async (req, res, next) => {
  try {
    const { code } = req.params;

    const enrollment = await CourseEnrollment.findOne({
      where: {
        certificateVerificationCode: code,
        certificateIssued: true
      },
      include: [
        {
          model: Course,
          as: 'course',
          attributes: ['id', 'title', 'description', 'category', 'level']
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    if (!enrollment) {
      return next(new ApiError(404, 'Certificate not found or invalid verification code'));
    }

    const certificate = {
      id: enrollment.id,
      courseId: enrollment.courseId,
      courseName: enrollment.course?.title || 'Unknown Course',
      studentId: enrollment.userId,
      studentName: enrollment.user?.name || 'Unknown Student',
      completionDate: enrollment.certificateIssuedAt,
      verificationId: enrollment.certificateVerificationCode,
      isValid: true
    };

    sendResponse(res, 200, 'Certificate verified successfully', {
      certificate
    });
  } catch (error) {
    logger.error(`Error verifying certificate: ${error.message}`);
    next(error);
  }
};

export { getCertificates, verifyCertificate, issueCertificate };

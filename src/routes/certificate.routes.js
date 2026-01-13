import express from 'express';
import { getCertificates, verifyCertificate } from '../controllers/certificate.controller.js';
import { authenticate, restrictTo } from '../middleware/auth.js';

const router = express.Router();

// Get student certificates (authenticated)
router.get('/student/certificates', authenticate, restrictTo('student', 'admin'), getCertificates);

// Verify certificate (public)
router.get('/verify/:code', verifyCertificate);

export default router;

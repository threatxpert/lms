import express from 'express';
import { register, login, getCurrentUser, updatePassword, updateUser, logout } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', authenticate, getCurrentUser);
router.put('/update-password', authenticate, updatePassword);
router.put('/update', authenticate, updateUser);
router.post('/logout', authenticate, logout);

export default router;
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { randomBytes } from 'crypto';
import {
  uploadEbook,
  getMyEbooks,
  updateEbook,
  deleteEbook,
  submitEbook
} from '../controllers/ebook.controller.js';
import { authenticate, restrictTo } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication and educator restriction
router.use(authenticate);
router.use(restrictTo('educator', 'admin'));

// Ensure uploads directory exists
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer storage for ebooks
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = randomBytes(16).toString('hex') + path.extname(file.originalname);
    cb(null, 'ebook-' + uniqueName);
  }
});

// Allowed MIME types for ebooks
const allowedMimeTypes = [
  'application/pdf',
  'application/epub+zip',
  'application/x-epub+zip'
];

// File filter
const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file format. Only PDF and ePub files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 } // 100MB limit
});

// Routes
router.post('/', upload.single('file'), uploadEbook);
router.get('/', getMyEbooks);
router.put('/:id', upload.fields([{ name: 'coverImage', maxCount: 1 }]), updateEbook);
router.delete('/:id', deleteEbook);
router.post('/:id/submit', submitEbook);

export default router;

import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { randomBytes } from 'crypto';
import {
  getEbooks,
  getEbook
} from '../controllers/ebook.controller.js';

const router = express.Router();

// Public routes
router.get('/', getEbooks);
router.get('/:id', getEbook);

export default router;

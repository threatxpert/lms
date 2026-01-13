import { Ebook } from '../models/ebook.js';
import { User } from '../models/user.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { logger } from '../utils/logger.js';
import { sequelize } from '../config/database.js';
import fs from 'fs';
import path from 'path';
import { Op } from 'sequelize';

/**
 * Upload a new ebook
 * @route POST /api/ebooks
 */
const uploadEbook = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { title, author, description, price, category, tags } = req.body;
    const userId = req.user.id;
    
    // Check if file was uploaded
    if (!req.file) {
      await transaction.rollback();
      return next(new ApiError(400, 'No file uploaded'));
    }
    
    // Create ebook
    const ebook = await Ebook.create(
      {
        title,
        author: author || null,
        description: description || null,
        filePath: req.file.path,
        coverImage: null, // Can be added later
        price: price ? parseFloat(price) : 0,
        category: category || null,
        tags: tags ? (typeof tags === 'string' ? JSON.parse(tags) : tags) : null,
        status: 'draft',
        uploadedBy: userId
      },
      { transaction }
    );
    
    await transaction.commit();
    
    sendResponse(res, 201, 'Ebook uploaded successfully', { ebook });
  } catch (error) {
    await transaction.rollback();
    
    // Delete uploaded file if transaction failed
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) logger.error('Error deleting file:', err);
      });
    }
    
    logger.error('Ebook upload error:', error);
    next(error);
  }
};

/**
 * Get all ebooks (public - only published)
 * @route GET /api/ebooks
 */
const getEbooks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', category = '' } = req.query;
    const offset = (page - 1) * limit;

    const whereClause = {
      status: 'published'
    };

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { author: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (category) {
      whereClause.category = category;
    }

    const { count, rows: ebooks } = await Ebook.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / parseInt(limit));

    sendResponse(res, 200, 'Ebooks retrieved successfully', {
      ebooks,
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
 * Get a single ebook (public - only published)
 * @route GET /api/ebooks/:id
 */
const getEbook = async (req, res, next) => {
  try {
    const { id } = req.params;

    const ebook = await Ebook.findOne({
      where: { id, status: 'published' },
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    if (!ebook) {
      return next(new ApiError(404, 'Ebook not found'));
    }

    sendResponse(res, 200, 'Ebook retrieved successfully', { ebook });
  } catch (error) {
    next(error);
  }
};

/**
 * Get educator's ebooks (all statuses)
 * @route GET /api/educator/ebooks
 */
const getMyEbooks = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const ebooks = await Ebook.findAll({
      where: { uploadedBy: userId },
      order: [['createdAt', 'DESC']]
    });

    sendResponse(res, 200, 'Ebooks retrieved successfully', { ebooks });
  } catch (error) {
    next(error);
  }
};

/**
 * Update an ebook
 * @route PUT /api/educator/ebooks/:id
 */
const updateEbook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, author, description, price, category, tags } = req.body;
    const userId = req.user.id;

    const ebook = await Ebook.findOne({
      where: { id, uploadedBy: userId }
    });

    if (!ebook) {
      return next(new ApiError(404, 'Ebook not found'));
    }

    if (ebook.status === 'published') {
      return next(new ApiError(400, 'Cannot update a published ebook'));
    }

    // Update fields
    if (title) ebook.title = title;
    if (author !== undefined) ebook.author = author;
    if (description !== undefined) ebook.description = description;
    if (price !== undefined) ebook.price = parseFloat(price);
    if (category !== undefined) ebook.category = category;
    if (tags !== undefined) {
      ebook.tags = typeof tags === 'string' ? JSON.parse(tags) : tags;
    }

    // Handle cover image update if file is uploaded
    if (req.file && req.file.fieldname === 'coverImage') {
      // Delete old cover image if exists
      if (ebook.coverImage && fs.existsSync(ebook.coverImage)) {
        fs.unlinkSync(ebook.coverImage);
      }
      ebook.coverImage = req.file.path;
    }

    if (ebook.status === 'rejected') {
      ebook.status = 'draft';
    }

    await ebook.save();

    sendResponse(res, 200, 'Ebook updated successfully', { ebook });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete an ebook
 * @route DELETE /api/educator/ebooks/:id
 */
const deleteEbook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const ebook = await Ebook.findOne({
      where: { id, uploadedBy: userId }
    });

    if (!ebook) {
      return next(new ApiError(404, 'Ebook not found'));
    }

    // Delete files
    if (ebook.filePath && fs.existsSync(ebook.filePath)) {
      fs.unlinkSync(ebook.filePath);
    }
    if (ebook.coverImage && fs.existsSync(ebook.coverImage)) {
      fs.unlinkSync(ebook.coverImage);
    }

    await ebook.destroy();

    sendResponse(res, 200, 'Ebook deleted successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Submit ebook for approval
 * @route POST /api/educator/ebooks/:id/submit
 */
const submitEbook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const ebook = await Ebook.findOne({
      where: { id, uploadedBy: userId }
    });

    if (!ebook) {
      return next(new ApiError(404, 'Ebook not found'));
    }

    if (ebook.status !== 'draft' && ebook.status !== 'rejected') {
      return next(
        new ApiError(400, `Cannot submit ebook with status: ${ebook.status}`)
      );
    }

    ebook.status = 'pending';
    await ebook.save();

    sendResponse(res, 200, 'Ebook submitted for approval successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get pending ebooks (admin)
 * @route GET /api/admin/pending-ebooks
 */
const getPendingEbooks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const offset = (pageNum - 1) * limitNum;

    const { count, rows: ebooks } = await Ebook.findAndCountAll({
      where: { status: 'pending' },
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email', 'role']
        }
      ],
      limit: limitNum,
      offset: offset,
      order: [['createdAt', 'DESC']]
    });

    const totalPages = Math.ceil(count / limitNum);

    sendResponse(res, 200, 'Pending ebooks retrieved successfully', {
      ebooks,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: pageNum,
        itemsPerPage: limitNum
      }
    });
  } catch (error) {
    logger.error('getPendingEbooks error:', error);
    next(error);
  }
};

/**
 * Review/approve/reject ebook (admin)
 * @route PUT /api/admin/ebooks/:id/review
 */
const reviewEbook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { approved, rejectionReason } = req.body;
    const adminId = req.user.id;

    const ebook = await Ebook.findOne({
      where: { id, status: 'pending' }
    });

    if (!ebook) {
      return next(new ApiError(404, 'Pending ebook not found'));
    }

    if (approved) {
      ebook.status = 'published';
      ebook.approvedBy = adminId;
      ebook.publishedAt = new Date();
      ebook.rejectionReason = null;
    } else {
      ebook.status = 'rejected';
      ebook.rejectionReason = rejectionReason || 'Ebook rejected by admin';
    }

    await ebook.save();

    sendResponse(
      res,
      200,
      `Ebook ${approved ? 'approved' : 'rejected'} successfully`
    );
  } catch (error) {
    next(error);
  }
};

export {
  uploadEbook,
  getEbooks,
  getEbook,
  getMyEbooks,
  updateEbook,
  deleteEbook,
  submitEbook,
  getPendingEbooks,
  reviewEbook
};

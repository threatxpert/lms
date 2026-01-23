import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import multer from 'multer';
import path from 'path';
import { rateLimit } from 'express-rate-limit';
import { sequelize } from './config/database.js';
import { logger } from './utils/logger.js';
import { errorHandler } from './middleware/errorHandler.js';

// Import models to ensure they're registered with Sequelize
import './models/user.js';
import './models/course.js';
import './models/courseMaterial.js';
import './models/exam.js';
import './models/module.js';
import './models/liveClass.js';
import './models/ebook.js';
import './models/courseEnrollment.js';
import './models/cart.js';
import './models/order.js';

// Import routes
import authRoutes from './routes/auth.routes.js';
import studentRoutes from './routes/student.routes.js';
import educatorRoutes from './routes/educator.routes.js';
import adminRoutes from './routes/admin.routes.js';
import courseRoutes from './routes/course.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import ebookRoutes from './routes/ebook.routes.js';
import educatorEbookRoutes from './routes/educatorEbook.routes.js';

// Initialize environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5003;

// Apply CORS middleware FIRST
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Specific origin required when credentials: true
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Authorization']
}));

// Apply security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// Logging middleware
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// Rate limiter
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 100,
//   message: { success: false, message: 'Too many requests, please slow down.' },
//   standardHeaders: true,
//   legacyHeaders: false,
// });
// app.use('/api', limiter);

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.message.includes('Invalid file format')) {
    return res.status(400).json({ success: false, message: err.message });
  }
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads'), {
  setHeaders: (res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Content-Security-Policy', "default-src *; img-src * data: blob:;");
  }
}));

// Setup routes (more specific routes first)
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/educator/ebooks', educatorEbookRoutes); // Register before /api/educator
app.use('/api/educator', educatorRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/ebooks', ebookRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Threat Accardme LMS API' });
});
app.get('/test', (req, res) => {
  res.json({ message: 'This is a test endpoint' });
});

// Error handling middleware
app.use(errorHandler);

// Start the server
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    logger.info('Database connection has been established successfully.');
    
    // Sync database models (in development)
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      logger.info('Database models synchronized.');
    }
    
    // Start listening
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
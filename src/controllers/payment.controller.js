import Stripe from 'stripe';
import { Order, OrderItem } from '../models/order.js';
import { CartItem } from '../models/cart.js';
import { Course } from '../models/course.js';
import { CourseEnrollment } from '../models/courseEnrollment.js';
import { User } from '../models/user.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { sequelize } from '../config/database.js';
import { logger } from '../utils/logger.js';

// Initialize Stripe with secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Create a checkout session for cart items
 * @route POST /api/payments/checkout
 */
const createCheckoutSession = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  
  try {
    const userId = req.user.id;
    
    // Get cart items with course details
    const cartItems = await CartItem.findAll({
      where: { userId },
      include: [{ model: Course }],
      transaction
    });
    
    if (cartItems.length === 0) {
      await transaction.rollback();
      return next(new ApiError(400, 'Your cart is empty'));
    }
    
    // Check if user is already enrolled in any of the courses
    for (const item of cartItems) {
      const enrollment = await CourseEnrollment.findOne({
        where: { userId, courseId: item.courseId },
        transaction
      });
      
      if (enrollment) {
        await transaction.rollback();
        return next(
          new ApiError(400, `You are already enrolled in ${item.Course.title}`)
        );
      }
    }
    
    // Calculate total amount
    const totalAmount = cartItems.reduce((sum, item) => {
      return sum + Number(item.Course.price);
    }, 0);
    
    // Create order
    const order = await Order.create(
      {
        userId,
        totalAmount,
        status: 'pending'
      },
      { transaction }
    );
    
    // Create order items
    await Promise.all(
      cartItems.map(item =>
        OrderItem.create(
          {
            orderId: order.id,
            courseId: item.courseId,
            price: item.Course.price,
            courseName: item.Course.title
          },
          { transaction }
        )
      )
    );
    
    // Create line items for Stripe
    const lineItems = cartItems.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.Course.title,
          description: item.Course.description.substring(0, 100)
        },
        unit_amount: Math.round(item.Course.price * 100) // Stripe uses cents
      },
      quantity: 1
    }));
    
    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/cart`,
      metadata: {
        orderId: order.id
      }
    });
    
    // Update order with payment ID
    order.paymentId = session.id;
    await order.save({ transaction });
    
    await transaction.commit();
    
    // Send response
    sendResponse(res, 200, 'Checkout session created', {
      sessionId: session.id,
      url: session.url
    });
  } catch (error) {
    await transaction.rollback();
    logger.error('Payment processing error:', error);
    next(error);
  }
};

/**
 * Handle Stripe webhook events
 * @route POST /api/payments/webhook
 */
const handleWebhook = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  
  try {
    const sig = req.headers['stripe-signature'];
    
    let event;
    
    // Verify webhook signature
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      await transaction.rollback();
      logger.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    
    // Handle checkout.session.completed event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      
      // Get order ID from metadata
      const orderId = session.metadata.orderId;
      
      // Find order
      const order = await Order.findByPk(orderId, {
        include: [{ model: OrderItem }],
        transaction
      });
      
      if (!order) {
        await transaction.rollback();
        logger.error(`Order not found: ${orderId}`);
        return res.status(400).send('Order not found');
      }
      
      // Update order status
      order.status = 'completed';
      order.paymentMethod = 'stripe';
      order.paymentDetails = session;
      await order.save({ transaction });
      
      // Find user
      const user = await User.findByPk(order.userId, { transaction });
      
      // Enroll user in courses
      for (const item of order.OrderItems) {
        await CourseEnrollment.create(
          {
            userId: order.userId,
            courseId: item.courseId,
            enrollmentDate: new Date()
          },
          { transaction }
        );
        
        // Update course enrollment count
        await Course.increment('enrollmentCount', {
          by: 1,
          where: { id: item.courseId },
          transaction
        });
      }
      
      // Empty user's cart
      await CartItem.destroy({
        where: { userId: order.userId },
        transaction
      });
      
      // TODO: Send confirmation email to user
      logger.info(`Payment successful for order ${orderId} by user ${user.email}`);
    }
    
    await transaction.commit();
    
    // Send response
    res.status(200).send({ received: true });
  } catch (error) {
    await transaction.rollback();
    logger.error('Webhook processing error:', error);
    next(error);
  }
};

/**
 * Verify payment status
 * @route GET /api/payments/verify/:sessionId
 */
const verifyPayment = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    
    // Retrieve session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    
    if (!session) {
      return next(new ApiError(404, 'Payment session not found'));
    }
    
    // Find order by payment ID
    const order = await Order.findOne({
      where: { paymentId: sessionId },
      include: [{ model: OrderItem }]
    });
    
    if (!order) {
      return next(new ApiError(404, 'Order not found'));
    }
    
    // Check if user is authorized to view this order
    if (order.userId !== req.user.id) {
      return next(new ApiError(403, 'Unauthorized'));
    }
    
    // Get enrolled courses from order
    const courseIds = order.OrderItems.map(item => item.courseId);
    const courses = await Course.findAll({
      where: { id: courseIds }
    });
    
    // Send response
    sendResponse(res, 200, 'Payment verified', {
      paymentStatus: session.payment_status,
      orderStatus: order.status,
      orderTotal: order.totalAmount,
      courses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get payment history
 * @route GET /api/payments/history
 */
const getPaymentHistory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    // Find user's orders
    const orders = await Order.findAll({
      where: { userId },
      include: [{ model: OrderItem }],
      order: [['createdAt', 'DESC']]
    });
    
    // Send response
    sendResponse(res, 200, 'Payment history retrieved', { orders });
  } catch (error) {
    next(error);
  }
};

export {
  createCheckoutSession,
  handleWebhook,
  verifyPayment,
  getPaymentHistory
};
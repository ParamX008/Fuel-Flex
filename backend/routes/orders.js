const express = require('express');
const {
  createOrder,
  getMyOrders,
  getOrder,
  getOrderByNumber,
  updateOrderStatus,
  getAllOrders,
  cancelOrder
} = require('../controllers/orderController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Validation middleware
const orderValidation = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('Order must contain at least one item'),
  body('items.*.productId')
    .isMongoId()
    .withMessage('Valid product ID is required'),
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
  body('billingAddress.fullName')
    .trim()
    .notEmpty()
    .withMessage('Billing address full name is required'),
  body('billingAddress.addressLine1')
    .trim()
    .notEmpty()
    .withMessage('Billing address line 1 is required'),
  body('billingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('Billing address city is required'),
  body('billingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('Billing address state is required'),
  body('billingAddress.postalCode')
    .trim()
    .notEmpty()
    .withMessage('Billing address postal code is required'),
  body('shippingAddress.fullName')
    .trim()
    .notEmpty()
    .withMessage('Shipping address full name is required'),
  body('shippingAddress.addressLine1')
    .trim()
    .notEmpty()
    .withMessage('Shipping address line 1 is required'),
  body('shippingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('Shipping address city is required'),
  body('shippingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('Shipping address state is required'),
  body('shippingAddress.postalCode')
    .trim()
    .notEmpty()
    .withMessage('Shipping address postal code is required'),
  body('paymentMethod')
    .isIn(['card', 'upi', 'netbanking', 'cod'])
    .withMessage('Payment method must be card, upi, netbanking, or cod'),
  body('customerEmail')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid customer email is required'),
  body('customerPhone')
    .trim()
    .notEmpty()
    .withMessage('Customer phone is required')
];

const statusUpdateValidation = [
  body('status')
    .isIn(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status')
];

// Public routes
router.get('/track/:orderNumber', getOrderByNumber);

// Protected routes (user must be authenticated)
router.get('/', protect, getMyOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/cancel', protect, cancelOrder);

// Public/Protected routes (optional auth for guest orders)
router.post('/', optionalAuth, orderValidation, createOrder);

// Admin routes
router.get('/admin/all', protect, authorize('admin'), getAllOrders);
router.put('/:id/status', protect, authorize('admin'), statusUpdateValidation, updateOrderStatus);

module.exports = router;
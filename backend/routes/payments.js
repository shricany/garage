const express = require('express');
const Razorpay = require('razorpay');
const Payment = require('../models/Payment');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

const razorpay = process.env.RAZORPAY_KEY_ID ? new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
}) : null;

// Create payment order
router.post('/create-order', authenticateToken, async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(500).json({ message: 'Payment gateway not configured' });
    }
    
    const { amount, bookingId } = req.body;
    
    const options = {
      amount: amount * 100, // amount in paise
      currency: 'INR',
      receipt: `booking_${bookingId}`,
    };

    const order = await razorpay.orders.create(options);
    
    // Save payment record
    const payment = new Payment({
      bookingId,
      razorpayOrderId: order.id,
      amount,
      status: 'pending'
    });
    
    await payment.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Verify payment
router.post('/verify', authenticateToken, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    
    // Update payment status
    await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: 'completed'
      }
    );

    res.json({ message: 'Payment verified successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
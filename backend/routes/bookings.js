const express = require('express');
const Booking = require('../models/Booking');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Create booking
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { garageId, serviceIds, bookingDate, timeSlot, vehicleType, notes } = req.body;
    
    const booking = new Booking({
      userId: req.user.userId,
      garageId,
      serviceIds,
      bookingDate,
      timeSlot,
      vehicleType,
      notes,
      status: 'pending'
    });
    
    await booking.save();

    res.status(201).json({ bookingId: booking._id, message: 'Booking created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user bookings
router.get('/user', authenticateToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.userId })
      .populate('garageId', 'name address')
      .populate('serviceIds', 'name price')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update booking status
router.patch('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    
    await Booking.findByIdAndUpdate(req.params.id, { status });
    res.json({ message: 'Booking status updated' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get garage owner bookings
router.get('/garage/:garageId', authenticateToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ garageId: req.params.garageId })
      .populate('userId', 'name phone email')
      .populate('serviceIds', 'name price')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
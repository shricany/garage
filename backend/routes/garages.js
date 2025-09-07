const express = require('express');
const Garage = require('../models/Garage');
const Service = require('../models/Service');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Get garages by city/state
router.get('/search', async (req, res) => {
  try {
    const { city, state, pincode } = req.query;
    
    let query = { isActive: true };
    
    if (city) query.city = new RegExp(city, 'i');
    if (state) query.state = state;
    if (pincode) query.pincode = pincode;
    
    const garages = await Garage.find(query).populate('ownerId', 'name');
    res.json(garages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get garage details
router.get('/:id', async (req, res) => {
  try {
    console.log('Getting garage details for ID:', req.params.id);
    
    // Validate ObjectId format
    if (!req.params.id || req.params.id === 'undefined') {
      return res.status(400).json({ message: 'Invalid garage ID' });
    }
    
    const garage = await Garage.findById(req.params.id).populate('ownerId', 'name');
    
    if (!garage) {
      return res.status(404).json({ message: 'Garage not found' });
    }

    // Get services
    const services = await Service.find({ garageId: req.params.id, isActive: true });
    
    const result = { ...garage.toObject(), services };
    console.log('Returning garage data:', result);
    res.json(result);
  } catch (error) {
    console.error('Garage details error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add service (garage owner only)
router.post('/:garageId/services', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, vehicleTypes } = req.body;
    
    const service = new Service({
      garageId: req.params.garageId,
      name,
      description,
      price,
      vehicleTypes
    });
    
    await service.save();
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete service (garage owner only)
router.delete('/:garageId/services/:serviceId', authenticateToken, async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.serviceId);
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create garage (garage owner only)
router.post('/create', authenticateToken, async (req, res) => {
  try {
    const { name, description, address, city, state, pincode, phone, is24x7 } = req.body;
    
    const garage = new Garage({
      ownerId: req.user.userId,
      name,
      description,
      address,
      city,
      state,
      pincode,
      phone,
      is24x7,
      isActive: true
    });
    
    await garage.save();
    res.status(201).json(garage);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get garages by owner
router.get('/owner/my-garages', authenticateToken, async (req, res) => {
  try {
    console.log('Looking for garages with ownerId:', req.user.userId);
    const garages = await Garage.find({ ownerId: req.user.userId }).populate('ownerId', 'name');
    console.log('Found garages:', garages);
    res.json(garages);
  } catch (error) {
    console.error('Error finding garages:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
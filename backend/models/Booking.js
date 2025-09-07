const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  garageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Garage', required: true },
  serviceIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
  bookingDate: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  vehicleType: { type: String, enum: ['car', 'bike'], required: true },
  notes: String,
  status: { 
    type: String, 
    enum: ['pending', 'accepted', 'in_service', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  totalAmount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
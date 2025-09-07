const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  garageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Garage', required: true },
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  durationMinutes: { type: Number, default: 60 },
  vehicleTypes: [{ type: String, enum: ['car', 'bike'] }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
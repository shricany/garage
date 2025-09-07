const mongoose = require('mongoose');

const garageSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: String,
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true },
  phone: String,
  openingHours: mongoose.Schema.Types.Mixed,
  is24x7: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  images: [String]
}, { timestamps: true });

garageSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Garage', garageSchema);
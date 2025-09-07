const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  city: String,
  state: String,
  pincode: String,
  userType: { type: String, enum: ['customer', 'garage_owner'], default: 'customer' },
  googleId: String
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
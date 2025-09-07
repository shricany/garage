const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Garage = require('./models/Garage');

dotenv.config();

const fixOwnership = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Find the garage owner user
    const owner = await User.findOne({ email: 'owner@garage.com' });
    console.log('Found owner:', owner);
    
    // Update garage to use current owner ID
    const result = await Garage.updateMany({}, { ownerId: owner._id });
    console.log('Updated garages:', result);
    
    console.log('Ownership fixed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

fixOwnership();
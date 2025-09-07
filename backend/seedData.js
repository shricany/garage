const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Garage = require('./models/Garage');
const Service = require('./models/Service');
const Booking = require('./models/Booking');

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Clear existing data
    await User.deleteMany({});
    await Garage.deleteMany({});
    await Service.deleteMany({});
    await Booking.deleteMany({});
    
    // Create users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const customer = new User({
      name: 'John Doe',
      email: 'john@example.com',
      password: hashedPassword,
      phone: '9876543210',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      userType: 'customer'
    });
    
    const owner = new User({
      name: 'Garage Owner',
      email: 'owner@garage.com',
      password: hashedPassword,
      phone: '9876543211',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      userType: 'garage_owner'
    });
    
    await customer.save();
    await owner.save();
    
    // Create garage
    const garage = new Garage({
      ownerId: owner._id,
      name: 'Quick Fix Garage',
      description: 'Professional car and bike servicing',
      address: '123 Main St, Delhi',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      phone: '9876543212',
      is24x7: false,
      isActive: true
    });
    
    await garage.save();
    
    // Create services
    const services = [
      {
        garageId: garage._id,
        name: 'Oil Change',
        description: 'Complete engine oil change',
        price: 500,
        vehicleTypes: ['car', 'bike']
      },
      {
        garageId: garage._id,
        name: 'Tire Repair',
        description: 'Puncture repair and tire replacement',
        price: 200,
        vehicleTypes: ['car', 'bike']
      },
      {
        garageId: garage._id,
        name: 'Full Service',
        description: 'Complete vehicle checkup and service',
        price: 1500,
        vehicleTypes: ['car', 'bike']
      }
    ];
    
    await Service.insertMany(services);
    
    // Create additional customers for testing
    const customer2 = new User({
      name: 'Alice Smith',
      email: 'alice@example.com',
      password: hashedPassword,
      phone: '9876543220',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      userType: 'customer'
    });
    
    const customer3 = new User({
      name: 'Bob Johnson',
      email: 'bob@example.com',
      password: hashedPassword,
      phone: '9876543230',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      userType: 'customer'
    });
    
    await customer2.save();
    await customer3.save();
    
    // Create sample bookings with different statuses
    const bookings = [
      {
        userId: customer._id,
        garageId: garage._id,
        serviceIds: [services[0]._id], // Oil Change
        bookingDate: new Date(Date.now() + 86400000), // Tomorrow
        timeSlot: '09:00-10:00',
        vehicleType: 'car',
        notes: 'Please check engine noise',
        status: 'pending'
      },
      {
        userId: customer2._id,
        garageId: garage._id,
        serviceIds: [services[1]._id, services[2]._id], // Tire Repair + Full Service
        bookingDate: new Date(Date.now() + 172800000), // Day after tomorrow
        timeSlot: '14:00-15:00',
        vehicleType: 'bike',
        notes: 'Urgent repair needed',
        status: 'accepted'
      },
      {
        userId: customer3._id,
        garageId: garage._id,
        serviceIds: [services[2]._id], // Full Service
        bookingDate: new Date(Date.now() + 259200000), // 3 days from now
        timeSlot: '10:00-11:00',
        vehicleType: 'car',
        status: 'in_service'
      },
      {
        userId: customer._id,
        garageId: garage._id,
        serviceIds: [services[0]._id, services[1]._id], // Oil Change + Tire Repair
        bookingDate: new Date(Date.now() - 86400000), // Yesterday
        timeSlot: '16:00-17:00',
        vehicleType: 'car',
        notes: 'Regular maintenance',
        status: 'completed'
      }
    ];
    
    await Booking.insertMany(bookings);
    
    console.log('Sample data inserted successfully');
    console.log('Test accounts:');
    console.log('Customer: john@example.com / password123');
    console.log('Customer: alice@example.com / password123');
    console.log('Customer: bob@example.com / password123');
    console.log('Garage Owner: owner@garage.com / password123');
    console.log('Sample bookings created with different statuses');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
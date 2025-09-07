const axios = require('axios');
const mongoose = require('mongoose');

const BASE_URL = 'http://localhost:5000/api';
let authToken = '';
let testResults = [];

const log = (test, status, message) => {
  const result = { test, status, message };
  testResults.push(result);
  console.log(`${status === 'PASS' ? '✅' : '❌'} ${test}: ${message}`);
};

const runTests = async () => {
  console.log('🚀 Starting API Tests...\n');

  try {
    // Test 1: Database Connection
    try {
      require('dotenv').config();
      await mongoose.connect(process.env.MONGODB_URI);
      log('Database Connection', 'PASS', 'MongoDB connected successfully');
    } catch (error) {
      log('Database Connection', 'FAIL', error.message);
      return;
    }

    // Test 2: Server Health Check
    try {
      const response = await axios.get('http://localhost:5000');
      log('Server Health', 'PASS', `Server responding: ${response.data.message}`);
    } catch (error) {
      log('Server Health', 'FAIL', 'Server not responding on port 5000');
      return;
    }

    // Test 3: User Registration
    try {
      const registerData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'test123',
        phone: '1234567890',
        userType: 'customer'
      };
      const response = await axios.post(`${BASE_URL}/auth/register`, registerData);
      authToken = response.data.token;
      log('User Registration', 'PASS', `User registered with ID: ${response.data.user.id}`);
    } catch (error) {
      log('User Registration', 'FAIL', error.response?.data?.message || error.message);
    }

    // Test 4: User Login
    try {
      const loginData = {
        email: 'john@example.com',
        password: 'password123'
      };
      const response = await axios.post(`${BASE_URL}/auth/login`, loginData);
      authToken = response.data.token;
      log('User Login', 'PASS', `Login successful, token received`);
    } catch (error) {
      log('User Login', 'FAIL', error.response?.data?.message || error.message);
    }

    // Test 5: Get Nearby Garages
    try {
      const response = await axios.get(`${BASE_URL}/garages/nearby?lat=28.6139&lng=77.2090&radius=10`);
      log('Get Nearby Garages', 'PASS', `Found ${response.data.length} garages`);
      
      if (response.data.length === 0) {
        log('Garage Data Check', 'FAIL', 'No garages found - seed data might be missing');
      } else {
        log('Garage Data Check', 'PASS', `Garage found: ${response.data[0].name}`);
      }
    } catch (error) {
      log('Get Nearby Garages', 'FAIL', error.response?.data?.message || error.message);
    }

    // Test 6: Get Garage Details
    try {
      // First get a garage ID
      const garagesResponse = await axios.get(`${BASE_URL}/garages/nearby?lat=28.6139&lng=77.2090&radius=10`);
      if (garagesResponse.data.length > 0) {
        const garageId = garagesResponse.data[0]._id;
        const response = await axios.get(`${BASE_URL}/garages/${garageId}`);
        log('Get Garage Details', 'PASS', `Garage details loaded with ${response.data.services?.length || 0} services`);
      } else {
        log('Get Garage Details', 'FAIL', 'No garage available to test');
      }
    } catch (error) {
      log('Get Garage Details', 'FAIL', error.response?.data?.message || error.message);
    }

    // Test 7: Create Booking (requires auth)
    if (authToken) {
      try {
        const garagesResponse = await axios.get(`${BASE_URL}/garages/nearby?lat=28.6139&lng=77.2090&radius=10`);
        if (garagesResponse.data.length > 0) {
          const garage = garagesResponse.data[0];
          const garageDetails = await axios.get(`${BASE_URL}/garages/${garage._id}`);
          
          if (garageDetails.data.services?.length > 0) {
            const bookingData = {
              garageId: garage._id,
              serviceIds: [garageDetails.data.services[0]._id],
              bookingDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
              timeSlot: '09:00-10:00',
              vehicleType: 'car',
              notes: 'Test booking'
            };
            
            const response = await axios.post(`${BASE_URL}/bookings`, bookingData, {
              headers: { Authorization: `Bearer ${authToken}` }
            });
            log('Create Booking', 'PASS', `Booking created with ID: ${response.data.bookingId}`);
          } else {
            log('Create Booking', 'FAIL', 'No services available for booking');
          }
        } else {
          log('Create Booking', 'FAIL', 'No garage available for booking');
        }
      } catch (error) {
        log('Create Booking', 'FAIL', error.response?.data?.message || error.message);
      }

      // Test 8: Get User Bookings
      try {
        const response = await axios.get(`${BASE_URL}/bookings/user`, {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        log('Get User Bookings', 'PASS', `Found ${response.data.length} bookings`);
      } catch (error) {
        log('Get User Bookings', 'FAIL', error.response?.data?.message || error.message);
      }
    } else {
      log('Create Booking', 'FAIL', 'No auth token available');
      log('Get User Bookings', 'FAIL', 'No auth token available');
    }

    // Test 9: Payment Gateway Check
    try {
      if (process.env.RAZORPAY_KEY_ID) {
        log('Payment Gateway', 'PASS', 'Razorpay keys configured');
      } else {
        log('Payment Gateway', 'WARN', 'Razorpay keys not configured');
      }
    } catch (error) {
      log('Payment Gateway', 'FAIL', error.message);
    }

  } catch (error) {
    log('Test Suite', 'FAIL', `Unexpected error: ${error.message}`);
  } finally {
    await mongoose.disconnect();
    
    // Summary
    console.log('\n📊 Test Summary:');
    const passed = testResults.filter(r => r.status === 'PASS').length;
    const failed = testResults.filter(r => r.status === 'FAIL').length;
    const warnings = testResults.filter(r => r.status === 'WARN').length;
    
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`⚠️  Warnings: ${warnings}`);
    
    if (failed > 0) {
      console.log('\n🔧 Issues to fix:');
      testResults.filter(r => r.status === 'FAIL').forEach(r => {
        console.log(`- ${r.test}: ${r.message}`);
      });
    }
    
    process.exit(failed > 0 ? 1 : 0);
  }
};

runTests();
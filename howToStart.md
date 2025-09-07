# How to Start the Garage Management System

## Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (cloud database)
- Git

## Quick Setup

### 1. Database Setup
```bash
# MongoDB Atlas is already configured
# No local setup required - using cloud database
# Database:
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy the working configuration:
cp .env.local .env

# OR manually edit .env file with your credentials:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret_key
# RAZORPAY_KEY_ID=your_razorpay_key (optional)
# RAZORPAY_KEY_SECRET=your_razorpay_secret (optional)

# Note: .env files are in .gitignore for security

# Seed sample data (recommended for testing)
node seedData.js

# Start backend server
npm run dev
```
Backend will run on: http://localhost:5000

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install --legacy-peer-deps

# Start React app
npm start
```
Frontend will run on: http://localhost:3000

## Features Overview

### 🔐 User Authentication
- **Registration**: Users register with city, state, pincode
- **User Types**: Customer or Garage Owner
- **Login**: JWT-based authentication

### 👤 Customer Features
- **Search Garages**: By city, state, or pincode
- **View Services**: See available services and prices
- **Book Services**: Select multiple services, choose date/time
- **Track Bookings**: View booking status and history
- **Bill Summary**: Itemized service costs

### 🏪 Garage Owner Features
- **Garage Setup**: Create garage profile with location details
- **Service Management**: Add/remove services with pricing
- **Booking Management**: Accept, reject, and track bookings
- **Status Updates**: Update booking status (pending → accepted → in-service → completed)

## Test Accounts (after running seed script)

### Customers:
- **john@example.com** / password123 (Delhi)
- **alice@example.com** / password123 (Mumbai)
- **bob@example.com** / password123 (Bangalore)

### Garage Owner:
- **owner@garage.com** / password123 (Delhi)

## Sample Data Included
- **1 Garage**: Quick Fix Garage (Delhi)
- **3 Services**: Oil Change (₹500), Tire Repair (₹200), Full Service (₹1500)
- **4 Sample Bookings**: Different statuses for testing

## User Workflows

### New Customer:
1. Register with city/state/pincode
2. Search garages by location
3. View garage details and services
4. Select services and book appointment
5. Track booking status in profile

### New Garage Owner:
1. Register as garage owner
2. Setup garage profile (first login)
3. Add services with pricing
4. Manage incoming bookings
5. Update booking status

## Configuration (Optional)

### Razorpay Payment Gateway
1. Create account at razorpay.com
2. Add keys to backend `.env` file
3. Payment features will be enabled

## Troubleshooting
- Ensure MongoDB connection is working
- Check ports 3000 and 5000 are available
- Verify all environment variables are set
- Run seed script if no data appears
- Check browser console for errors

## API Endpoints
- **Auth**: `/api/auth/login`, `/api/auth/register`
- **Garages**: `/api/garages/search`, `/api/garages/:id`
- **Bookings**: `/api/bookings`, `/api/bookings/user`
- **Services**: `/api/garages/:id/services`
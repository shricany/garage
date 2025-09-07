import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const GarageSetup = ({ onGarageCreated }) => {
  const [garageData, setGarageData] = useState({
    name: '',
    description: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    is24x7: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.post('/api/garages/create', garageData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Garage created successfully!');
      onGarageCreated(response.data);
    } catch (error) {
      toast.error('Failed to create garage');
      console.error('Error:', error);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Setup Your Garage</h1>
      <div className="card">
        <h3>Create Your Garage Profile</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Garage Name *</label>
            <input
              type="text"
              value={garageData.name}
              onChange={(e) => setGarageData({...garageData, name: e.target.value})}
              required
              placeholder="e.g., Quick Fix Auto Service"
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={garageData.description}
              onChange={(e) => setGarageData({...garageData, description: e.target.value})}
              rows="3"
              placeholder="Brief description of your services..."
            />
          </div>
          
          <div className="form-group">
            <label>Address *</label>
            <textarea
              value={garageData.address}
              onChange={(e) => setGarageData({...garageData, address: e.target.value})}
              rows="2"
              required
              placeholder="Full address of your garage"
            />
          </div>
          
          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              value={garageData.city}
              onChange={(e) => setGarageData({...garageData, city: e.target.value})}
              required
              placeholder="City"
            />
          </div>
          
          <div className="form-group">
            <label>State *</label>
            <select
              value={garageData.state}
              onChange={(e) => setGarageData({...garageData, state: e.target.value})}
              required
            >
              <option value="">Select State</option>
              <option value="Delhi">Delhi</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Gujarat">Gujarat</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              <option value="West Bengal">West Bengal</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Pincode *</label>
            <input
              type="text"
              value={garageData.pincode}
              onChange={(e) => setGarageData({...garageData, pincode: e.target.value})}
              required
              placeholder="6-digit pincode"
              maxLength="6"
            />
          </div>
          
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={garageData.phone}
              onChange={(e) => setGarageData({...garageData, phone: e.target.value})}
              placeholder="Contact number"
            />
          </div>
          
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={garageData.is24x7}
                onChange={(e) => setGarageData({...garageData, is24x7: e.target.checked})}
              />
              24x7 Service Available
            </label>
          </div>
          
          <button type="submit" className="btn btn-primary">
            Create Garage
          </button>
        </form>
      </div>
    </div>
  );
};

export default GarageSetup;
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { garageService } from '../services/garageService';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const Booking = () => {
  const { garageId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [garage, setGarage] = useState(null);
  const [bookingData, setBookingData] = useState({
    serviceIds: [],
    bookingDate: '',
    timeSlot: '',
    vehicleType: 'car',
    notes: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGarageDetails();
  }, [garageId]);

  const loadGarageDetails = async () => {
    try {
      const data = await garageService.getGarageDetails(garageId);
      setGarage(data);
    } catch (error) {
      console.error('Error loading garage:', error);
      toast.error('Failed to load garage details');
    } finally {
      setLoading(false);
    }
  };

  const handleServiceToggle = (serviceId) => {
    setBookingData(prev => ({
      ...prev,
      serviceIds: prev.serviceIds.includes(serviceId)
        ? prev.serviceIds.filter(id => id !== serviceId)
        : [...prev.serviceIds, serviceId]
    }));
  };

  const calculateTotal = () => {
    if (!garage?.services) return 0;
    return garage.services
      .filter(service => bookingData.serviceIds.includes(service._id))
      .reduce((total, service) => total + service.price, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (bookingData.serviceIds.length === 0) {
      toast.error('Please select at least one service');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('/api/bookings', {
        garageId,
        ...bookingData
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Booking created successfully!');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!garage) return <div>Garage not found</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Book Service - {garage.name}</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Select Services</h3>
        {garage.services?.map(service => (
          <div key={service._id} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '10px', 
            border: '1px solid #ddd', 
            margin: '5px 0',
            borderRadius: '5px'
          }}>
            <input
              type="checkbox"
              id={service._id}
              checked={bookingData.serviceIds.includes(service._id)}
              onChange={() => handleServiceToggle(service._id)}
              style={{ marginRight: '10px' }}
            />
            <label htmlFor={service._id} style={{ flex: 1, cursor: 'pointer' }}>
              <strong>{service.name}</strong> - ₹{service.price}
              <br />
              <small>{service.description}</small>
            </label>
          </div>
        ))}
        

      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Vehicle Type</label>
          <select 
            value={bookingData.vehicleType} 
            onChange={(e) => setBookingData({...bookingData, vehicleType: e.target.value})}
          >
            <option value="car">Car</option>
            <option value="bike">Bike</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Booking Date</label>
          <input 
            type="date" 
            value={bookingData.bookingDate}
            onChange={(e) => setBookingData({...bookingData, bookingDate: e.target.value})}
            min={new Date().toISOString().split('T')[0]}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Time Slot</label>
          <select 
            value={bookingData.timeSlot}
            onChange={(e) => setBookingData({...bookingData, timeSlot: e.target.value})}
            required
          >
            <option value="">Select Time</option>
            <option value="09:00-10:00">09:00 - 10:00</option>
            <option value="10:00-11:00">10:00 - 11:00</option>
            <option value="11:00-12:00">11:00 - 12:00</option>
            <option value="14:00-15:00">14:00 - 15:00</option>
            <option value="15:00-16:00">15:00 - 16:00</option>
            <option value="16:00-17:00">16:00 - 17:00</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Notes (Optional)</label>
          <textarea 
            value={bookingData.notes}
            onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
            rows="3"
            placeholder="Any special instructions..."
          />
        </div>
        
        {bookingData.serviceIds.length > 0 && (
          <div className="card" style={{ marginBottom: '1rem', backgroundColor: '#f8f9fa' }}>
            <h4>Bill Summary</h4>
            <div style={{ marginBottom: '1rem' }}>
              {garage.services
                .filter(service => bookingData.serviceIds.includes(service._id))
                .map(service => (
                  <div key={service._id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '5px 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <span>{service.name}</span>
                    <span>₹{service.price}</span>
                  </div>
                ))
              }
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              borderTop: '2px solid #007bff',
              paddingTop: '10px'
            }}>
              <span>Total Amount:</span>
              <span>₹{calculateTotal()}</span>
            </div>
          </div>
        )}
        
        <button type="submit" className="btn btn-primary" disabled={bookingData.serviceIds.length === 0}>
          Book Now
        </button>
      </form>
    </div>
  );
};

export default Booking;
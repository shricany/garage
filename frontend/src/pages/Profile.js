import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';

const Profile = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await bookingService.getUserBookings();
      setBookings(data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Profile</h1>
      <div className="card">
        <h3>User Information</h3>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>User Type:</strong> {user?.userType}</p>
      </div>
      
      <div className="card">
        <h3>My Bookings</h3>
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          bookings.map(booking => (
            <div key={booking._id} style={{ 
              border: '1px solid #ddd', 
              padding: '1rem', 
              margin: '1rem 0',
              borderRadius: '5px'
            }}>
              <h4>{booking.garageId?.name}</h4>
              <p><strong>Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {booking.timeSlot}</p>
              <p><strong>Vehicle:</strong> {booking.vehicleType}</p>
              <p><strong>Status:</strong> 
                <span style={{ 
                  padding: '2px 8px', 
                  borderRadius: '12px',
                  backgroundColor: booking.status === 'completed' ? '#28a745' : 
                                 booking.status === 'accepted' ? '#007bff' : '#ffc107',
                  color: 'white',
                  fontSize: '0.8rem'
                }}>
                  {booking.status}
                </span>
              </p>
              {booking.serviceIds?.length > 0 && (
                <p><strong>Services:</strong> {booking.serviceIds.map(s => s.name).join(', ')}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;
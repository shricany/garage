import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import ServiceManager from '../components/ServiceManager';
import GarageSetup from '../components/GarageSetup';
import './GarageOwnerDashboard.css';

const GarageOwnerDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [garage, setGarage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGarageAndBookings();
  }, []);

  const loadGarageAndBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Get garage owned by this user
      const garagesResponse = await axios.get('/api/garages/owner/my-garages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const userGarage = garagesResponse.data[0]; // Get first garage owned by user
      
      if (userGarage) {
        setGarage(userGarage);
        
        // Get bookings for this garage
        const bookingsResponse = await axios.get(`/api/bookings/garage/${userGarage._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(bookingsResponse.data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(`/api/bookings/${bookingId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Update local state
      setBookings(bookings.map(booking => 
        booking._id === bookingId 
          ? { ...booking, status: newStatus }
          : booking
      ));
      
      toast.success(`Booking ${newStatus} successfully`);
    } catch (error) {
      toast.error('Failed to update booking status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'accepted': return '#007bff';
      case 'in_service': return '#fd7e14';
      case 'completed': return '#28a745';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  console.log('Dashboard state:', { loading, garage, user });
  
  if (loading) return <div>Loading dashboard...</div>;

  if (!garage) {
    return <GarageSetup onGarageCreated={(newGarage) => {
      setGarage(newGarage);
      loadGarageAndBookings();
    }} />;
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Garage Owner Dashboard</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>{garage.name}</h3>
        <p>{garage.address}</p>
        <p><strong>Phone:</strong> {garage.phone}</p>
        <p><strong>Debug:</strong> Garage ID: {garage._id}</p>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Manage Services</h3>
        <ServiceManager garage={garage} onServicesUpdate={loadGarageAndBookings} />
      </div>

      <div className="card">
        <h3>Bookings ({bookings.length})</h3>
        
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking._id} className="booking-item">
                <div className="booking-header">
                  <h4>Booking #{booking._id.slice(-6)}</h4>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(booking.status) }}
                  >
                    {booking.status}
                  </span>
                </div>
                
                <div className="booking-details">
                  <p><strong>Customer:</strong> {booking.userId?.name}</p>
                  <p><strong>Phone:</strong> {booking.userId?.phone}</p>
                  <p><strong>Email:</strong> {booking.userId?.email}</p>
                  <p><strong>Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {booking.timeSlot}</p>
                  <p><strong>Vehicle:</strong> {booking.vehicleType}</p>
                  
                  {booking.serviceIds?.length > 0 && (
                    <div>
                      <strong>Services:</strong>
                      <ul>
                        {booking.serviceIds.map(service => (
                          <li key={service._id}>
                            {service.name} - ₹{service.price}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {booking.notes && (
                    <p><strong>Notes:</strong> {booking.notes}</p>
                  )}
                </div>
                
                <div className="booking-actions">
                  {booking.status === 'pending' && (
                    <>
                      <button 
                        className="btn btn-success"
                        onClick={() => updateBookingStatus(booking._id, 'accepted')}
                      >
                        Accept
                      </button>
                      <button 
                        className="btn btn-danger"
                        onClick={() => updateBookingStatus(booking._id, 'cancelled')}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  
                  {booking.status === 'accepted' && (
                    <button 
                      className="btn btn-warning"
                      onClick={() => updateBookingStatus(booking._id, 'in_service')}
                    >
                      Start Service
                    </button>
                  )}
                  
                  {booking.status === 'in_service' && (
                    <button 
                      className="btn btn-success"
                      onClick={() => updateBookingStatus(booking._id, 'completed')}
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GarageOwnerDashboard;
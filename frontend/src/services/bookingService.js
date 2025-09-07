import axios from 'axios';

const API_URL = '/api/bookings';

const bookingService = {
  createBooking: async (bookingData) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(API_URL, bookingData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  getUserBookings: async () => {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  updateBookingStatus: async (bookingId, status) => {
    const token = localStorage.getItem('token');
    const response = await axios.patch(`${API_URL}/${bookingId}/status`, 
      { status }, 
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
  }
};

export { bookingService };
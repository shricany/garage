import axios from 'axios';

const API_URL = '/api/auth';

const authService = {
  login: async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return response.data;
  },

  register: async (userData) => {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  },

  getCurrentUser: async () => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No token found');
    
    // Decode JWT to get user info (simple approach)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return { id: payload.userId, userType: payload.userType };
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
};

export { authService };
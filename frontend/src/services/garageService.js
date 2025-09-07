import axios from 'axios';

const API_URL = '/api/garages';

const garageService = {
  searchGarages: async (params = {}) => {
    const response = await axios.get(`${API_URL}/search`, {
      params
    });
    return response.data;
  },

  getGarageDetails: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },


};

export { garageService };
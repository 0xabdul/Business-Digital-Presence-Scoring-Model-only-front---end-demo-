import axios from 'axios';
import mockData from '../assets/data/businesses.json';

// Placeholder API calls using mock data
const api = {
  getBusinesses: async () => {
    return { data: mockData };
  },
  getBusinessById: async (id) => {
    const business = mockData.find(b => b.id === id);
    return { data: business };
  },
  addBusiness: async (data) => {
    return { data: { ...data, id: String(Date.now()) } };
  },
  updateBusiness: async (id, data) => {
    return { data: { ...data, id } };
  },
  deleteBusiness: async (id) => {
    return { data: { success: true } };
  }
};
export default api;

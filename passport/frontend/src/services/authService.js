import axios from 'axios';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: 'http://localhost:5002',
  withCredentials: true, // Important for cookies
});

const authService = {
  getCurrentUser: async () => {
    try {
      const response = await apiClient.get('/auth/user');
      if (response.data.success) {
        return response.data.user;
      }
      throw new Error('Failed to get user data');
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    try {
      const response = await apiClient.get('/auth/logout');
      if (response.data.success) {
        // Redirect to login page
        window.location.href = '/login';
      } else {
        throw new Error(response.data.message || 'Logout failed');
      }
    } catch (error) {
      // Even if there's an error, redirect to login
      window.location.href = '/login';
      throw error;
    }
  }
};

export default authService;
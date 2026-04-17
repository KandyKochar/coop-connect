import apiClient from './api';

const profileService = {
  // get the profile of the currently logged in user
  getProfile: async () => {
    try {
      const response = await apiClient.get('/profiles/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  
  // get the profile of a specified student by id
  getStudentProfile: async (userId) => {
    try {
      const response = await apiClient.get(`/profiles/student/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update the current user's profile
  updateProfile: async (profileData) => {
    try {
      const response = await apiClient.put('/profiles/me', profileData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default profileService;
import apiClient from './api';

const applicationService = {
  // Get all applications (filtered by user role on backend)
  getAllApplications: async () => {
    try {
      const response = await apiClient.get('/applications');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get application by ID
  getApplicationById: async (applicationId) => {
    try {
      const response = await apiClient.get(`/applications/${applicationId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new application (STUDENT only)
  createApplication: async (applicationData) => {
    try {
      const response = await apiClient.post('/applications', applicationData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update application status (EMPLOYER/STUDENT)
  updateApplication: async (applicationId, updateData) => {
    try {
      const response = await apiClient.put(`/applications/${applicationId}`, updateData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete application
  deleteApplication: async (applicationId) => {
    try {
      const response = await apiClient.delete(`/applications/${applicationId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default applicationService;


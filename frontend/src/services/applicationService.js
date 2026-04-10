import apiClient from './api';

const applicationService = {
  getAllApplications: async (params = {}) => {
    const response = await apiClient.get('/applications', { params });
    return response.data;
  },

  createApplication: async (applicationData) => {
    const response = await apiClient.post('/applications', applicationData);
    return response.data;
  },

  updateApplicationStatus: async (applicationId, updateData) => {
    const response = await apiClient.patch(`/applications/${applicationId}/status`, updateData);
    return response.data;
  },

  getApplicationHistory: async (applicationId) => {
    const response = await apiClient.get(`/applications/${applicationId}/history`);
    return response.data;
  }
};

export default applicationService;

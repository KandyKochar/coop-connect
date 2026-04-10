import apiClient from './api';

const jobService = {
  // Get all jobs
  getAllJobs: async () => {
    try {
      const response = await apiClient.get('/jobs');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get job by ID
  getJobById: async (jobId) => {
    try {
      const response = await apiClient.get(`/jobs/${jobId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new job (EMPLOYER only)
  createJob: async (jobData) => {
    try {
      const response = await apiClient.post('/jobs', jobData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update job (EMPLOYER only)
  updateJob: async (jobId, jobData) => {
    try {
      const response = await apiClient.put(`/jobs/${jobId}`, jobData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update job status (EMPLOYER only)
  updateJobStatus: async (jobId, status) => {
    try {
      const response = await apiClient.patch(`/jobs/${jobId}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete job (EMPLOYER only)
  deleteJob: async (jobId) => {
    try {
      const response = await apiClient.delete(`/jobs/${jobId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default jobService;


import { api, apiRequest } from './client';

// Registration API Service
export const registrationService = {
  // Register for a course
  registerForCourse: async (registrationData) => {
    try {
      const response = await api.post('/registration/registerforcourse', registrationData);
      return response;
    } catch (error) {
      console.error('Error registering for course:', error);
      throw error;
    }
  },

  // Get all registrations (requires authentication)
  getAllRegistrations: async (token) => {
    try {
      const response = await apiRequest('/registration/getregisters', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;
    } catch (error) {
      console.error('Error fetching registrations:', error);
      throw error;
    }
  },

  // Get specific registration info
  getRegistrationInfo: async (registrationId) => {
    try {
      const response = await api.get(`/registration/getregistrationinfo/${registrationId}`);
      return response;
    } catch (error) {
      console.error('Error fetching registration info:', error);
      throw error;
    }
  },

  // Delete registration (requires authentication)
  deleteRegistration: async (registrationId, token) => {
    try {
      const response = await apiRequest(`/registration/deleteregisters/${registrationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;
    } catch (error) {
      console.error('Error deleting registration:', error);
      throw error;
    }
  }
};

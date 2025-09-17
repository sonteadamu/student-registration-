import { api, apiRequest } from './client';

// Course API Service
export const courseService = {
  // Get all courses
  getAllCourses: async () => {
    try {
      const response = await api.get('/course/getcourses');
      return response;
    } catch (error) {
      console.error('Error fetching courses:', error);
      throw error;
    }
  },

  // Get specific course by ID
  getCourseById: async (courseId) => {
    try {
      const response = await api.get(`/course/getspecificcourse/${courseId}`);
      return response;
    } catch (error) {
      console.error('Error fetching course:', error);
      throw error;
    }
  },

  // Create new course (requires authentication)
  createCourse: async (courseData, token) => {
    try {
      const response = await apiRequest('/course/createcourse', {
        method: 'POST',
        body: JSON.stringify(courseData),
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;
    } catch (error) {
      console.error('Error creating course:', error);
      throw error;
    }
  },

  // Update course (requires authentication)
  updateCourse: async (courseId, courseData, token) => {
    try {
      const response = await apiRequest(`/course/editcourse/${courseId}`, {
        method: 'PATCH',
        body: JSON.stringify(courseData),
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      return response;
    } catch (error) {
      console.error('Error updating course:', error);
      throw error;
    }
  },

  // Update course status
  updateCourseStatus: async (courseId, status) => {
    try {
      const response = await api.patch(`/course/updatestatus/${courseId}`, { status });
      return response;
    } catch (error) {
      console.error('Error updating course status:', error);
      throw error;
    }
  }
};

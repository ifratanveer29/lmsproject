import apiClient from './apiClient';

/**
 * Course Service
 * Handles course-related API calls
 */

const courseService = {
  /**
   * Get all courses
   * @returns {Promise} List of courses
   */
  getAllCourses: async () => {
    try {
      const response = await apiClient.get('/courses');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch courses' };
    }
  },

  /**
   * Get course by ID
   * @param {string} courseId - Course ID
   * @returns {Promise} Course details
   */
  getCourseById: async (courseId) => {
    try {
      const response = await apiClient.get(`/courses/${courseId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch course' };
    }
  },

  /**
   * Get courses by instructor
   * @param {string} instructorId - Instructor ID
   * @returns {Promise} List of instructor's courses
   */
  getCoursesByInstructor: async (instructorId) => {
    try {
      const response = await apiClient.get(`/courses/instructor/${instructorId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch courses' };
    }
  },

  /**
   * Create new course
   * @param {Object} courseData - Course data
   * @returns {Promise} Created course
   */
  createCourse: async (courseData) => {
    try {
      const response = await apiClient.post('/courses', courseData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create course' };
    }
  },

  /**
   * Update course
   * @param {string} courseId - Course ID
   * @param {Object} courseData - Updated course data
   * @returns {Promise} Updated course
   */
  updateCourse: async (courseId, courseData) => {
    try {
      const response = await apiClient.put(`/courses/${courseId}`, courseData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update course' };
    }
  },

  /**
   * Delete course
   * @param {string} courseId - Course ID
   * @returns {Promise} Deletion response
   */
  deleteCourse: async (courseId) => {
    try {
      const response = await apiClient.delete(`/courses/${courseId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete course' };
    }
  }
};

export default courseService;

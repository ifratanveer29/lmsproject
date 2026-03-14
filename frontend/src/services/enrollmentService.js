import apiClient from './apiClient';

/**
 * Enrollment Service
 * Handles student enrollment API calls
 */

const enrollmentService = {
  /**
   * Enroll in a course
   * @param {string} courseId - Course ID
   * @returns {Promise} Enrollment response
   */
  enrollCourse: async (courseId) => {
    try {
      const response = await apiClient.post('/enrollments', { courseId });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to enroll in course' };
    }
  },

  /**
   * Get my enrolled courses
   * @returns {Promise} List of enrolled courses
   */
  getMyEnrolledCourses: async () => {
    try {
      const response = await apiClient.get('/enrollments/my-courses');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch enrolled courses' };
    }
  },

  /**
   * Get enrollments for a course
   * @param {string} courseId - Course ID
   * @returns {Promise} List of enrollments
   */
  getCourseEnrollments: async (courseId) => {
    try {
      const response = await apiClient.get(`/enrollments/course/${courseId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch enrollments' };
    }
  },

  /**
   * Update enrollment progress
   * @param {string} enrollmentId - Enrollment ID
   * @param {Object} progressData - Progress data
   * @returns {Promise} Updated enrollment
   */
  updateProgress: async (enrollmentId, progressData) => {
    try {
      const response = await apiClient.put(
        `/enrollments/${enrollmentId}/progress`,
        progressData
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update progress' };
    }
  },

  /**
   * Unenroll from course
   * @param {string} enrollmentId - Enrollment ID
   * @returns {Promise} Unenrollment response
   */
  unenrollCourse: async (enrollmentId) => {
    try {
      const response = await apiClient.delete(`/enrollments/${enrollmentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to unenroll from course' };
    }
  }
};

export default enrollmentService;

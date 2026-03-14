/**
 * Enrollment Routes
 * Defines routes for course enrollments
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const {
  enrollCourse,
  getMyEnrolledCourses,
  getCourseEnrollments,
  updateEnrollmentProgress,
  unenrollCourse
} = require('../controllers/enrollmentController');

/**
 * @route   POST /api/enrollments
 * @desc    Enroll in a course
 * @access  Private (Student)
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware('student'),
  enrollCourse
);

/**
 * @route   GET /api/enrollments/my-courses
 * @desc    Get my enrolled courses
 * @access  Private (Student)
 */
router.get(
  '/my-courses',
  authMiddleware,
  roleMiddleware('student'),
  getMyEnrolledCourses
);

/**
 * @route   GET /api/enrollments/course/:courseId
 * @desc    Get enrollments for a course
 * @access  Private (Instructor/Admin)
 */
router.get(
  '/course/:courseId',
  authMiddleware,
  roleMiddleware('instructor', 'admin'),
  getCourseEnrollments
);

/**
 * @route   PUT /api/enrollments/:id/progress
 * @desc    Update enrollment progress
 * @access  Private (Student)
 */
router.put(
  '/:id/progress',
  authMiddleware,
  roleMiddleware('student'),
  updateEnrollmentProgress
);

/**
 * @route   DELETE /api/enrollments/:id
 * @desc    Unenroll from course
 * @access  Private (Student)
 */
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('student'),
  unenrollCourse
);

module.exports = router;

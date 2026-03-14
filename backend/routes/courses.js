/**
 * Course Routes
 * Defines routes for course management
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getCoursesByInstructor
} = require('../controllers/courseController');

/**
 * @route   GET /api/courses
 * @desc    Get all courses
 * @access  Public
 */
router.get('/', getCourses);

/**
 * @route   GET /api/courses/:id
 * @desc    Get course by ID
 * @access  Public
 */
router.get('/:id', getCourseById);

/**
 * @route   GET /api/courses/instructor/:instructorId
 * @desc    Get courses by instructor
 * @access  Public
 */
router.get('/instructor/:instructorId', getCoursesByInstructor);

/**
 * @route   POST /api/courses
 * @desc    Create new course
 * @access  Private (Instructor/Admin)
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware('instructor', 'admin'),
  createCourse
);

/**
 * @route   PUT /api/courses/:id
 * @desc    Update course
 * @access  Private (Instructor/Admin)
 */
router.put(
  '/:id',
  authMiddleware,
  roleMiddleware('instructor', 'admin'),
  updateCourse
);

/**
 * @route   DELETE /api/courses/:id
 * @desc    Delete course
 * @access  Private (Instructor/Admin)
 */
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('instructor', 'admin'),
  deleteCourse
);

module.exports = router;

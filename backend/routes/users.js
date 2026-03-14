/**
 * User Routes
 * Defines routes for user management
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats
} = require('../controllers/userController');

/**
 * @route   GET /api/users
 * @desc    Get all users
 * @access  Private (Admin)
 */
router.get(
  '/',
  authMiddleware,
  roleMiddleware('admin'),
  getAllUsers
);

/**
 * @route   GET /api/users/stats/dashboard
 * @desc    Get user statistics
 * @access  Private (Admin)
 */
router.get(
  '/stats/dashboard',
  authMiddleware,
  roleMiddleware('admin'),
  getUserStats
);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get('/:id', authMiddleware, getUserById);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user
 * @access  Private
 */
router.put('/:id', authMiddleware, updateUser);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Private (Admin)
 */
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('admin'),
  deleteUser
);

module.exports = router;

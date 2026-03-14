/**
 * Enrollment Model
 * Tracks student enrollments in courses
 */

const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    progress: {
      completedLessons: [mongoose.Schema.Types.ObjectId],
      progressPercentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      }
    },
    status: {
      type: String,
      enum: ['enrolled', 'in-progress', 'completed'],
      default: 'enrolled'
    }
  },
  { timestamps: true }
);

// Unique compound index to prevent duplicate enrollments
EnrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', EnrollmentSchema);

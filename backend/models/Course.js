/**
 * Course Model
 * Defines the schema for course data
 */

const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a course title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Please provide a course description'],
      maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: [
        'Programming',
        'Web Development',
        'Data Science',
        'Design',
        'Business',
        'Other'
      ]
    },
    price: {
      type: Number,
      required: [true, 'Please provide course price'],
      default: 0
    },
    lessons: [
      {
        title: String,
        description: String,
        content: String,
        videoUrl: String,
        duration: Number, // in minutes
        order: Number
      }
    ],
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', CourseSchema);

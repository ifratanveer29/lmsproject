/**
 * Enrollment Controller
 * Handles student course enrollments
 */

const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

/**
 * @route   POST /api/enrollments
 * @desc    Enroll student in a course
 * @access  Private (Student)
 */
const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.userId;

    // Validation
    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide courseId'
      });
    }

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: studentId,
      course: courseId
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'Already enrolled in this course'
      });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId
    });

    // Add student to course's enrolledStudents array
    await Course.findByIdAndUpdate(
      courseId,
      { $push: { enrolledStudents: studentId } },
      { new: true }
    );

    const populatedEnrollment = await enrollment
      .populate('course', 'title description category')
      .populate('student', 'name email');

    res.status(201).json({
      success: true,
      message: 'Successfully enrolled in course',
      data: populatedEnrollment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @route   GET /api/enrollments/my-courses
 * @desc    Get student's enrolled courses
 * @access  Private (Student)
 */
const getMyEnrolledCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.userId
    })
      .populate('course')
      .populate('student', 'name email');

    // Extract courses from enrollments
    const courses = enrollments.map(enrollment => ({
      ...enrollment.course.toObject(),
      enrollmentId: enrollment._id,
      progress: enrollment.progress,
      status: enrollment.status,
      enrolledAt: enrollment.createdAt
    }));

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @route   GET /api/enrollments/course/:courseId
 * @desc    Get all students enrolled in a course
 * @access  Private (Instructor/Admin)
 */
const getCourseEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      course: req.params.courseId
    })
      .populate('student', 'name email')
      .populate('course', 'title instructor');

    // Check if user is instructor or admin
    if (enrollments.length > 0) {
      const course = await Course.findById(req.params.courseId);
      if (
        course.instructor.toString() !== req.userId &&
        req.userRole !== 'admin'
      ) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to view enrollments for this course'
        });
      }
    }

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @route   PUT /api/enrollments/:id/progress
 * @desc    Update enrollment progress
 * @access  Private (Student)
 */
const updateEnrollmentProgress = async (req, res) => {
  try {
    const { completedLessons, progressPercentage } = req.body;
    const enrollmentId = req.params.id;

    // Validate ownership
    const enrollment = await Enrollment.findById(enrollmentId);
    if (enrollment.student.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this enrollment'
      });
    }

    // Update progress
    const updatedEnrollment = await Enrollment.findByIdAndUpdate(
      enrollmentId,
      {
        'progress.completedLessons': completedLessons,
        'progress.progressPercentage': progressPercentage,
        status: progressPercentage === 100 ? 'completed' : 'in-progress'
      },
      { new: true }
    )
      .populate('course', 'title')
      .populate('student', 'name email');

    res.status(200).json({
      success: true,
      message: 'Progress updated successfully',
      data: updatedEnrollment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @route   DELETE /api/enrollments/:id
 * @desc    Unenroll from a course
 * @access  Private (Student)
 */
const unenrollCourse = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      });
    }

    // Check authorization
    if (enrollment.student.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to unenroll from this course'
      });
    }

    // Remove student from course's enrolledStudents array
    await Course.findByIdAndUpdate(
      enrollment.course,
      { $pull: { enrolledStudents: req.userId } },
      { new: true }
    );

    // Delete enrollment
    await Enrollment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Successfully unenrolled from course'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  enrollCourse,
  getMyEnrolledCourses,
  getCourseEnrollments,
  updateEnrollmentProgress,
  unenrollCourse
};

import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CourseCard.css';

/**
 * Course Card Component
 * Displays course information in card format
 */

const CourseCard = ({ course }) => {
  const categoryColors = {
    'Programming': '#FF6B6B',
    'Web Development': '#4ECDC4',
    'Data Science': '#45B7D1',
    'Design': '#FFA07A',
    'Business': '#98D8C8',
    'Other': '#95E1D3'
  };

  const categoryColor =
    categoryColors[course.category] || categoryColors['Other'];

  return (
    <Link to={`/courses/${course._id}`} className="course-card-link">
      <div className="course-card">
        <div
          className="course-card-header"
          style={{ backgroundColor: categoryColor }}
        >
          <span className="course-category">{course.category}</span>
          <div className="course-rating">⭐ {course.rating || 0}</div>
        </div>

        <div className="course-card-body">
          <h3 className="course-title">{course.title}</h3>
          <p className="course-description">{course.description}</p>

          <div className="course-footer">
            <div className="course-instructor">
              👨‍🏫 {course.instructor?.name || 'Unknown'}
            </div>
            <div className="course-price">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </div>
          </div>

          <div className="course-meta">
            <span>📚 {course.lessons?.length || 0} lessons</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import courseService from '../services/courseService';
import enrollmentService from '../services/enrollmentService';
import authService from '../services/authService';

/**
 * Course Detail Page
 * Displays detailed information about a specific course
 */

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrolling, setEnrolling] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchCourseDetails();
  }, [id]);

  const fetchCourseDetails = async () => {
    try {
      setLoading(true);
      const response = await courseService.getCourseById(id);
      setCourse(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load course details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setEnrolling(true);
      await enrollmentService.enrollCourse(id);
      setSuccessMessage('Successfully enrolled in the course!');
      setTimeout(() => {
        navigate('/dashboard/student/my-courses');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to enroll in course');
      console.error(err);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <p>Course not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <button
        onClick={() => navigate('/courses')}
        style={styles.backButton}
      >
        ← Back to Courses
      </button>

      {error && (
        <div style={styles.alert + ` alert-danger`}>
          {error}
        </div>
      )}

      {successMessage && (
        <div style={styles.alert + ` alert-success`}>
          {successMessage}
        </div>
      )}

      <div style={styles.container}>
        <div style={styles.header}>
          <div
            style={{
              ...styles.headerBg,
              backgroundColor:
                {
                  'Programming': '#FF6B6B',
                  'Web Development': '#4ECDC4',
                  'Data Science': '#45B7D1',
                  'Design': '#FFA07A',
                  'Business': '#98D8C8',
                  'Other': '#95E1D3'
                }[course.category] || '#95E1D3'
            }}
          >
            <span style={styles.category}>{course.category}</span>
            <span style={styles.rating}>⭐ Rating: {course.rating}/5</span>
          </div>

          <div style={styles.courseInfo}>
            <h1 style={styles.title}>{course.title}</h1>
            <p style={styles.instructor}>
              👨‍🏫 Instructor: {course.instructor?.name || 'Unknown'}
            </p>
          </div>
        </div>

        <div style={styles.contentGrid}>
          <div style={styles.mainContent}>
            <section style={styles.section}>
              <h2>About This Course</h2>
              <p style={styles.description}>{course.description}</p>
            </section>

            <section style={styles.section}>
              <h2>Course Lessons ({course.lessons?.length || 0})</h2>
              {course.lessons && course.lessons.length > 0 ? (
                <div style={styles.lessonsList}>
                  {course.lessons.map((lesson, index) => (
                    <div key={index} style={styles.lessonItem}>
                      <div style={styles.lessonNumber}>{index + 1}</div>
                      <div style={styles.lessonDetail}>
                        <h4>{lesson.title}</h4>
                        <p>{lesson.description || 'No description'}</p>
                        {lesson.duration && (
                          <span style={styles.duration}>
                            ⏱️ {lesson.duration} minutes
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={styles.noLessons}>No lessons added yet</p>
              )}
            </section>

            <section style={styles.section}>
              <h2>Course Statistics</h2>
              <div style={styles.stats}>
                <div style={styles.statItem}>
                  <span style={styles.statLabel}>Students Enrolled:</span>
                  <span style={styles.statValue}>
                    {course.enrolledStudents?.length || 0}
                  </span>
                </div>
                <div style={styles.statItem}>
                  <span style={styles.statLabel}>Total Lessons:</span>
                  <span style={styles.statValue}>{course.lessons?.length || 0}</span>
                </div>
                <div style={styles.statItem}>
                  <span style={styles.statLabel}>Course Price:</span>
                  <span style={styles.statValue}>
                    {course.price === 0 ? 'Free' : `$${course.price}`}
                  </span>
                </div>
              </div>
            </section>
          </div>

          <aside style={styles.sidebar}>
            <div style={styles.enrollCard}>
              <h3 style={styles.enrollTitle}>
                {course.price === 0 ? 'Free Course' : `$${course.price}`}
              </h3>
              <button
                onClick={handleEnroll}
                disabled={enrolling || !user}
                style={{
                  ...styles.enrollButton,
                  opacity: enrolling ? 0.6 : 1,
                  cursor: enrolling ? 'not-allowed' : 'pointer'
                }}
              >
                {enrolling ? 'Enrolling...' : user ? 'Enroll Now' : 'Sign In to Enroll'}
              </button>
              <p style={styles.enrollNote}>
                Start learning for free. Cancel anytime.
              </p>
            </div>

            <div style={styles.infoCard}>
              <h4>📚 Course Info</h4>
              <p>
                <strong>Category:</strong> {course.category}
              </p>
              <p>
                <strong>Instructor:</strong> {course.instructor?.name || 'Unknown'}
              </p>
              <p>
                <strong>Lessons:</strong> {course.lessons?.length || 0}
              </p>
              <p>
                <strong>Students:</strong> {course.enrolledStudents?.length || 0}
              </p>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        ${styles.backButton} {
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  );
};

const styles = {
  backButton: {
    padding: '10px 20px',
    backgroundColor: '#ecf0f1',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    marginBottom: '20px'
  },
  alert: {
    padding: '15px',
    marginBottom: '20px',
    borderRadius: '5px',
    fontSize: '14px'
  },
  container: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  },
  header: {
    marginBottom: '30px'
  },
  headerBg: {
    height: '200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '20px',
    color: 'white'
  },
  category: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase'
  },
  rating: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    padding: '8px 16px',
    borderRadius: '5px',
    fontSize: '14px',
    fontWeight: '600'
  },
  courseInfo: {
    padding: '30px'
  },
  title: {
    fontSize: '32px',
    color: '#2c3e50',
    marginBottom: '15px'
  },
  instructor: {
    fontSize: '16px',
    color: '#667eea',
    fontWeight: '500'
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 300px',
    gap: '30px',
    padding: '30px'
  },
  mainContent: {
    borderRight: '1px solid #ecf0f1'
  },
  section: {
    marginBottom: '40px'
  },
  description: {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.8',
    marginBottom: '20px'
  },
  lessonsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  lessonItem: {
    display: 'flex',
    gap: '15px',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  lessonNumber: {
    backgroundColor: '#667eea',
    color: 'white',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    flexShrink: 0
  },
  lessonDetail: {
    flex: 1
  },
  duration: {
    display: 'inline-block',
    fontSize: '12px',
    color: '#7f8c8d',
    marginTop: '8px'
  },
  noLessons: {
    color: '#7f8c8d',
    fontSize: '14px'
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px'
  },
  statItem: {
    backgroundColor: '#f9f9f9',
    padding: '15px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  statLabel: {
    fontSize: '12px',
    color: '#7f8c8d',
    fontWeight: '600'
  },
  statValue: {
    fontSize: '20px',
    color: '#667eea',
    fontWeight: 'bold'
  },
  sidebar: {
    paddingRight: '30px'
  },
  enrollCard: {
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '25px',
    borderRadius: '10px',
    color: 'white',
    textAlign: 'center',
    marginBottom: '20px',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
  },
  enrollTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '15px'
  },
  enrollButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '15px'
  },
  enrollNote: {
    fontSize: '12px',
    opacity: 0.9
  },
  infoCard: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  }
};

export default CourseDetail;

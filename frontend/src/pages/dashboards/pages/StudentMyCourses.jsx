import React, { useState, useEffect } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import enrollmentService from '../../services/enrollmentService';
import '../../styles/Dashboard.css';

/**
 * Student My Courses Page
 * Displays enrolled courses with progress tracking
 */

const StudentMyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // all, in-progress, completed

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      setLoading(true);
      const response = await enrollmentService.getMyEnrolledCourses();
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter(course => {
    if (filter === 'all') return true;
    return course.status === filter;
  });

  const getProgressColor = (percentage) => {
    if (percentage < 33) return '#e74c3c';
    if (percentage < 67) return '#f39c12';
    return '#27ae60';
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>My Courses</h1>
          <p>View and manage your enrolled courses</p>
        </div>

        <div style={styles.filterButtons}>
          {['all', 'in-progress', 'completed', 'enrolled'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...styles.filterBtn,
                backgroundColor: filter === f ? '#667eea' : '#ecf0f1',
                color: filter === f ? 'white' : '#333'
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {error && (
          <div style={styles.alert}>
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading your courses...</p>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-2">
            {filteredCourses.map(course => (
              <div key={course._id} style={styles.courseCard}>
                <div style={styles.courseCardHeader}>
                  <h3>{course.title}</h3>
                  <span style={{
                    ...styles.badge,
                    backgroundColor: course.status === 'completed' ? '#27ae60' : 
                                    course.status === 'in-progress' ? '#f39c12' : '#3498db'
                  }}>
                    {course.status}
                  </span>
                </div>

                <p style={styles.instructor}>
                  👨‍🏫 {course.instructor?.name || 'Unknown'}
                </p>

                <p style={styles.description}>{course.description}</p>

                <div style={styles.progressSection}>
                  <div style={styles.progressLabel}>
                    Progress: {course.progress?.progressPercentage || 0}%
                  </div>
                  <div style={styles.progressBar}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${course.progress?.progressPercentage || 0}%`,
                        backgroundColor: getProgressColor(course.progress?.progressPercentage || 0)
                      }}
                    />
                  </div>
                </div>

                <div style={styles.courseStats}>
                  <span>📚 {course.lessons?.length || 0} lessons</span>
                  <span>⏱️ {course.enrolledAt ? new Date(course.enrolledAt).toLocaleDateString() : 'N/A'}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No courses found with status "{filter}"</p>
            <p style={{ fontSize: '14px', marginTop: '10px' }}>
              Explore courses to start learning!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '250px 1fr',
    gap: '30px',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px 20px'
  },
  content: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '30px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
  },
  header: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #ecf0f1'
  },
  filterButtons: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap'
  },
  filterBtn: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.3s ease'
  },
  alert: {
    padding: '15px',
    marginBottom: '20px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '5px',
    borderLeft: '4px solid #dc3545'
  },
  courseCard: {
    background: 'white',
    border: '1px solid #ecf0f1',
    borderRadius: '8px',
    padding: '20px',
    transition: 'all 0.3s ease'
  },
  courseCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '10px'
  },
  badge: {
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  instructor: {
    color: '#667eea',
    fontSize: '13px',
    marginBottom: '10px'
  },
  description: {
    color: '#7f8c8d',
    fontSize: '13px',
    marginBottom: '15px'
  },
  progressSection: {
    marginBottom: '15px'
  },
  progressLabel: {
    fontSize: '12px',
    color: '#7f8c8d',
    marginBottom: '8px',
    fontWeight: '600'
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#ecf0f1',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  courseStats: {
    display: 'flex',
    gap: '20px',
    paddingTop: '15px',
    borderTop: '1px solid #ecf0f1',
    fontSize: '12px',
    color: '#7f8c8d'
  }
};

export default StudentMyCourses;

import React, { useState, useEffect } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import enrollmentService from '../../services/enrollmentService';
import authService from '../../services/authService';
import '../../styles/Dashboard.css';

/**
 * Student Dashboard
 * Main student dashboard page
 */

const StudentDashboard = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      setLoading(true);
      const response = await enrollmentService.getMyEnrolledCourses();
      setEnrolledCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load your courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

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
          <h1>Welcome, {user?.name}! 👋</h1>
          <p>Here's your learning dashboard</p>
        </div>

        <div style={styles.statsGrid}>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
            <h3>{enrolledCourses.length}</h3>
            <p>Courses Enrolled</p>
          </div>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
            <h3>{enrolledCourses.filter(c => c.status === 'completed').length}</h3>
            <p>Completed</p>
          </div>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
            <h3>{enrolledCourses.filter(c => c.status === 'in-progress').length}</h3>
            <p>In Progress</p>
          </div>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
            <h3>
              {Math.round(
                enrolledCourses.reduce((sum, c) => sum + (c.progress?.progressPercentage || 0), 0) /
                  (enrolledCourses.length || 1)
              )}%
            </h3>
            <p>Average Progress</p>
          </div>
        </div>

        {error && (
          <div style={styles.alert}>
            {error}
          </div>
        )}

        <section style={styles.section}>
          <h2>📚 My Courses</h2>
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading your courses...</p>
            </div>
          ) : enrolledCourses.length > 0 ? (
            <div style={styles.coursesGrid}>
              {enrolledCourses.map(course => (
                <div key={course._id} style={styles.courseCard}>
                  <div style={styles.courseHeader}>
                    <h3>{course.title}</h3>
                    <span style={styles.courseStatus}>{course.status}</span>
                  </div>
                  <p style={styles.courseDesc}>{course.description}</p>
                  <div style={styles.progressContainer}>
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
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>You haven't enrolled in any courses yet</p>
              <p style={{ fontSize: '14px', marginTop: '10px' }}>
                Browse courses and start learning today!
              </p>
            </div>
          )}
        </section>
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
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  },
  statCard: {
    color: 'white',
    padding: '25px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
  },
  alert: {
    padding: '15px',
    marginBottom: '20px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '5px',
    borderLeft: '4px solid #dc3545'
  },
  section: {
    marginBottom: '30px'
  },
  coursesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  },
  courseCard: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea',
    transition: 'all 0.3s ease'
  },
  courseHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '10px'
  },
  courseStatus: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  courseDesc: {
    color: '#7f8c8d',
    fontSize: '13px',
    marginBottom: '15px'
  },
  progressContainer: {
    marginTop: '15px'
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
  }
};

export default StudentDashboard;

import React, { useState, useEffect } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import courseService from '../../services/courseService';
import '../../styles/Dashboard.css';

/**
 * Admin Manage Courses Page
 * View and manage all system courses
 */

const AdminManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await courseService.getAllCourses();
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'Programming', 'Web Development', 'Data Science', 'Design', 'Business', 'Other'];

  const filteredCourses = courses.filter(course => {
    if (filter === 'all') return true;
    return course.category === filter;
  });

  const handleDelete = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseService.deleteCourse(courseId);
        setCourses(courses.filter(c => c._id !== courseId));
      } catch (err) {
        setError('Failed to delete course');
      }
    }
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Manage All Courses</h1>
          <p>View and manage all system courses</p>
        </div>

        <div style={styles.filterButtons}>
          {categories.map(f => (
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
              {' '}({courses.filter(c => f === 'all' || c.category === f).length})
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
            <p>Loading courses...</p>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-2">
            {filteredCourses.map(course => (
              <div key={course._id} style={styles.courseCard}>
                <div style={styles.courseHeader}>
                  <h3>{course.title}</h3>
                  <span style={styles.category}>{course.category}</span>
                </div>
                <p style={styles.description}>{course.description}</p>
                <div style={styles.courseStats}>
                  <div>
                    <span>👨‍🏫 Instructor:</span>
                    <p>{course.instructor?.name || 'Unknown'}</p>
                  </div>
                  <div>
                    <span>👥 Students:</span>
                    <p>{course.enrolledStudents?.length || 0}</p>
                  </div>
                  <div>
                    <span>📚 Lessons:</span>
                    <p>{course.lessons?.length || 0}</p>
                  </div>
                  <div>
                    <span>💰 Price:</span>
                    <p>${course.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(course._id)}
                  style={styles.deleteBtn}
                >
                  Delete Course
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No courses found</p>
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
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  courseHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '10px'
  },
  category: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600'
  },
  description: {
    color: '#7f8c8d',
    fontSize: '13px',
    marginBottom: '15px'
  },
  courseStats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px',
    marginBottom: '15px',
    paddingBottom: '15px',
    borderBottom: '1px solid #ecf0f1'
  },
  deleteBtn: {
    width: '100%',
    padding: '8px 16px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '12px'
  }
};

export default AdminManageCourses;

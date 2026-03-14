import React, { useState, useEffect } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import courseService from '../../services/courseService';
import authService from '../../services/authService';
import '../../styles/Dashboard.css';

/**
 * Instructor Manage Courses Page
 * Edit and manage instructor's courses
 */

const InstructorManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await courseService.getCoursesByInstructor(user.id);
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course) => {
    setEditingId(course._id);
    setEditData(course);
  };

  const handleSave = async () => {
    try {
      await courseService.updateCourse(editingId, editData);
      setCourses(courses.map(c => c._id === editingId ? { ...editData } : c));
      setEditingId(null);
    } catch (err) {
      setError('Failed to update course');
    }
  };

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
          <h1>Manage Courses</h1>
          <p>Edit and delete your courses</p>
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
        ) : courses.length > 0 ? (
          <div style={styles.coursesList}>
            {courses.map(course => (
              <div key={course._id} style={styles.courseItem}>
                {editingId === course._id ? (
                  <div style={styles.editForm}>
                    <div style={styles.formGroup}>
                      <label>Title</label>
                      <input
                        type="text"
                        value={editData.title || ''}
                        onChange={(e) => setEditData({...editData, title: e.target.value})}
                        style={styles.input}
                      />
                    </div>
                    <div style={styles.formGroup}>
                      <label>Description</label>
                      <textarea
                        value={editData.description || ''}
                        onChange={(e) => setEditData({...editData, description: e.target.value})}
                        style={styles.textarea}
                        rows="4"
                      />
                    </div>
                    <div style={styles.formActions}>
                      <button onClick={handleSave} style={styles.saveBtn}>Save</button>
                      <button onClick={() => setEditingId(null)} style={styles.cancelBtn}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={styles.courseInfo}>
                      <h3>{course.title}</h3>
                      <p>{course.description}</p>
                      <div style={styles.courseMeta}>
                        <span>📚 {course.lessons?.length || 0} lessons</span>
                        <span>👥 {course.enrolledStudents?.length || 0} students</span>
                        <span>${course.price}</span>
                      </div>
                    </div>
                    <div style={styles.courseActions}>
                      <button onClick={() => handleEdit(course)} style={styles.editBtn}>Edit</button>
                      <button onClick={() => handleDelete(course._id)} style={styles.deleteBtn}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No courses yet</p>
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
  alert: {
    padding: '15px',
    marginBottom: '20px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '5px',
    borderLeft: '4px solid #dc3545'
  },
  coursesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  courseItem: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  courseInfo: {
    marginBottom: '15px'
  },
  courseMeta: {
    display: 'flex',
    gap: '15px',
    fontSize: '12px',
    color: '#7f8c8d',
    marginTop: '10px'
  },
  courseActions: {
    display: 'flex',
    gap: '10px'
  },
  editBtn: {
    padding: '8px 16px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600'
  },
  deleteBtn: {
    padding: '8px 16px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600'
  },
  editForm: {
    marginBottom: '15px'
  },
  formGroup: {
    marginBottom: '15px'
  },
  input: {
    width: '100%',
    padding: '8px 12px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '5px'
  },
  textarea: {
    width: '100%',
    padding: '8px 12px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '5px',
    fontFamily: 'inherit'
  },
  formActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px'
  },
  saveBtn: {
    flex: 1,
    padding: '8px 16px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  cancelBtn: {
    flex: 1,
    padding: '8px 16px',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600'
  }
};

export default InstructorManageCourses;

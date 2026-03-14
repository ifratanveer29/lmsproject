import React, { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import courseService from '../../services/courseService';
import '../../styles/Dashboard.css';

/**
 * Instructor Create Course Page
 * Form to create new courses
 */

const InstructorCreateCourse = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Programming',
    price: 0,
    lessons: []
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const categories = [
    'Programming',
    'Web Development',
    'Data Science',
    'Design',
    'Business',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await courseService.createCourse(formData);
      setMessage({ type: 'success', text: 'Course created successfully!' });
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: 'Programming',
        price: 0,
        lessons: []
      });

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to create course' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Create New Course</h1>
          <p>Launch a new course for your students</p>
        </div>

        {message.text && (
          <div style={{
            ...styles.alert,
            backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
            color: message.type === 'success' ? '#155724' : '#721c24',
            borderColor: message.type === 'success' ? '#28a745' : '#dc3545'
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label>Course Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter course title"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your course"
              required
              style={styles.textarea}
              rows="6"
            />
          </div>

          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                style={styles.input}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label>Price ($)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0 for free"
                min="0"
                step="0.01"
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.infoBox}>
            <h4>💡 Quick Tips</h4>
            <ul>
              <li>Use a clear and descriptive course title</li>
              <li>Write a detailed description of what students will learn</li>
              <li>You can add lessons after creating the course</li>
              <li>Set price to 0 to offer your course for free</li>
            </ul>
          </div>

          <button
            type="submit"
            style={{...styles.submitBtn, opacity: loading ? 0.6 : 1}}
            disabled={loading}
          >
            {loading ? 'Creating Course...' : 'Create Course'}
          </button>
        </form>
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
    borderRadius: '5px',
    borderLeft: '4px solid'
  },
  form: {
    maxWidth: '600px'
  },
  formGroup: {
    marginBottom: '20px'
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  },
  input: {
    width: '100%',
    padding: '10px 15px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '8px'
  },
  textarea: {
    width: '100%',
    padding: '10px 15px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '8px',
    fontFamily: 'inherit'
  },
  infoBox: {
    backgroundColor: '#ecf0f1',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    borderLeft: '4px solid #667eea'
  },
  submitBtn: {
    padding: '12px 30px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '16px',
    width: '100%'
  }
};

export default InstructorCreateCourse;

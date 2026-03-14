import React, { useState, useEffect } from 'react';
import CourseCard from '../components/CourseCard';
import courseService from '../services/courseService';
import '../styles/App.css';

/**
 * Courses Page
 * Displays all available courses
 */

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'all',
    'Programming',
    'Web Development',
    'Data Science',
    'Design',
    'Business',
    'Other'
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await courseService.getAllCourses();
      setCourses(response.data);
      setFilteredCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    filterCourses();
  }, [searchTerm, selectedCategory, courses]);

  const filterCourses = () => {
    let filtered = courses;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    setFilteredCourses(filtered);
  };

  return (
    <div className="page-container">
      <div style={styles.header}>
        <h1>Explore Courses</h1>
        <p>Browse our comprehensive collection of courses</p>
      </div>

      <div style={styles.filtersContainer}>
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.categoryFilter}>
          <label>Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={styles.filterSelect}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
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
        <>
          <p style={styles.resultsCount}>
            Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-3">
            {filteredCourses.map(course => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <p>No courses found matching your criteria</p>
          <p style={{ fontSize: '14px', marginTop: '10px' }}>
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    paddingBottom: '20px',
    borderBottom: '2px solid #ecf0f1'
  },
  headerTitle: {
    fontSize: '32px',
    color: '#2c3e50',
    marginBottom: '10px'
  },
  headerSubtitle: {
    fontSize: '16px',
    color: '#7f8c8d'
  },
  filtersContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 200px',
    gap: '20px',
    marginBottom: '30px',
    alignItems: 'end'
  },
  searchBox: {
    position: 'relative'
  },
  searchInput: {
    width: '100%',
    padding: '12px 15px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px',
    transition: 'all 0.3s ease'
  },
  categoryFilter: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  filterSelect: {
    padding: '10px 15px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px'
  },
  resultsCount: {
    color: '#7f8c8d',
    fontSize: '14px',
    marginBottom: '20px'
  },
  alert: {
    padding: '15px',
    marginBottom: '20px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '5px',
    border: '1px solid #f5c6cb'
  }
};

export default Courses;

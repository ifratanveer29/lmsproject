import React, { useState, useEffect } from 'react';import React, { useState, useEffect } from 'react';





























































































































































































































































export default AdminDashboard;};  }    borderBottom: '1px solid #ecf0f1'    padding: '10px 0',    justifyContent: 'space-between',    display: 'flex',  statusItem: {  },    marginTop: '15px'  statusList: {  },    transition: 'width 0.3s ease'    height: '100%',  miniBarFill: {  },    overflow: 'hidden'    marginTop: '5px',    borderRadius: '10px',    backgroundColor: '#ecf0f1',    height: '6px',  miniBar: {  },    marginBottom: '15px'  distributionItem: {  },    marginTop: '15px'  distribution: {  },    borderLeft: '4px solid #667eea'    borderRadius: '8px',    padding: '20px',    backgroundColor: '#f9f9f9',  insightCard: {  },    marginTop: '20px'    gap: '20px',    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',    display: 'grid',  insightsGrid: {  },    marginTop: '40px'  section: {  },    borderLeft: '4px solid #dc3545'    borderRadius: '5px',    color: '#721c24',    backgroundColor: '#f8d7da',    marginBottom: '20px',    padding: '15px',  alert: {  },    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'    textAlign: 'center',    borderRadius: '10px',    padding: '25px',    color: 'white',  statCard: {  },    marginBottom: '40px'    gap: '20px',    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',    display: 'grid',  extraStatsGrid: {  },    marginBottom: '20px'    gap: '20px',    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',    display: 'grid',  statsGrid: {  },    borderBottom: '2px solid #ecf0f1'    paddingBottom: '20px',    marginBottom: '30px',  header: {  },    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'    padding: '30px',    borderRadius: '10px',    backgroundColor: 'white',  content: {  },    padding: '40px 20px'    margin: '0 auto',    maxWidth: '1400px',    gap: '30px',    gridTemplateColumns: '250px 1fr',    display: 'grid',  container: {const styles = {};  );    </div>      </div>        )}          </>            </section>              </div>                </div>                  </div>                    </div>                      <strong>{stats.instructorCount}</strong>                      <span>👥 Platform Instructors</span>                    <div style={styles.statusItem}>                    </div>                      <strong>{stats.totalCourses}</strong>                      <span>📚 Available Courses</span>                    <div style={styles.statusItem}>                    </div>                      <strong>{stats.totalUsers}</strong>                      <span>🟢 Active Users</span>                    <div style={styles.statusItem}>                  <div style={styles.statusList}>                  <h4>Platform Status</h4>                <div style={styles.insightCard}>                </div>                  </div>                    </div>                      </div>                        }} />                          backgroundColor: '#27ae60'                          width: `${(stats.adminCount / stats.totalUsers) * 100}%`,                          ...styles.miniBarFill,                        <div style={{                      <div style={styles.miniBar}>                      <span>Admins: {((stats.adminCount / stats.totalUsers) * 100).toFixed(0)}%</span>                    <div style={styles.distributionItem}>                    </div>                      </div>                        }} />                          backgroundColor: '#ff6b6b'                          width: `${(stats.instructorCount / stats.totalUsers) * 100}%`,                          ...styles.miniBarFill,                        <div style={{                      <div style={styles.miniBar}>                      <span>Instructors: {((stats.instructorCount / stats.totalUsers) * 100).toFixed(0)}%</span>                    <div style={styles.distributionItem}>                    </div>                      </div>                        }} />                          backgroundColor: '#3498db'                          width: `${(stats.studentCount / stats.totalUsers) * 100}%`,                          ...styles.miniBarFill,                        <div style={{                      <div style={styles.miniBar}>                      <span>Students: {((stats.studentCount / stats.totalUsers) * 100).toFixed(0)}%</span>                    <div style={styles.distributionItem}>                  <div style={styles.distribution}>                  <h4>User Distribution</h4>                <div style={styles.insightCard}>              <div style={styles.insightsGrid}>              <h2>📊 Quick Insights</h2>            <section style={styles.section}>            )}              </div>                {error}              <div style={styles.alert}>            {error && (            </div>              </div>                <p>Total Courses</p>                <h3>{stats.totalCourses}</h3>              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}>            <div style={styles.extraStatsGrid}>            </div>              </div>                <p>Admins</p>                <h3>{stats.adminCount}</h3>              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>              </div>                <p>Instructors</p>                <h3>{stats.instructorCount}</h3>              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>              </div>                <p>Students</p>                <h3>{stats.studentCount}</h3>              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>              </div>                <p>Total Users</p>                <h3>{stats.totalUsers}</h3>              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>            <div style={styles.statsGrid}>          <>        ) : (          </div>            <p>Loading dashboard...</p>            <div className="loading-spinner"></div>          <div className="loading-container">        {loading ? (        </div>          <p>System overview and management</p>          <h1>Welcome, {user?.name}! 👋</h1>        <div style={styles.header}>      <div style={styles.content}>      <DashboardSidebar />    <div style={styles.container}>  return (  };    }      setLoading(false);    } finally {      console.error(err);      setError('Failed to load dashboard statistics');    } catch (err) {      setError(null);      });        totalCourses: coursesRes.data.length        ...userStatsRes.data,      setStats({      ]);        courseService.getAllCourses()        userService.getUserStats(),      const [userStatsRes, coursesRes] = await Promise.all([      setLoading(true);    try {  const fetchDashboardStats = async () => {  }, []);    fetchDashboardStats();  useEffect(() => {  const user = authService.getCurrentUser();  const [error, setError] = useState(null);  const [loading, setLoading] = useState(true);  });    totalCourses: 0    adminCount: 0,    instructorCount: 0,    studentCount: 0,    totalUsers: 0,  const [stats, setStats] = useState({const AdminDashboard = () => { */ * Main admin dashboard page * Admin Dashboard/**import '../../styles/Dashboard.css';import authService from '../../services/authService';import courseService from '../../services/courseService';import userService from '../../services/userService';import DashboardSidebar from '../../components/DashboardSidebar';import DashboardSidebar from '../../components/DashboardSidebar';
import courseService from '../../services/courseService';
import authService from '../../services/authService';
import '../../styles/Dashboard.css';

/**
 * Instructor Dashboard
 * Main instructor dashboard page
 */

const InstructorDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchInstructorCourses();
  }, []);

  const fetchInstructorCourses = async () => {
    try {
      setLoading(true);
      const response = await courseService.getCoursesByInstructor(user.id);
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load your courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalStudents = courses.reduce(
    (sum, course) => sum + (course.enrolledStudents?.length || 0),
    0
  );

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Welcome, {user?.name}! 👋</h1>
          <p>Manage your courses and track student progress</p>
        </div>

        <div style={styles.statsGrid}>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
            <h3>{courses.length}</h3>
            <p>Courses Created</p>
          </div>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
            <h3>{totalStudents}</h3>
            <p>Total Students</p>
          </div>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
            <h3>
              {Math.round(courses.reduce((sum, c) => sum + (c.rating || 0), 0) / (courses.length || 1) * 10) / 10}
            </h3>
            <p>Average Rating</p>
          </div>
          <div style={{...styles.statCard, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
            <h3>{courses.reduce((sum, c) => sum + (c.lessons?.length || 0), 0)}</h3>
            <p>Total Lessons</p>
          </div>
        </div>

        {error && (
          <div style={styles.alert}>
            {error}
          </div>
        )}

        <section style={styles.section}>
          <h2>📚 Your Courses</h2>
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading your courses...</p>
            </div>
          ) : courses.length > 0 ? (
            <div style={styles.coursesGrid}>
              {courses.map(course => (
                <div key={course._id} style={styles.courseCard}>
                  <div style={styles.courseHeader}>
                    <h3>{course.title}</h3>
                    <span style={styles.courseCategory}>{course.category}</span>
                  </div>
                  <p style={styles.courseDesc}>{course.description}</p>
                  <div style={styles.courseStats}>
                    <div>
                      <span>👥 Students:</span>
                      <strong>{course.enrolledStudents?.length || 0}</strong>
                    </div>
                    <div>
                      <span>📖 Lessons:</span>
                      <strong>{course.lessons?.length || 0}</strong>
                    </div>
                    <div>
                      <span>⭐ Rating:</span>
                      <strong>{course.rating || 0}/5</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>You haven't created any courses yet</p>
              <p style={{ fontSize: '14px', marginTop: '10px' }}>
                Start creating courses to share your knowledge!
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
  courseCategory: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600'
  },
  courseDesc: {
    color: '#7f8c8d',
    fontSize: '13px',
    marginBottom: '15px'
  },
  courseStats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #ecf0f1'
  }
};

export default InstructorDashboard;

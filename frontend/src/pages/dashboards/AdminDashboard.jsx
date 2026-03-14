import React, { useState, useEffect } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import userService from '../../services/userService';
import courseService from '../../services/courseService';
import authService from '../../services/authService';
import '../../styles/Dashboard.css';

/**
 * Admin Dashboard
 * Main admin dashboard page (moved to separate file)
 */

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    studentCount: 0,
    instructorCount: 0,
    adminCount: 0,
    totalCourses: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const [userStatsRes, coursesRes] = await Promise.all([
        userService.getUserStats(),
        courseService.getAllCourses()
      ]);

      setStats({
        ...userStatsRes.data,
        totalCourses: coursesRes.data.length
      });
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Welcome, {user?.name}! 👋</h1>
          <p>System overview and management</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        ) : (
          <>
            <div style={styles.statsGrid}>
              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                <h3>{stats.totalUsers}</h3>
                <p>Total Users</p>
              </div>
              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
                <h3>{stats.studentCount}</h3>
                <p>Students</p>
              </div>
              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
                <h3>{stats.instructorCount}</h3>
                <p>Instructors</p>
              </div>
              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
                <h3>{stats.adminCount}</h3>
                <p>Admins</p>
              </div>
            </div>

            <div style={styles.extraStatsGrid}>
              <div style={{...styles.statCard, background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}>
                <h3>{stats.totalCourses}</h3>
                <p>Total Courses</p>
              </div>
            </div>

            {error && (
              <div style={styles.alert}>
                {error}
              </div>
            )}

            <section style={styles.section}>
              <h2>📊 Quick Insights</h2>
              <div style={styles.insightsGrid}>
                <div style={styles.insightCard}>
                  <h4>User Distribution</h4>
                  <div style={styles.distribution}>
                    <div style={styles.distributionItem}>
                      <span>Students: {((stats.studentCount / stats.totalUsers) * 100).toFixed(0)}%</span>
                      <div style={styles.miniBar}>
                        <div style={{
                          ...styles.miniBarFill,
                          width: `${(stats.studentCount / stats.totalUsers) * 100}%`,
                          backgroundColor: '#3498db'
                        }} />
                      </div>
                    </div>
                    <div style={styles.distributionItem}>
                      <span>Instructors: {((stats.instructorCount / stats.totalUsers) * 100).toFixed(0)}%</span>
                      <div style={styles.miniBar}>
                        <div style={{
                          ...styles.miniBarFill,
                          width: `${(stats.instructorCount / stats.totalUsers) * 100}%`,
                          backgroundColor: '#ff6b6b'
                        }} />
                      </div>
                    </div>
                    <div style={styles.distributionItem}>
                      <span>Admins: {((stats.adminCount / stats.totalUsers) * 100).toFixed(0)}%</span>
                      <div style={styles.miniBar}>
                        <div style={{
                          ...styles.miniBarFill,
                          width: `${(stats.adminCount / stats.totalUsers) * 100}%`,
                          backgroundColor: '#27ae60'
                        }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div style={styles.insightCard}>
                  <h4>Platform Status</h4>
                  <div style={styles.statusList}>
                    <div style={styles.statusItem}>
                      <span>🟢 Active Users</span>
                      <strong>{stats.totalUsers}</strong>
                    </div>
                    <div style={styles.statusItem}>
                      <span>📚 Available Courses</span>
                      <strong>{stats.totalCourses}</strong>
                    </div>
                    <div style={styles.statusItem}>
                      <span>👥 Platform Instructors</span>
                      <strong>{stats.instructorCount}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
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
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  },
  extraStatsGrid: {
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
    marginTop: '40px'
  },
  insightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  },
  insightCard: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  distribution: {
    marginTop: '15px'
  },
  distributionItem: {
    marginBottom: '15px'
  },
  miniBar: {
    height: '6px',
    backgroundColor: '#ecf0f1',
    borderRadius: '10px',
    marginTop: '5px',
    overflow: 'hidden'
  },
  miniBarFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  statusList: {
    marginTop: '15px'
  },
  statusItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #ecf0f1'
  }
};

export default AdminDashboard;

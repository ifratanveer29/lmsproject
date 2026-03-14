import React, { useState, useEffect } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import userService from '../../services/userService';
import '../../styles/Dashboard.css';

/**
 * Admin Manage Users Page
 * View and manage system users
 */

const AdminManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAllUsers();
      setUsers(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    if (filter === 'all') return true;
    return user.role === filter;
  });

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.deleteUser(userId);
        setUsers(users.filter(u => u._id !== userId));
      } catch (err) {
        setError('Failed to delete user');
      }
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'admin':
        return '#e74c3c';
      case 'instructor':
        return '#3498db';
      case 'student':
        return '#27ae60';
      default:
        return '#95a5a6';
    }
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Manage Users</h1>
          <p>View and manage all system users</p>
        </div>

        <div style={styles.filterButtons}>
          {['all', 'student', 'instructor', 'admin'].map(f => (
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
              {' '}({users.filter(u => f === 'all' || u.role === f).length})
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
            <p>Loading users...</p>
          </div>
        ) : filteredUsers.length > 0 ? (
          <div style={styles.usersTable}>
            <div style={styles.tableHeader}>
              <div style={styles.col1}>Name</div>
              <div style={styles.col2}>Email</div>
              <div style={styles.col3}>Role</div>
              <div style={styles.col4}>Actions</div>
            </div>
            {filteredUsers.map(user => (
              <div key={user._id} style={styles.tableRow}>
                <div style={styles.col1}>{user.name}</div>
                <div style={styles.col2}>{user.email}</div>
                <div style={styles.col3}>
                  <span style={{
                    ...styles.roleBadge,
                    backgroundColor: getRoleBadgeColor(user.role)
                  }}>
                    {user.role}
                  </span>
                </div>
                <div style={styles.col4}>
                  <button
                    onClick={() => handleDelete(user._id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No users found</p>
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
  usersTable: {
    border: '1px solid #ecf0f1',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr 150px 120px',
    gap: '15px',
    backgroundColor: '#667eea',
    color: 'white',
    padding: '15px',
    fontWeight: '600'
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr 150px 120px',
    gap: '15px',
    padding: '15px',
    borderBottom: '1px solid #ecf0f1',
    alignItems: 'center'
  },
  col1: {},
  col2: {},
  col3: {},
  col4: {},
  roleBadge: {
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-block'
  },
  deleteBtn: {
    padding: '6px 12px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600',
    width: '100%'
  }
};

export default AdminManageUsers;

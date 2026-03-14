import React, { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import authService from '../../services/authService';
import userService from '../../services/userService';
import '../../styles/Dashboard.css';

/**
 * Student Profile Page
 * View and edit student profile
 */

const StudentProfile = () => {
  const user = authService.getCurrentUser();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await userService.updateUser(user.id, profileData);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
      
      // Update stored user data
      const updatedUser = { ...user, ...profileData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <DashboardSidebar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>My Profile</h1>
          <p>View and manage your account information</p>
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

        <div style={styles.profileCard}>
          <div style={styles.profileHeader}>
            <div style={styles.avatar}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={styles.profileInfo}>
              <h2>{user?.name}</h2>
              <p>{user?.email}</p>
              <span style={styles.role}>Student</span>
            </div>
          </div>

          {!isEditing ? (
            <>
              <div style={styles.infoSection}>
                <h3>Account Information</h3>
                <div style={styles.infoItem}>
                  <label>Full Name</label>
                  <p>{profileData.name}</p>
                </div>
                <div style={styles.infoItem}>
                  <label>Email Address</label>
                  <p>{profileData.email}</p>
                </div>
                <div style={styles.infoItem}>
                  <label>Account Type</label>
                  <p>Student</p>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                style={styles.editBtn}
              >
                Edit Profile
              </button>
            </>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={profileData.name}
                  onChange={handleChange}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleChange}
                  style={styles.input}
                  disabled
                  title="Email cannot be changed"
                />
              </div>

              <div style={styles.formActions}>
                <button
                  type="submit"
                  style={styles.saveBtn}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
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
  profileCard: {
    backgroundColor: '#f9f9f9',
    padding: '30px',
    borderRadius: '8px'
  },
  profileHeader: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
    paddingBottom: '30px',
    borderBottom: '1px solid #ecf0f1'
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    fontWeight: 'bold',
    flexShrink: 0
  },
  profileInfo: {
    flex: 1
  },
  role: {
    display: 'inline-block',
    backgroundColor: '#667eea',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    marginTop: '8px'
  },
  infoSection: {
    marginBottom: '30px'
  },
  infoItem: {
    marginBottom: '20px'
  },
  editBtn: {
    padding: '10px 20px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  form: {
    marginTop: '20px'
  },
  formGroup: {
    marginBottom: '20px'
  },
  input: {
    width: '100%',
    padding: '10px 15px',
    border: '2px solid #ecf0f1',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '8px'
  },
  formActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '30px'
  },
  saveBtn: {
    flex: 1,
    padding: '10px 20px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  cancelBtn: {
    flex: 1,
    padding: '10px 20px',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600'
  }
};

export default StudentProfile;

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import authService from '../services/authService';
import '../styles/DashboardSidebar.css';

/**
 * Dashboard Sidebar Component
 * Navigation sidebar for dashboard pages
 */

const DashboardSidebar = () => {
  const location = useLocation();
  const user = authService.getCurrentUser();

  const isActive = (path) => location.pathname.includes(path);

  const renderMenuItems = () => {
    if (user?.role === 'student') {
      return (
        <>
          <Link
            to="/dashboard/student"
            className={isActive('/student') ? 'sidebar-item active' : 'sidebar-item'}
          >
            📊 Dashboard
          </Link>
          <Link
            to="/dashboard/student/my-courses"
            className={isActive('/my-courses') ? 'sidebar-item active' : 'sidebar-item'}
          >
            📚 My Courses
          </Link>
          <Link
            to="/dashboard/student/profile"
            className={isActive('/profile') ? 'sidebar-item active' : 'sidebar-item'}
          >
            👤 Profile
          </Link>
        </>
      );
    }

    if (user?.role === 'instructor') {
      return (
        <>
          <Link
            to="/dashboard/instructor"
            className={isActive('/instructor') ? 'sidebar-item active' : 'sidebar-item'}
          >
            📊 Dashboard
          </Link>
          <Link
            to="/dashboard/instructor/create-course"
            className={isActive('/create-course') ? 'sidebar-item active' : 'sidebar-item'}
          >
            ➕ Create Course
          </Link>
          <Link
            to="/dashboard/instructor/manage-courses"
            className={isActive('/manage-courses') ? 'sidebar-item active' : 'sidebar-item'}
          >
            ⚙️ Manage Courses
          </Link>
        </>
      );
    }

    if (user?.role === 'admin') {
      return (
        <>
          <Link
            to="/dashboard/admin"
            className={isActive('/admin') ? 'sidebar-item active' : 'sidebar-item'}
          >
            📊 Dashboard
          </Link>
          <Link
            to="/dashboard/admin/users"
            className={isActive('/users') ? 'sidebar-item active' : 'sidebar-item'}
          >
            👥 Manage Users
          </Link>
          <Link
            to="/dashboard/admin/courses"
            className={isActive('/courses') ? 'sidebar-item active' : 'sidebar-item'}
          >
            📚 Manage Courses
          </Link>
          <Link
            to="/dashboard/admin/analytics"
            className={isActive('/analytics') ? 'sidebar-item active' : 'sidebar-item'}
          >
            📈 Analytics
          </Link>
        </>
      );
    }
  };

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-header">
        <h3>👤 Hello, {user?.name}</h3>
        <p className="sidebar-role">Role: {user?.role}</p>
      </div>
      <nav className="sidebar-nav">{renderMenuItems()}</nav>
    </aside>
  );
};

export default DashboardSidebar;

import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import '../styles/Navbar.css';

/**
 * Navigation Bar Component
 * Displays navigation links and user menu
 */

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📚 LMS
        </Link>

        <ul className="navbar-menu">
          <li>
            <Link
              to="/"
              className={isActive('/') ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={isActive('/about') ? 'active' : ''}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/courses"
              className={isActive('/courses') ? 'active' : ''}
            >
              Courses
            </Link>
          </li>

          {user ? (
            <>
              <li>
                <Link
                  to={
                    user.role === 'student'
                      ? '/dashboard/student'
                      : user.role === 'instructor'
                      ? '/dashboard/instructor'
                      : '/dashboard/admin'
                  }
                  className="dashboard-link"
                >
                  Dashboard
                </Link>
              </li>
              <li className="user-menu">
                <span className="user-name">👤 {user.name}</span>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  className={isActive('/login') ? 'active' : ''}
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className={`register-link ${isActive('/register') ? 'active' : ''}`}
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

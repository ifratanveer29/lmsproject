import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Login from './pages/Login';
import Register from './pages/Register';

// Dashboard Pages
import StudentDashboard from './pages/dashboards/StudentDashboard';
import InstructorDashboard from './pages/dashboards/InstructorDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

// Dashboard SubPages
import StudentMyCourses from './pages/dashboards/pages/StudentMyCourses';
import StudentProfile from './pages/dashboards/pages/StudentProfile';
import InstructorCreateCourse from './pages/dashboards/pages/InstructorCreateCourse';
import InstructorManageCourses from './pages/dashboards/pages/InstructorManageCourses';
import AdminManageUsers from './pages/dashboards/pages/AdminManageUsers';
import AdminManageCourses from './pages/dashboards/pages/AdminManageCourses';
import AdminAnalytics from './pages/dashboards/pages/AdminAnalytics';

/**
 * Main App Component
 * Central routing hub for the application
 */

function App() {
  const [loading, setLoading] = useState(false);

  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="app-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student Dashboard Routes */}
            <Route
              path="/dashboard/student"
              element={
                <ProtectedRoute requiredRole="student">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/student/my-courses"
              element={
                <ProtectedRoute requiredRole="student">
                  <StudentMyCourses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/student/profile"
              element={
                <ProtectedRoute requiredRole="student">
                  <StudentProfile />
                </ProtectedRoute>
              }
            />

            {/* Instructor Dashboard Routes */}
            <Route
              path="/dashboard/instructor"
              element={
                <ProtectedRoute requiredRole="instructor">
                  <InstructorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/instructor/create-course"
              element={
                <ProtectedRoute requiredRole="instructor">
                  <InstructorCreateCourse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/instructor/manage-courses"
              element={
                <ProtectedRoute requiredRole="instructor">
                  <InstructorManageCourses />
                </ProtectedRoute>
              }
            />

            {/* Admin Dashboard Routes */}
            <Route
              path="/dashboard/admin"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/admin/users"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/admin/courses"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminManageCourses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/admin/analytics"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminAnalytics />
                </ProtectedRoute>
              }
            />

            {/* 404 Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

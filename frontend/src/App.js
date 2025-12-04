import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'; // Removed BrowserRouter
import axios from 'axios';
import './App.css';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import CourseListPage from './components/CourseListPage';
import AdminDashboard from './components/AdminDashboard';
import CourseManagementPage from './components/CourseManagementPage';
import StudentManagementPage from './components/StudentManagementPage';
import ReportGenerationPage from './components/ReportGenerationPage';
import FacultyDashboard from './components/FacultyDashboard';

const API_URL = 'http://127.0.0.1:8000';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Developer Mode Bypass
    if (process.env.REACT_APP_DEVELOPER_MODE === 'true') {
      localStorage.setItem('token', 'mock-developer-token'); // Set a mock token
      setUser({
        admin_id: 1,
        email: "developer@example.com",
        name: "Developer Admin"
      });
      setLoading(false);
      navigate('/admin'); // Redirect to admin dashboard
      return; // Prevent further execution of useEffect for regular auth
    }

    const token = localStorage.getItem('token');
    if (token) {
      axios.get(`${API_URL}/api/v1/auth/users/me`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(response => {
        setUser(response.data);
      }).catch(() => {
        localStorage.removeItem('token');
      }).finally(() => {
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [navigate]);

  const PrivateRoute = ({ children, role }) => {
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    
    const userRole = user.admin_id ? 'admin' : (user.faculty_id ? 'faculty' : 'student');
    if (role && userRole !== role) return <Navigate to="/" />;

    return children;
  };
  
  return (
    <div className="App"> {/* Removed <Router> */}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/courses" element={<PrivateRoute><CourseListPage /></PrivateRoute>} />
        
        <Route path="/admin" element={
          <PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>
        } />
        <Route path="/admin/courses" element={
          <PrivateRoute role="admin"><CourseManagementPage /></PrivateRoute>
        } />
        <Route path="/admin/students" element={
          <PrivateRoute role="admin"><StudentManagementPage /></PrivateRoute>
        } />
        <Route path="/admin/reports" element={
          <PrivateRoute role="admin"><ReportGenerationPage /></PrivateRoute>
        } />

        <Route path="/faculty" element={
          <PrivateRoute role="faculty"><FacultyDashboard /></PrivateRoute>
        } />

        <Route path="/" element={
          <PrivateRoute>
            {user && user.admin_id ? <Navigate to="/admin" /> :
             user && user.faculty_id ? <Navigate to="/faculty" /> :
             <Dashboard />}
          </PrivateRoute>
        } />

      </Routes>
    </div>
  );
}

export default App;
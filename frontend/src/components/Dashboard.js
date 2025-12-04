import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

const API_URL = 'http://127.0.0.1:8000';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [token] = useState(localStorage.getItem('token'));

    useEffect(() => {
        if (!token) {
            window.location.href = '/login';
            return;
        }

        const fetchData = async () => {
            try {
                const userResponse = await axios.get(`${API_URL}/api/v1/auth/users/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(userResponse.data);

                const enrollmentsResponse = await axios.get(`${API_URL}/api/v1/students/me/enrollments`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setEnrollments(enrollmentsResponse.data);

            } catch (error) {
                console.error("Failed to fetch data", error);
                // Optionally handle token expiration
                localStorage.removeItem('token');
                window.location.href = '/login';
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <nav className="navbar">
                <div className="nav-brand">CRMS</div>
                <ul className="nav-links">
                    <li><Link to="/">Dashboard</Link></li>
                    <li><Link to="/courses">Courses</Link></li>
                </ul>
                <button onClick={handleLogout} className="logout-button">Logout</button>
            </nav>
            <div className="dashboard-content">
                <h1>Welcome, {user?.name}!</h1>
                <h2>Your Enrolled Courses</h2>
                <div className="enrolled-courses-list">
                    {enrollments.length > 0 ? (
                        enrollments.map(enrollment => (
                            <div key={enrollment.enrollment_id} className="course-card">
                                <h3>{enrollment.schedule.course.name}</h3>
                                <p><strong>Course ID:</strong> {enrollment.schedule.course.course_id}</p>
                                <p><strong>Schedule:</strong> {enrollment.schedule.days} {enrollment.schedule.start_time} - {enrollment.schedule.end_time}</p>
                                <p><strong>Enrolled on:</strong> {new Date(enrollment.enrollment_date).toLocaleDateString()}</p>
                            </div>
                        ))
                    ) : (
                        <p>You are not enrolled in any courses.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

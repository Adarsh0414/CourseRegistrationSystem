import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './FacultyDashboard.css';

const API_URL = 'http://127.0.0.1:8000';

const FacultyDashboard = () => {
    const [facultyInfo, setFacultyInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFacultyInfo = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            try {
                // Assuming there's an endpoint to get current faculty info
                const response = await axios.get(`${API_URL}/api/v1/faculty/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setFacultyInfo(response.data);
            } catch (error) {
                console.error('Error fetching faculty information:', error);
                localStorage.removeItem('token');
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };

        fetchFacultyInfo();
    }, [navigate]);

    if (loading) {
        return <div className="faculty-dashboard-container">Loading faculty dashboard...</div>;
    }

    if (!facultyInfo) {
        return <div className="faculty-dashboard-container">Unable to load faculty information. Please log in again.</div>;
    }

    return (
        <div className="faculty-dashboard-container">
            <h1>Welcome, {facultyInfo.full_name || 'Faculty Member'}!</h1>
            <p><strong>Email:</strong> {facultyInfo.email}</p>
            <nav className="faculty-nav">
                <ul>
                    <li><Link to="/faculty/courses">View Assigned Courses</Link></li>
                    {/* Add more faculty-specific links here, e.g., to upload grades */}
                </ul>
            </nav>
            {/* Faculty specific content here */}
            <p>This is your faculty dashboard. You can view your assigned courses and manage related activities.</p>
        </div>
    );
};

export default FacultyDashboard;

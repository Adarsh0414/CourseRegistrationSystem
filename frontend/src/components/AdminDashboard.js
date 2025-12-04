import React from 'react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
    return (
        <div className="admin-dashboard-container">
            <h1>Admin Dashboard</h1>
            <nav>
                <ul>
                    <li><Link to="/admin/courses">Manage Courses</Link></li>
                    <li><Link to="/admin/students">Manage Students</Link></li>
                    <li><Link to="/admin/reports">Generate Reports</Link></li>
                </ul>
            </nav>
            {/* Admin specific content here */}
            <p>Welcome to the Admin Dashboard. Use the navigation to manage the system.</p>
        </div>
    );
};

export default AdminDashboard;
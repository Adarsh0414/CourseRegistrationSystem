import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './StudentManagementPage.css';

const StudentManagementPage = () => {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    const fetchStudents = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/v1/students/', { // Assuming an admin endpoint for all students
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching students:', error);
            // Handle error, e.g., redirect to login if token is invalid
        }
    };

    // Placeholder for student management actions (add, edit, delete)
    // These would require additional backend endpoints and forms

    return (
        <div className="student-management-container">
            <h1>Student Management</h1>
            <p>This page will allow administrators to manage student accounts (add, edit, delete).</p>

            <h2>All Students</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        {/* Add more student fields as needed */}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.full_name}</td>
                            <td>{student.email}</td>
                            <td>
                                <button onClick={() => alert(`Edit student ${student.full_name}`)}>Edit</button>
                                <button onClick={() => alert(`Delete student ${student.full_name}`)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentManagementPage;

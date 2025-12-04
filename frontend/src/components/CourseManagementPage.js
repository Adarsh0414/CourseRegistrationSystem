import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CourseManagementPage.css';

const CourseManagementPage = () => {
    const [courses, setCourses] = useState([]);
    const [newCourse, setNewCourse] = useState({
        name: '',
        code: '',
        description: '',
        credits: 0,
        faculty_id: 1, // Default to a faculty ID for now
        semester: '',
        prerequisites: [],
        capacity: 0,
    });
    const [editingCourse, setEditingCourse] = useState(null);
    const navigate = useNavigate();

    const fetchCourses = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/v1/courses/', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
            // Handle error, e.g., redirect to login if token is invalid
        }
    };

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses, navigate]); // Added navigate to dependencies as well

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (editingCourse) {
            setEditingCourse({ ...editingCourse, [name]: value });
        } else {
            setNewCourse({ ...newCourse, [name]: value });
        }
    };

    const handleCreateCourse = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) return;
        try {
            await axios.post('http://127.0.0.1:8000/api/v1/courses/', newCourse, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setNewCourse({
                name: '',
                code: '',
                description: '',
                credits: 0,
                faculty_id: 1,
                semester: '',
                prerequisites: [],
                capacity: 0,
            });
            fetchCourses();
        } catch (error) {
            console.error('Error creating course:', error);
        }
    };

    const handleUpdateCourse = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) return;
        try {
            await axios.put(`http://127.0.0.1:8000/api/v1/courses/${editingCourse.id}`, editingCourse, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setEditingCourse(null);
            fetchCourses();
        } catch (error) {
            console.error('Error updating course:', error);
        }
    };

    const handleDeleteCourse = async (courseId) => {
        const token = localStorage.getItem('token');
        if (!token) return;
        try {
            await axios.delete(`http://127.0.0.1:8000/api/v1/courses/${courseId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            fetchCourses();
        } catch (error) {
            console.error('Error deleting course:', error);
        }
    };

    return (
        <div className="course-management-container">
            <h1>Course Management</h1>

            <h2>{editingCourse ? 'Edit Course' : 'Create New Course'}</h2>
            <form onSubmit={editingCourse ? handleUpdateCourse : handleCreateCourse}>
                <input
                    type="text"
                    name="name"
                    placeholder="Course Name"
                    value={editingCourse ? editingCourse.name : newCourse.name}
                    onChange={handleInputChange}
                    required
                />
                <input
                    type="text"
                    name="code"
                    placeholder="Course Code"
                    value={editingCourse ? editingCourse.code : newCourse.code}
                    onChange={handleInputChange}
                    required
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={editingCourse ? editingCourse.description : newCourse.description}
                    onChange={handleInputChange}
                    required
                ></textarea>
                <input
                    type="number"
                    name="credits"
                    placeholder="Credits"
                    value={editingCourse ? editingCourse.credits : newCourse.credits}
                    onChange={handleInputChange}
                    required
                />
                <input
                    type="text"
                    name="semester"
                    placeholder="Semester"
                    value={editingCourse ? editingCourse.semester : newCourse.semester}
                    onChange={handleInputChange}
                    required
                />
                 <input
                    type="number"
                    name="capacity"
                    placeholder="Capacity"
                    value={editingCourse ? editingCourse.capacity : newCourse.capacity}
                    onChange={handleInputChange}
                    required
                />
                {/* Add fields for faculty_id, prerequisites, capacity if needed */}
                <button type="submit">{editingCourse ? 'Update Course' : 'Add Course'}</button>
                {editingCourse && <button type="button" onClick={() => setEditingCourse(null)}>Cancel Edit</button>}
            </form>

            <h2>All Courses</h2>
            <table>
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Credits</th>
                        <th>Semester</th>
                        <th>Capacity</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map((course) => (
                        <tr key={course.id}>
                            <td>{course.code}</td>
                            <td>{course.name}</td>
                            <td>{course.credits}</td>
                            <td>{course.semester}</td>
                            <td>{course.capacity}</td>
                            <td>
                                <button onClick={() => setEditingCourse(course)}>Edit</button>
                                <button onClick={() => handleDeleteCourse(course.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CourseManagementPage;
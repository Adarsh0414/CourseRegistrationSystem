import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CourseListPage.css';

const API_URL = 'http://127.0.0.1:8000';

const CourseListPage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [user, setUser] = useState(null);
    const [registrationStatus, setRegistrationStatus] = useState({});

    useEffect(() => {
        const fetchCoursesAndUser = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = '/login';
                return;
            }

            try {
                // Fetch user
                const userResponse = await axios.get(`${API_URL}/api/v1/auth/users/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(userResponse.data);

                // Fetch courses
                const coursesResponse = await axios.get(`${API_URL}/api/v1/courses/`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setCourses(coursesResponse.data);
                
            } catch (err) {
                setError('Failed to fetch data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCoursesAndUser();
    }, []);

    const handleRegister = async (schedule_id) => {
        const token = localStorage.getItem('token');
        setRegistrationStatus({ ...registrationStatus, [schedule_id]: 'Registering...' });

        try {
            await axios.post(`${API_URL}/api/v1/enroll/`, 
                { student_id: user.student_id, schedule_id: schedule_id },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setRegistrationStatus({ ...registrationStatus, [schedule_id]: 'Registered!' });
        } catch (err) {
            const detail = err.response?.data?.detail || "Registration failed.";
            setRegistrationStatus({ ...registrationStatus, [schedule_id]: detail });
        }
    };

    if (loading) {
        return <div>Loading courses...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="course-list-container">
            <h2>Available Courses</h2>
            <div className="course-list">
                {courses.map(course => (
                    <div key={course.course_id} className="course-card">
                        <h3>{course.name} ({course.course_id})</h3>
                        <p>{course.description}</p>
                        <p><strong>Credits:</strong> {course.credits}</p>
                        <p><strong>Department:</strong> {course.department.name}</p>
                        {course.schedules.map(schedule => (
                            <div key={schedule.schedule_id} className="schedule-item">
                                <p>
                                    <strong>Schedule:</strong> {schedule.days} {schedule.start_time} - {schedule.end_time}
                                </p>
                                <button onClick={() => handleRegister(schedule.schedule_id)} disabled={!!registrationStatus[schedule.schedule_id]}>
                                    {registrationStatus[schedule.schedule_id] || 'Register'}
                                </button>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CourseListPage;

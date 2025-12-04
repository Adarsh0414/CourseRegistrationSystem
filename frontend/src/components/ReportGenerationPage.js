import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './ReportGenerationPage.css';

const ReportGenerationPage = () => {
    const [reportType, setReportType] = useState('');
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleGenerateReport = async () => {
        setLoading(true);
        setError('');
        setReportData(null);
        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/login');
            setLoading(false);
            return;
        }

        try {
            // This endpoint needs to be implemented in the backend
            // It should ideally take a reportType and return relevant data
            const response = await axios.get(`http://127.0.0.1:8000/api/v1/admin/reports?type=${reportType}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setReportData(response.data);
        } catch (err) {
            console.error('Error generating report:', err);
            setError('Failed to generate report. Please check the console for details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-generation-container">
            <h1>Report Generation</h1>
            <p>Select a report type and generate relevant data.</p>

            <div className="report-controls">
                <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                    <option value="">Select Report Type</option>
                    <option value="all_students">All Students</option>
                    <option value="all_courses">All Courses</option>
                    <option value="enrollments_by_course">Enrollments by Course</option>
                    {/* Add more report types as needed */}
                </select>
                <button onClick={handleGenerateReport} disabled={!reportType || loading}>
                    {loading ? 'Generating...' : 'Generate Report'}
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {reportData && (
                <div className="report-output">
                    <h2>Generated Report ({reportType})</h2>
                    <pre>{JSON.stringify(reportData, null, 2)}</pre>
                    {/* In a real application, you'd render this data in a more user-friendly table/chart format */}
                </div>
            )}
        </div>
    );
};

export default ReportGenerationPage;

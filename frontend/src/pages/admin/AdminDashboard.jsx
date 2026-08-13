import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import "./AdminDashboard.css";

export default function AdminDashboard() {
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                // Get students
                const studentsResponse = await api.get("/students/");

                console.log(
                    "Students API:",
                    studentsResponse.data
                );

                // Handle different possible API response formats
                if (Array.isArray(studentsResponse.data)) {
                    setStudents(studentsResponse.data);
                } else if (
                    Array.isArray(
                        studentsResponse.data?.students
                    )
                ) {
                    setStudents(
                        studentsResponse.data.students
                    );
                } else {
                    setStudents([]);
                }

                // Get teachers
                const teachersResponse = await api.get("/teachers/");

                console.log(
                    "Teachers API:",
                    teachersResponse.data
                );

                if (Array.isArray(teachersResponse.data)) {
                    setTeachers(teachersResponse.data);
                } else if (
                    Array.isArray(
                        teachersResponse.data?.teachers
                    )
                ) {
                    setTeachers(
                        teachersResponse.data.teachers
                    );
                } else {
                    setTeachers([]);
                }

            } catch (err) {
                console.error(
                    "Dashboard error:",
                    err
                );

                console.error(
                    "Backend response:",
                    err.response?.data
                );

                if (err.response?.status === 401) {
                    setError(
                        "Authorization failed. Please login again."
                    );
                } else if (err.response?.status === 403) {
                    setError(
                        "You do not have permission to view this dashboard."
                    );
                } else {
                    setError(
                        "Unable to load dashboard data."
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const totalStudents = students.length;
    const totalTeachers = teachers.length;

    return (
        <Layout>

            <div className="admin-dashboard">

                {/* Header */}
                <div className="dashboard-header">

                    <div>
                        <h1>
                            Admin Dashboard
                        </h1>

                        <p>
                            College Management System
                        </p>
                    </div>

                </div>


                {/* Error */}
                {error && (
                    <div className="dashboard-error">
                        ⚠️ {error}
                    </div>
                )}


                {/* Loading */}
                {loading ? (
                    <div className="dashboard-loading">
                        Loading dashboard...
                    </div>
                ) : (

                    <>

                        {/* Statistics */}
                        <div className="dashboard-stats">

                            {/* Students */}
                            <div className="dashboard-card">

                                <div className="card-icon">
                                    🎓
                                </div>

                                <div>
                                    <p>
                                        Total Students
                                    </p>

                                    <h2>
                                        {totalStudents}
                                    </h2>
                                </div>

                            </div>


                            {/* Teachers */}
                            <div className="dashboard-card">

                                <div className="card-icon">
                                    👨‍🏫
                                </div>

                                <div>
                                    <p>
                                        Total Teachers
                                    </p>

                                    <h2>
                                        {totalTeachers}
                                    </h2>
                                </div>

                            </div>


                            {/* Courses - temporary */}
                            <div className="dashboard-card">

                                <div className="card-icon">
                                    📚
                                </div>

                                <div>
                                    <p>
                                        Total Courses
                                    </p>

                                    <h2>
                                        -
                                    </h2>
                                </div>

                            </div>

                        </div>


                        {/* Students section */}
                        <div className="dashboard-section">

                            <div className="section-title">
                                <h2>
                                    Recent Students
                                </h2>
                            </div>

                            {students.length === 0 ? (

                                <p className="empty-message">
                                    No students found.
                                </p>

                            ) : (

                                <div className="dashboard-table-wrapper">

                                    <table className="dashboard-table">

                                        <thead>

                                            <tr>
                                                <th>ID</th>
                                                <th>Username</th>
                                                <th>Email</th>
                                                <th>Course</th>
                                            </tr>

                                        </thead>

                                        <tbody>

                                            {students
                                                .slice(0, 5)
                                                .map((student) => (

                                                    <tr
                                                        key={
                                                            student.id
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                student.id
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                student.username ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                student.email ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                student.course ||
                                                                "-"
                                                            }
                                                        </td>

                                                    </tr>

                                                ))}

                                        </tbody>

                                    </table>

                                </div>

                            )}

                        </div>


                        {/* Teachers section */}
                        <div className="dashboard-section">

                            <div className="section-title">
                                <h2>
                                    Recent Teachers
                                </h2>
                            </div>

                            {teachers.length === 0 ? (

                                <p className="empty-message">
                                    No teachers found.
                                </p>

                            ) : (

                                <div className="dashboard-table-wrapper">

                                    <table className="dashboard-table">

                                        <thead>

                                            <tr>
                                                <th>ID</th>
                                                <th>Username</th>
                                                <th>Email</th>
                                                <th>Department</th>
                                            </tr>

                                        </thead>

                                        <tbody>

                                            {teachers
                                                .slice(0, 5)
                                                .map((teacher) => (

                                                    <tr
                                                        key={
                                                            teacher.id
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                teacher.id
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                teacher.username ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                teacher.email ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                teacher.department ||
                                                                "-"
                                                            }
                                                        </td>

                                                    </tr>

                                                ))}

                                        </tbody>

                                    </table>

                                </div>

                            )}

                        </div>

                    </>

                )}

            </div>

        </Layout>
    );
}
import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import "./AdminDashboard.css";
export default function AdminDashboard() {
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [subjects, setSubjects] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                // =========================
                // STUDENTS
                // =========================

                const studentsResponse =
                    await api.get("/students/");

                console.log(
                    "Students:",
                    studentsResponse.data
                );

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
                }


                // =========================
                // TEACHERS
                // =========================

                const teachersResponse =
                    await api.get("/teachers/");

                console.log(
                    "Teachers:",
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
                }


                // =========================
                // SUBJECTS
                // =========================

                const subjectsResponse =
                    await api.get("/subjects/");

                console.log(
                    "Subjects:",
                    subjectsResponse.data
                );

                if (Array.isArray(subjectsResponse.data)) {
                    setSubjects(subjectsResponse.data);
                } else if (
                    Array.isArray(
                        subjectsResponse.data?.subjects
                    )
                ) {
                    setSubjects(
                        subjectsResponse.data.subjects
                    );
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


    // =========================
    // TOTAL COUNTS
    // =========================

    const totalStudents = students.length;
    const totalTeachers = teachers.length;
    const totalSubjects = subjects.length;


    return (
        <Layout>

            <div className="admin-dashboard">

                {/* HEADER */}

                <div className="dashboard-header">

                    <h1>
                        Admin Dashboard
                    </h1>

                    <p>
                        College Management System
                    </p>

                </div>


                {/* ERROR */}

                {error && (
                    <div className="dashboard-error">
                        ⚠️ {error}
                    </div>
                )}


                {/* LOADING */}

                {loading ? (

                    <div className="dashboard-loading">
                        Loading dashboard...
                    </div>

                ) : (

                    <>

                        {/* =========================
                            STAT CARDS
                        ========================= */}

                        <div className="dashboard-stats">

                            {/* STUDENTS */}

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


                            {/* TEACHERS */}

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


                            {/* SUBJECTS */}

                            <div className="dashboard-card">

                                <div className="card-icon">
                                    📚
                                </div>

                                <div>
                                    <p>
                                        Total Subjects
                                    </p>

                                    <h2>
                                        {totalSubjects}
                                    </h2>
                                </div>

                            </div>

                        </div>


                        {/* =========================
                            SUBJECT LIST
                        ========================= */}

                        <div className="dashboard-section">

                            <div className="section-title">

                                <h2>
                                    Subjects
                                </h2>

                            </div>


                            {subjects.length === 0 ? (

                                <p className="empty-message">
                                    No subjects found.
                                </p>

                            ) : (

                                <div className="dashboard-table-wrapper">

                                    <table className="dashboard-table">

                                        <thead>

                                            <tr>

                                                <th>
                                                    ID
                                                </th>

                                                <th>
                                                    Subject Name
                                                </th>

                                                <th>
                                                    Code
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            {subjects
                                                .slice(0, 10)
                                                .map((subject) => (

                                                    <tr
                                                        key={
                                                            subject.id
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                subject.id
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                subject.name ||
                                                                subject.subject_name ||
                                                                subject.title ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                subject.code ||
                                                                subject.subject_code ||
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


                        {/* =========================
                            STUDENTS
                        ========================= */}

                        <div className="dashboard-section">

                            <div className="section-title">
                                <h2>Recent Students</h2>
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

                                            {students.slice(0, 5).map((student) => (

                                                <tr key={student.id}>

                                                    <td>
                                                        {student.id}
                                                    </td>

                                                    <td>
                                                        {student.username ||
                                                            student.user?.username ||
                                                            "-"}
                                                    </td>

                                                    <td>
                                                        {student.email ||
                                                            student.user?.email ||
                                                            "-"}
                                                    </td>

                                                    <td>
                                                        {student.course ||
                                                            student.course_name ||
                                                            "-"}
                                                    </td>

                                                </tr>

                                            ))}

                                        </tbody>

                                    </table>

                                </div>

                            )}

                        </div>


                        {/* =========================
                            TEACHERS
                        ========================= */}

                        <div className="dashboard-section">

                            <div className="section-title">
                                <h2>Recent Teachers</h2>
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

                                            {teachers.slice(0, 5).map((teacher) => (

                                                <tr key={teacher.id}>

                                                    <td>
                                                        {teacher.id}
                                                    </td>

                                                    <td>
                                                        {teacher.username ||
                                                            teacher.user?.username ||
                                                            "-"}
                                                    </td>

                                                    <td>
                                                        {teacher.email ||
                                                            teacher.user?.email ||
                                                            "-"}
                                                    </td>

                                                    <td>
                                                        {teacher.department ||
                                                            teacher.department_name ||
                                                            "-"}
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
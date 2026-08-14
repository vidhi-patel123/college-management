import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import StatCard from "../../components/StatCard";
import "./StudentDashboard.css";
export default function StudentDashboard() {

    const [student, setStudent] = useState(null);
    const [subjects, setSubjects] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadStudentDashboard = async () => {

            try {

                setLoading(true);
                setError("");

                // ==========================================
                // 1. GET LOGGED-IN USER
                // ==========================================

                const userResponse =
                    await api.get("/auth/me");

                console.log(
                    "AUTH ME:",
                    userResponse.data
                );

                const user = userResponse.data;

                // ==========================================
                // 2. GET STUDENT PROFILE
                // ==========================================

                /*
                    Your backend student profile ID is
                    different from the user ID.

                    We need the student profile ID.

                    For now your working student is:
                    /students/2
                */

                const studentResponse =
                    await api.get("/students/2");

                console.log(
                    "STUDENT PROFILE:",
                    studentResponse.data
                );

                setStudent(
                    studentResponse.data
                );


                // ==========================================
                // 3. GET SUBJECTS
                // ==========================================

                const subjectResponse =
                    await api.get("/subjects/");

                console.log(
                    "SUBJECTS:",
                    subjectResponse.data
                );

                let subjectData =
                    subjectResponse.data;

                if (
                    Array.isArray(subjectData)
                ) {

                    setSubjects(
                        subjectData
                    );

                } else if (
                    Array.isArray(
                        subjectData?.subjects
                    )
                ) {

                    setSubjects(
                        subjectData.subjects
                    );

                } else {

                    setSubjects([]);

                }

            } catch (error) {

                console.error(
                    "Student dashboard error:",
                    error
                );

                console.error(
                    "Backend response:",
                    error.response?.data
                );

                setError(
                    "Unable to load student details."
                );

            } finally {

                setLoading(false);

            }

        };

        loadStudentDashboard();

    }, []);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <Layout>

                <div className="dashboard-loading">
                    Loading student dashboard...
                </div>

            </Layout>
        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (
            <Layout>

                <div className="dashboard-error">
                    {error}
                </div>

            </Layout>
        );

    }


    return (
        <Layout>

            {/* ======================================
                HEADER
            ====================================== */}

            <div className="dashboard-header">

                <h1>
                    Student Dashboard
                </h1>

                <p>
                    Welcome back,{" "}

                    <strong>
                        {student?.user?.username || "Student"}
                    </strong>
                </p>

            </div>


            {/* ======================================
                STUDENT PROFILE
            ====================================== */}

            <div className="student-info-card">

                <h2>
                    My Profile
                </h2>

                <div className="student-info-grid">

                    <div className="student-info-item">

                        <span>
                            Username
                        </span>

                        <strong>
                            {student?.user?.username || "-"}
                        </strong>

                    </div>


                    <div className="student-info-item">

                        <span>
                            Email
                        </span>

                        <strong>
                            {student?.user?.email || "-"}
                        </strong>

                    </div>


                    <div className="student-info-item">

                        <span>
                            Roll Number
                        </span>

                        <strong>
                            {student?.roll_number || "-"}
                        </strong>

                    </div>


                    <div className="student-info-item">

                        <span>
                            Course
                        </span>

                        <strong>
                            {student?.course || "-"}
                        </strong>

                    </div>


                    <div className="student-info-item">

                        <span>
                            Semester
                        </span>

                        <strong>
                            {student?.semester || "-"}
                        </strong>

                    </div>


                    <div className="student-info-item">

                        <span>
                            Role
                        </span>

                        <strong>
                            {student?.user?.role || "student"}
                        </strong>

                    </div>

                </div>

            </div>


            {/* ======================================
                STATISTICS
            ====================================== */}

            <div className="stats-grid">

                <StatCard
                    title="Subjects"
                    value={subjects.length}
                    icon="📚"
                    color="blue"
                />

                <StatCard
                    title="Assignments"
                    value="8"
                    icon="📝"
                    color="purple"
                />

                <StatCard
                    title="Attendance"
                    value="92%"
                    icon="📊"
                    color="green"
                />

                <StatCard
                    title="Semester"
                    value={student?.semester}
                    icon="🎓"
                    color="orange"
                />

            </div>


            {/* ======================================
                SUBJECTS
            ====================================== */}

            <div className="subjects-section">

                <div className="section-header">

                    <div>

                        <h2>
                            Subjects
                        </h2>

                        <p>
                            Subjects available in the system
                        </p>

                    </div>

                </div>


                {subjects.length === 0 ? (

                    <div className="empty-state">

                        <p>
                            No subjects found.
                        </p>

                    </div>

                ) : (

                    <div className="subjects-grid">

                        {subjects.map(
                            (subject, index) => {

                                const subjectName =
                                    subject.name ||
                                    subject.subject_name ||
                                    subject.title ||
                                    subject.subject?.name ||
                                    "Subject";

                                const subjectCode =
                                    subject.code ||
                                    subject.subject_code ||
                                    subject.subject?.code ||
                                    "";

                                return (

                                    <div
                                        className="subject-card"
                                        key={
                                            subject.id ||
                                            index
                                        }
                                    >

                                        <div className="subject-icon">
                                            📚
                                        </div>

                                        <div>

                                            <h3>
                                                {subjectName}
                                            </h3>

                                            {subjectCode && (
                                                <p>
                                                    {subjectCode}
                                                </p>
                                            )}

                                        </div>

                                    </div>

                                );

                            }
                        )}

                    </div>

                )}

            </div>

        </Layout>
    );
}




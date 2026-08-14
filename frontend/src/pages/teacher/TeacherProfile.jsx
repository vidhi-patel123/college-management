import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";

import "./TeacherProfile.css";


export default function TeacherProfile() {

    const navigate = useNavigate();


    // =====================================================
    // STATE
    // =====================================================

    const [teacher, setTeacher] = useState(null);

    const [subjects, setSubjects] = useState([]);

    const [loading, setLoading] = useState(true);

    const [subjectLoading, setSubjectLoading] = useState(true);

    const [error, setError] = useState("");

    const [subjectError, setSubjectError] = useState("");


    // =====================================================
    // LOAD DATA
    // =====================================================

    useEffect(() => {

        loadTeacherProfile();

    }, []);


    // =====================================================
    // LOAD TEACHER PROFILE
    // =====================================================

    const loadTeacherProfile = async () => {

        try {

            setLoading(true);

            setError("");


            // -------------------------------------------------
            // GET LOGGED-IN TEACHER
            // -------------------------------------------------

            const response =
                await api.get("/teachers/me");


            console.log(
                "TEACHER PROFILE API:",
                response.data
            );


            setTeacher(
                response.data
            );


            // -------------------------------------------------
            // LOAD ALLOTTED SUBJECTS
            // -------------------------------------------------

            await loadAllottedSubjects(
                response.data
            );


        } catch (error) {

            console.error(
                "Teacher profile error:",
                error
            );


            // -------------------------------------------------
            // FALLBACK TO LOCAL STORAGE
            // -------------------------------------------------

            const storedUser =
                localStorage.getItem("user");


            if (storedUser) {

                try {

                    const parsedUser =
                        JSON.parse(storedUser);


                    const fallbackTeacher = {

                        id:
                            parsedUser.id,

                        employee_id:
                            parsedUser.employee_id ||
                            "N/A",

                        department:
                            parsedUser.department ||
                            "N/A",

                        user: {

                            id:
                                parsedUser.id,

                            username:
                                parsedUser.username ||
                                "N/A",

                            email:
                                parsedUser.email ||
                                "N/A",

                            role:
                                parsedUser.role ||
                                "teacher"

                        }

                    };


                    setTeacher(
                        fallbackTeacher
                    );


                } catch (storageError) {

                    console.error(
                        "Local storage error:",
                        storageError
                    );

                }

            }


            setError(
                "Unable to load complete teacher profile."
            );


        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // LOAD ALLOTTED SUBJECTS
    // =====================================================

    const loadAllottedSubjects = async (
        teacherData
    ) => {

        try {

            setSubjectLoading(true);

            setSubjectError("");


            // -------------------------------------------------
            // GET TEACHER ID
            // -------------------------------------------------

            const teacherId =
                teacherData?.id;


            if (!teacherId) {

                setSubjects([]);

                setSubjectError(
                    "Teacher ID not available."
                );

                return;

            }


            // -------------------------------------------------
            // GET TEACHING ASSIGNMENTS
            // -------------------------------------------------

            const response =
                await api.get(
                    "/teaching-assignments/"
                );


            console.log(
                "TEACHING ASSIGNMENTS API:",
                response.data
            );


            // -------------------------------------------------
            // NORMALIZE API RESPONSE
            // -------------------------------------------------

            let assignments = [];


            if (
                Array.isArray(
                    response.data
                )
            ) {

                assignments =
                    response.data;

            } else if (
                Array.isArray(
                    response.data?.data
                )
            ) {

                assignments =
                    response.data.data;

            } else if (
                Array.isArray(
                    response.data?.teaching_assignments
                )
            ) {

                assignments =
                    response.data.teaching_assignments;

            } else if (
                Array.isArray(
                    response.data?.assignments
                )
            ) {

                assignments =
                    response.data.assignments;

            }


            // -------------------------------------------------
            // FILTER CURRENT TEACHER
            // -------------------------------------------------

            const teacherAssignments =
                assignments.filter(
                    (assignment) => {

                        const assignmentTeacherId =
                            assignment.teacher_id ??
                            assignment.teacher?.id ??
                            assignment.teacher?.user_id ??
                            assignment.teacher?.user?.id;


                        return (
                            Number(
                                assignmentTeacherId
                            ) === Number(
                                teacherId
                            )
                        );

                    }
                );


            console.log(
                "CURRENT TEACHER ASSIGNMENTS:",
                teacherAssignments
            );


            // -------------------------------------------------
            // CONVERT ASSIGNMENTS TO SUBJECT LIST
            // -------------------------------------------------

            const subjectList =
                teacherAssignments.map(
                    (assignment) => {

                        const subject =
                            assignment.subject ||
                            assignment.subject_details ||
                            {};


                        return {

                            id:
                                subject.id ??
                                assignment.subject_id ??
                                assignment.id,

                            name:
                                subject.name ??
                                subject.subject_name ??
                                assignment.subject_name ??
                                "Unknown Subject",

                            code:
                                subject.code ??
                                subject.subject_code ??
                                assignment.subject_code ??
                                "N/A",

                            course:
                                assignment.course ??
                                assignment.course_name ??
                                subject.course ??
                                "N/A",

                            semester:
                                assignment.semester ??
                                assignment.semester_number ??
                                "N/A",

                            assignmentId:
                                assignment.id

                        };

                    }
                );


            setSubjects(
                subjectList
            );


        } catch (error) {

            console.error(
                "Allotted subjects error:",
                error
            );


            setSubjects([]);

            setSubjectError(
                "Unable to load allotted subjects."
            );


        } finally {

            setSubjectLoading(false);

        }

    };


    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = () => {

        localStorage.removeItem(
            "access_token"
        );

        localStorage.removeItem(
            "user"
        );


        navigate(
            "/login",
            {
                replace: true
            }
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="teacher-profile-page">

                <div className="teacher-loading">

                    Loading teacher profile...

                </div>

            </div>

        );

    }


    // =====================================================
    // USER
    // =====================================================

    const user =
        teacher?.user || {};


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="teacher-profile-page">


            {/* =================================================
                NAVBAR
            ================================================= */}

            <header className="teacher-navbar">


                <div className="college-name">

                    College Management

                </div>


                <div className="teacher-navbar-right">


                    <span className="logged-user">

                        {user.username ||
                            "Teacher"}

                    </span>


                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                    >

                        Logout

                    </button>


                </div>


            </header>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="teacher-content">


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="teacher-header">


                    <div className="teacher-header-icon">

                        👨‍🏫

                    </div>


                    <div>

                        <h1>
                            Teacher Profile
                        </h1>

                        <p>
                            Welcome to your teacher profile
                        </p>

                    </div>


                </div>


                {/* =================================================
                    ERROR
                ================================================= */}

                {error && (

                    <div className="teacher-error">

                        {error}

                    </div>

                )}


                {/* =================================================
                    PROFILE CARD
                ================================================= */}

                <div className="teacher-card">


                    <div className="teacher-avatar">

                        👨‍🏫

                        <span className="online-dot"></span>

                    </div>


                    <div className="teacher-info">


                        <h2>

                            {user.username ||
                                "Teacher"}

                        </h2>


                        <span className="teacher-role">

                            {user.role ||
                                "teacher"}

                        </span>


                        <div className="teacher-row">

                            <strong>
                                User ID
                            </strong>

                            <span>

                                {user.id ||
                                    teacher?.id ||
                                    "N/A"}

                            </span>

                        </div>


                        <div className="teacher-row">

                            <strong>
                                Employee ID
                            </strong>

                            <span>

                                {teacher?.employee_id ||
                                    "N/A"}

                            </span>

                        </div>


                    </div>


                </div>


                {/* =================================================
                    TEACHER INFORMATION
                ================================================= */}

                <div className="teacher-section">


                    <h2>
                        Teacher Information
                    </h2>


                    <div className="teacher-grid">


                        {/* USERNAME */}

                        <div className="teacher-item">

                            <span>
                                👤 Username
                            </span>

                            <strong>

                                {user.username ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* EMAIL */}

                        <div className="teacher-item">

                            <span>
                                📧 Email
                            </span>

                            <strong>

                                {user.email ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* USER ID */}

                        <div className="teacher-item">

                            <span>
                                🆔 User ID
                            </span>

                            <strong>

                                {user.id ||
                                    teacher?.id ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* EMPLOYEE ID */}

                        <div className="teacher-item">

                            <span>
                                🪪 Employee ID
                            </span>

                            <strong>

                                {teacher?.employee_id ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* DEPARTMENT */}

                        <div className="teacher-item">

                            <span>
                                🏢 Department
                            </span>

                            <strong>

                                {teacher?.department ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* ROLE */}

                        <div className="teacher-item">

                            <span>
                                👨‍🏫 Role
                            </span>

                            <strong>

                                {user.role ||
                                    "teacher"}

                            </strong>

                        </div>


                        {/* ACCOUNT STATUS */}

                        <div className="teacher-item">

                            <span>
                                🔐 Account Status
                            </span>

                            <strong
                                className="active-status"
                            >

                                Active

                            </strong>

                        </div>


                        {/* PORTAL */}

                        <div className="teacher-item">

                            <span>
                                📚 Portal
                            </span>

                            <strong>

                                Teacher Profile

                            </strong>

                        </div>


                    </div>


                </div>


                {/* =================================================
                    ALLOTTED SUBJECTS
                ================================================= */}

                <div className="teacher-section subjects-section">


                    <div className="subjects-header">

                        <div>

                            <h2>
                                Allotted Subjects
                            </h2>

                            <p>
                                Subjects assigned to you
                            </p>

                        </div>


                        <div className="subject-count">

                            {subjects.length}

                        </div>

                    </div>


                    {/* ------------------------------------------------
                        SUBJECT LOADING
                    ------------------------------------------------ */}

                    {subjectLoading && (

                        <div className="subjects-loading">

                            Loading allotted subjects...

                        </div>

                    )}


                    {/* ------------------------------------------------
                        SUBJECT ERROR
                    ------------------------------------------------ */}

                    {!subjectLoading &&
                        subjectError && (

                            <div className="subjects-error">

                                {subjectError}

                            </div>

                        )}


                    {/* ------------------------------------------------
                        NO SUBJECTS
                    ------------------------------------------------ */}

                    {!subjectLoading &&
                        !subjectError &&
                        subjects.length === 0 && (

                            <div className="no-subjects">

                                <div className="no-subject-icon">

                                    📚

                                </div>

                                <h3>
                                    No subjects allotted
                                </h3>

                                <p>
                                    No teaching assignments
                                    are currently assigned
                                    to this teacher.
                                </p>

                            </div>

                        )}


                    {/* ------------------------------------------------
                        SUBJECT TABLE
                    ------------------------------------------------ */}

                    {!subjectLoading &&
                        subjects.length > 0 && (

                            <div className="subjects-table-wrapper">

                                <table className="subjects-table">


                                    <thead>

                                        <tr>

                                            <th>
                                                #
                                            </th>

                                            <th>
                                                Subject
                                            </th>

                                            <th>
                                                Code
                                            </th>

                                            <th>
                                                Course
                                            </th>

                                            <th>
                                                Semester
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {subjects.map(
                                            (subject, index) => (

                                                <tr
                                                    key={
                                                        subject.assignmentId ||
                                                        subject.id ||
                                                        index
                                                    }
                                                >

                                                    <td>

                                                        {index + 1}

                                                    </td>


                                                    <td>

                                                        <strong>

                                                            {
                                                                subject.name
                                                            }

                                                        </strong>

                                                    </td>


                                                    <td>

                                                        <span className="subject-code">

                                                            {
                                                                subject.code
                                                            }

                                                        </span>

                                                    </td>


                                                    <td>

                                                        {
                                                            subject.course
                                                        }

                                                    </td>


                                                    <td>

                                                        {
                                                            subject.semester
                                                        }

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>


                                </table>

                            </div>

                        )}


                </div>


            </main>


        </div>

    );

}
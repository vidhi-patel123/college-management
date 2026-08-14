import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";

import "./StudentProfile.css";


export default function StudentProfile() {

    const navigate = useNavigate();


    const [student, setStudent] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =====================================================
    // LOAD PROFILE
    // =====================================================

    useEffect(() => {

        loadStudentProfile();

    }, []);


    // =====================================================
    // LOAD STUDENT PROFILE
    // =====================================================

    const loadStudentProfile = async () => {

        try {

            setLoading(true);

            setError("");


            // -------------------------------------------------
            // BACKEND
            // -------------------------------------------------

            const response =
                await api.get(
                    "/students/me"
                );


            console.log(
                "STUDENT PROFILE API:",
                response.data
            );


            setStudent(
                response.data
            );


            // -------------------------------------------------
            // SAVE UPDATED USER
            // -------------------------------------------------

            const apiStudent =
                response.data;


            if (apiStudent?.user) {

                localStorage.setItem(
                    "user",
                    JSON.stringify(
                        apiStudent.user
                    )
                );

            }


        } catch (error) {

            console.error(
                "Student profile error:",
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
                        JSON.parse(
                            storedUser
                        );


                    setStudent({

                        id:
                            parsedUser.id,

                        user_id:
                            parsedUser.id,

                        roll_number:
                            parsedUser.roll_number ||
                            "N/A",

                        course:
                            parsedUser.course ||
                            "N/A",

                        semester:
                            parsedUser.semester ||
                            "N/A",

                        user:
                            parsedUser

                    });

                } catch (storageError) {

                    console.error(
                        "Local storage error:",
                        storageError
                    );

                }

            }


            setError(
                "Unable to load complete student profile."
            );


        } finally {

            setLoading(false);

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

            <div className="profile-page">

                <div className="profile-loading">

                    Loading student profile...

                </div>

            </div>

        );

    }


    // =====================================================
    // USER OBJECT
    // =====================================================

    const user =
        student?.user || {};


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="profile-page">


            {/* =================================================
                NAVBAR
            ================================================= */}

            <header className="student-navbar">


                <div className="college-name">

                    College Management

                </div>


                <div className="student-navbar-right">

                    <span className="logged-user">

                        {user.username ||
                            "Student"}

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
                MAIN
            ================================================= */}

            <main className="student-content">


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="profile-header">


                    <div className="profile-icon">

                        🎓

                    </div>


                    <div>

                        <h1>
                            Student Profile
                        </h1>

                        <p>
                            Welcome to your student profile
                        </p>

                    </div>


                </div>


                {/* =================================================
                    ERROR
                ================================================= */}

                {error && (

                    <div className="profile-error">

                        {error}

                    </div>

                )}


                {/* =================================================
                    PROFILE CARD
                ================================================= */}

                <div className="profile-card">


                    <div className="profile-avatar">

                        🎓

                        <span className="online-dot"></span>

                    </div>


                    <div className="profile-info">


                        <h2>

                            {user.username ||
                                "Student"}

                        </h2>


                        <span className="role-badge">

                            {user.role ||
                                "student"}

                        </span>


                        <div className="profile-row">

                            <strong>
                                User ID
                            </strong>

                            <span>

                                {user.id ||
                                    student?.user_id ||
                                    "N/A"}

                            </span>

                        </div>


                        <div className="profile-row">

                            <strong>
                                Roll Number
                            </strong>

                            <span>

                                {student?.roll_number ||
                                    "N/A"}

                            </span>

                        </div>


                    </div>


                </div>


                {/* =================================================
                    STUDENT INFORMATION
                ================================================= */}

                <div className="profile-section">


                    <h2>
                        Student Information
                    </h2>


                    <div className="info-grid">


                        {/* USERNAME */}

                        <div className="info-item">

                            <span>
                                👤 Username
                            </span>

                            <strong>

                                {user.username ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* EMAIL */}

                        <div className="info-item">

                            <span>
                                📧 Email
                            </span>

                            <strong>

                                {user.email ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* USER ID */}

                        <div className="info-item">

                            <span>
                                🆔 User ID
                            </span>

                            <strong>

                                {user.id ||
                                    student?.user_id ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* ROLL NUMBER */}

                        <div className="info-item">

                            <span>
                                🎫 Roll Number
                            </span>

                            <strong>

                                {student?.roll_number ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* COURSE */}

                        <div className="info-item">

                            <span>
                                🎓 Course
                            </span>

                            <strong>

                                {student?.course ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* SEMESTER */}

                        <div className="info-item">

                            <span>
                                📚 Semester
                            </span>

                            <strong>

                                {student?.semester ||
                                    "N/A"}

                            </strong>

                        </div>


                        {/* ROLE */}

                        <div className="info-item">

                            <span>
                                👨‍🎓 Role
                            </span>

                            <strong>

                                {user.role ||
                                    "student"}

                            </strong>

                        </div>


                        {/* ACCOUNT STATUS */}

                        <div className="info-item">

                            <span>
                                🔐 Account Status
                            </span>

                            <strong className="active-status">

                                Active

                            </strong>

                        </div>


                    </div>


                </div>


                {/* =================================================
                    PORTAL
                ================================================= */}

                <div className="profile-section portal-section">


                    <h2>
                        Student Portal
                    </h2>


                    <div className="portal-card">

                        <div className="portal-icon">

                            🎓

                        </div>


                        <div>

                            <h3>
                                Student Profile
                            </h3>

                            <p>
                                You are logged in as a
                                student. Your profile
                                information is shown here.
                            </p>

                        </div>

                    </div>


                </div>


            </main>


        </div>

    );

}
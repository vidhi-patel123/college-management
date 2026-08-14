import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import api from "../../api/axios";
import "./Login.css";

export default function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // ============================================
    // HANDLE INPUT CHANGE
    // ============================================
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // ============================================
    // LOGIN
    // ============================================
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        // Validate fields
        if (!formData.username.trim()) {
            setError("Please enter username.");
            return;
        }

        if (!formData.password) {
            setError("Please enter password.");
            return;
        }

        try {
            setLoading(true);

            // Data sent to Flask
            const loginData = {
                username: formData.username.trim(),
                password: formData.password,
            };

            console.log("Login request:", {
                username: loginData.username,
                password: "********",
            });

            // ========================================
            // CALL FLASK LOGIN API
            // ========================================
            const response = await api.post(
                "/auth/login",
                loginData
            );

            console.log("Login response:", response.data);

            // ========================================
            // GET ACCESS TOKEN
            // ========================================
            const token = response.data?.access_token;

            if (!token) {
                setError(
                    "Login successful, but access token was not returned."
                );
                return;
            }

            // ========================================
            // SAVE TOKEN
            // ========================================
            localStorage.setItem(
                "access_token",
                token
            );

            // ========================================
            // DECODE JWT
            // ========================================
            let decoded;

            try {
                decoded = jwtDecode(token);

                console.log(
                    "Decoded JWT:",
                    decoded
                );
            } catch (decodeError) {
                console.error(
                    "JWT decode error:",
                    decodeError
                );

                localStorage.removeItem(
                    "access_token"
                );

                setError(
                    "Invalid access token received from server."
                );

                return;
            }

            // ========================================
            // GET USER INFORMATION FROM JWT
            // ========================================
            const user = {
                id: decoded.sub,
                role: decoded.role,
            };

            console.log(
                "Logged in user:",
                user
            );

            // Save user information
            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            // ========================================
            // ROLE BASED REDIRECTION
            // ========================================

            // ADMIN
            if (decoded.role === "admin") {
                navigate("/admin/dashboard", {
                    replace: true,
                });

                return;
            }


            // TEACHER
            if (decoded.role === "teacher") {
                navigate("/teacher/profile", {
                    replace: true,
                });

                return;
            }


            // STUDENT
            if (decoded.role === "student") {
                navigate("/student/profile", {
                    replace: true,
                });

                return;
            }

            // Unknown role
            localStorage.removeItem(
                "access_token"
            );

            localStorage.removeItem(
                "user"
            );

            setError(
                `Unknown user role: ${decoded.role || "not provided"}`
            );

        } catch (error) {
            console.error(
                "Login error:",
                error
            );

            console.error(
                "HTTP status:",
                error.response?.status
            );

            console.error(
                "Backend response:",
                error.response?.data
            );

            // ========================================
            // BACKEND ERROR MESSAGE
            // ========================================
            const backendMessage =
                error.response?.data?.message ||
                error.response?.data?.msg ||
                error.response?.data?.error;

            if (backendMessage) {
                setError(backendMessage);
            } else if (
                error.response?.status === 401
            ) {
                setError(
                    "Invalid username or password."
                );
            } else if (
                error.response?.status === 404
            ) {
                setError(
                    "Login API endpoint was not found."
                );
            } else if (
                error.response?.status === 422
            ) {
                setError(
                    "Invalid login data sent to server."
                );
            } else {
                setError(
                    "Unable to connect to the server."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    // ============================================
    // JSX
    // ============================================
    return (
        <div className="login-page">

            <div className="login-container">

                {/* ==================================
                    LEFT BRAND SECTION
                ================================== */}
                <div className="login-brand">

                    <div className="brand-content">

                        <div className="college-logo">
                            🎓
                        </div>

                        <h1>
                            College Management
                            <span>System</span>
                        </h1>

                        <p>
                            Manage students, teachers,
                            courses, attendance and
                            academic activities from
                            one place.
                        </p>

                        <div className="brand-features">

                            <div className="feature">
                                <span>✓</span>
                                <p>
                                    Student Management
                                </p>
                            </div>

                            <div className="feature">
                                <span>✓</span>
                                <p>
                                    Teacher Management
                                </p>
                            </div>

                            <div className="feature">
                                <span>✓</span>
                                <p>
                                    Attendance & Courses
                                </p>
                            </div>

                            <div className="feature">
                                <span>✓</span>
                                <p>
                                    Real-time Notifications
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* ==================================
                    RIGHT LOGIN SECTION
                ================================== */}
                <div className="login-form-section">

                    <div className="login-card">

                        {/* Header */}
                        <div className="login-header">

                            <h2>
                                Welcome Back!
                            </h2>

                            <p>
                                Sign in to access your
                                account
                            </p>

                        </div>

                        {/* Error */}
                        {error && (
                            <div className="login-error">

                                <span>
                                    ⚠
                                </span>

                                <span>
                                    {error}
                                </span>

                            </div>
                        )}

                        {/* Login Form */}
                        <form
                            onSubmit={handleSubmit}
                        >

                            {/* ==================================
                                USERNAME
                            ================================== */}
                            <div className="form-group">

                                <label htmlFor="username">
                                    Username
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        👤
                                    </span>

                                    <input
                                        id="username"
                                        type="text"
                                        name="username"
                                        placeholder="Enter your username"
                                        value={
                                            formData.username
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        autoComplete="username"
                                        disabled={loading}
                                        required
                                    />

                                </div>

                            </div>

                            {/* ==================================
                                PASSWORD
                            ================================== */}
                            <div className="form-group">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        🔒
                                    </span>

                                    <input
                                        id="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        placeholder="Enter your password"
                                        value={
                                            formData.password
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        autoComplete="current-password"
                                        disabled={loading}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(
                                                (previous) =>
                                                    !previous
                                            )
                                        }
                                        disabled={loading}
                                    >
                                        {showPassword
                                            ? "🙈"
                                            : "👁"}
                                    </button>

                                </div>

                            </div>

                            {/* ==================================
                                OPTIONS
                            ================================== */}
                            <div className="login-options">

                                <label className="remember-me">

                                    <input
                                        type="checkbox"
                                        disabled={loading}
                                    />

                                    <span>
                                        Remember me
                                    </span>

                                </label>

                                <button
                                    type="button"
                                    className="forgot-password"
                                    onClick={() =>
                                        navigate(
                                            "/forgot-password"
                                        )
                                    }
                                    disabled={loading}
                                >
                                    Forgot Password?
                                </button>

                            </div>

                            {/* ==================================
                                LOGIN BUTTON
                            ================================== */}
                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >

                                {loading ? (
                                    <>
                                        <span className="spinner"></span>

                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign In

                                        <span>
                                            →
                                        </span>
                                    </>
                                )}

                            </button>

                            {/* ==================================
                                DASHBOARD QUICK LINKS
                            ================================== */}
                            <div className="dashboard-links">

                                <button
                                    type="button"
                                    className="dashboard-link student-link"
                                    onClick={() => navigate("/student/profile")}
                                    disabled={loading}
                                >
                                    🎓 Student Dashboard
                                </button>

                                <button
                                    type="button"
                                    className="dashboard-link teacher-link"
                                    onClick={() => navigate("/teacher/profile")}
                                    disabled={loading}
                                >
                                    👨‍🏫 Teacher Dashboard
                                </button>

                            </div>
                            

                        </form>

                        {/* Footer */}
                        <div className="login-footer">

                            <p>
                                College Management
                                System
                            </p>

                            <span>
                                Secure access for Admin,
                                Teachers & Students
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
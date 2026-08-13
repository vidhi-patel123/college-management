import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./Login.css";

export default function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        if (!formData.email || !formData.password) {
            setError("Please enter email and password.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/login", formData);

            console.log("Login response:", response.data);

            const token =
                response.data.access_token ||
                response.data.token;

            if (token) {
                localStorage.setItem("access_token", token);
            }

            const user = response.data.user;

            if (user?.role === "admin") {
                navigate("/admin/dashboard");
            } else if (user?.role === "teacher") {
                navigate("/teacher/dashboard");
            } else {
                navigate("/student/dashboard");
            }

        } catch (error) {
            console.error("Login error:", error);

            if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else if (error.response?.data?.error) {
                setError(error.response.data.error);
            } else {
                setError("Invalid email or password.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-container">

                {/* Left Section */}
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
                            Manage students, teachers, courses,
                            attendance and academic activities
                            from one place.
                        </p>

                        <div className="brand-features">

                            <div className="feature">
                                <span>✓</span>
                                <p>Student Management</p>
                            </div>

                            <div className="feature">
                                <span>✓</span>
                                <p>Teacher Management</p>
                            </div>

                            <div className="feature">
                                <span>✓</span>
                                <p>Attendance & Courses</p>
                            </div>

                            <div className="feature">
                                <span>✓</span>
                                <p>Real-time Notifications</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Right Section */}
                <div className="login-form-section">

                    <div className="login-card">

                        <div className="login-header">

                            <h2>Welcome Back!</h2>

                            <p>
                                Sign in to access your account
                            </p>

                        </div>

                        {error && (
                            <div className="login-error">
                                <span>⚠</span>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            {/* Email */}
                            <div className="form-group">

                                <label htmlFor="email">
                                    Email Address
                                </label>

                                <div className="input-wrapper">

                                    <span className="input-icon">
                                        ✉
                                    </span>

                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                    />

                                </div>

                            </div>

                            {/* Password */}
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
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >
                                        {showPassword ? "🙈" : "👁"}
                                    </button>

                                </div>

                            </div>

                            {/* Options */}
                            <div className="login-options">

                                <label className="remember-me">

                                    <input
                                        type="checkbox"
                                    />

                                    <span>
                                        Remember me
                                    </span>

                                </label>

                                <button
                                    type="button"
                                    className="forgot-password"
                                    onClick={() =>
                                        navigate("/forgot-password")
                                    }
                                >
                                    Forgot Password?
                                </button>

                            </div>

                            {/* Login Button */}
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
                                        <span>→</span>
                                    </>
                                )}

                            </button>

                        </form>

                        <div className="login-footer">
                            <p>
                                College Management System
                            </p>

                            <span>
                                Secure access for Admin, Teachers
                                & Students
                            </span>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
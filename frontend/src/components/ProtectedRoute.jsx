import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
    children,
    allowedRoles = [],
}) {

    const token = localStorage.getItem("access_token");
    const userData = localStorage.getItem("user");

    // =========================================
    // NOT LOGGED IN
    // =========================================

    if (!token || !userData) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    // =========================================
    // READ USER
    // =========================================

    let user;

    try {
        user = JSON.parse(userData);
    } catch (error) {

        console.error(
            "Invalid user data:",
            error
        );

        localStorage.removeItem("access_token");
        localStorage.removeItem("user");

        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    console.log(
        "ProtectedRoute user:",
        user
    );

    // =========================================
    // CHECK ROLE
    // =========================================

    if (!allowedRoles.includes(user.role)) {

        console.log(
            "Access denied for:",
            user.role
        );

        // Teacher
        if (user.role === "teacher") {
            return (
                <Navigate
                    to="/teacher/profile"
                    replace
                />
            );
        }

        // Student
        if (user.role === "student") {
            return (
                <Navigate
                    to="/student/profile"
                    replace
                />
            );
        }

        // Admin
        if (user.role === "admin") {
            return (
                <Navigate
                    to="/admin/dashboard"
                    replace
                />
            );
        }

        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    // =========================================
    // ACCESS ALLOWED
    // =========================================

    return children;
}
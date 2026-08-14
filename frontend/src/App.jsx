import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";


// ============================================
// AUTH
// ============================================

import Login from "./pages/auth/Login";


// ============================================
// ADMIN
// ============================================

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageTeachers from "./pages/admin/ManageTeachers";


// ============================================
// STUDENT
// ============================================

import StudentProfile from "./pages/student/StudentProfile";


// ============================================
// TEACHER
// ============================================

import TeacherProfile from "./pages/teacher/TeacherProfile";


// ============================================
// PROTECTED ROUTE
// ============================================

import ProtectedRoute from "./components/ProtectedRoute";


export default function App() {

    return (

        <BrowserRouter>

            <Routes>


                {/* ========================================
                    LOGIN
                ======================================== */}

                <Route
                    path="/login"
                    element={
                        <Login />
                    }
                />


                {/* ========================================
                    ADMIN DASHBOARD

                    ONLY ADMIN
                ======================================== */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute
                            allowedRoles={["admin"]}
                        >
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />


                {/* ========================================
                    ADMIN - STUDENTS

                    ONLY ADMIN
                ======================================== */}

                <Route
                    path="/admin/students"
                    element={
                        <ProtectedRoute
                            allowedRoles={["admin"]}
                        >
                            <ManageStudents />
                        </ProtectedRoute>
                    }
                />


                {/* ========================================
                    ADMIN - TEACHERS

                    ONLY ADMIN
                ======================================== */}

                <Route
                    path="/admin/teachers"
                    element={
                        <ProtectedRoute
                            allowedRoles={["admin"]}
                        >
                            <ManageTeachers />
                        </ProtectedRoute>
                    }
                />


                {/* ========================================
                    TEACHER PROFILE

                    TEACHER + ADMIN
                ======================================== */}

                <Route
                    path="/teacher/profile"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "teacher",
                                "admin"
                            ]}
                        >
                            <TeacherProfile />
                        </ProtectedRoute>
                    }
                />


                {/* ========================================
                    STUDENT PROFILE

                    STUDENT + ADMIN
                ======================================== */}

                <Route
                    path="/student/profile"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "student",
                                "admin"
                            ]}
                        >
                            <StudentProfile />
                        </ProtectedRoute>
                    }
                />


                {/* ========================================
                    ROOT
                ======================================== */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />


                {/* ========================================
                    UNKNOWN URL
                ======================================== */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/auth/Login.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import ManageStudents from "./pages/admin/ManageStudents.jsx";
import ManageTeachers from "./pages/admin/ManageTeachers.jsx";

import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import StudentProfile from "./pages/student/StudentProfile.jsx";

import TeacherDashboard from "./pages/teacher/TeacherDashboard.jsx";
import TeacherProfile from "./pages/teacher/TeacherProfile.jsx";


function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* =========================
                    DEFAULT
                ========================== */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />


                {/* =========================
                    AUTH
                ========================== */}

                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* =========================
                    ADMIN
                ========================== */}

                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/students"
                    element={<ManageStudents />}
                />

                <Route
                    path="/admin/teachers"
                    element={<ManageTeachers />}
                />


                {/* =========================
                    STUDENT
                ========================== */}

                <Route
                    path="/student/dashboard"
                    element={<StudentDashboard />}
                />

                <Route
                    path="/student/profile"
                    element={<StudentProfile />}
                />


                {/* =========================
                    TEACHER
                ========================== */}

                <Route
                    path="/teacher/dashboard"
                    element={<TeacherDashboard />}
                />

                <Route
                    path="/teacher/profile"
                    element={<TeacherProfile />}
                />


                {/* =========================
                    UNKNOWN URL
                ========================== */}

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

export default App;
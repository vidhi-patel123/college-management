import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageTeachers from "./pages/admin/ManageTeachers";

import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";

import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherProfile from "./pages/teacher/TeacherProfile";


export default function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* =========================
                    LOGIN
                ========================= */}

                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* =========================
                    ADMIN
                ========================= */}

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
                ========================= */}

                <Route
                    path="/student/dashboard"
                    element={<StudentDashboard />}
                />

                {/* <Route
                    path="/student/profile"
                    element={<StudentProfile />}
                /> */}


                {/* =========================
                    TEACHER
                ========================= */}

                <Route
                    path="/teacher/dashboard"
                    element={<TeacherDashboard />}
                />

                {/* <Route
                    path="/teacher/profile"
                    element={<TeacherProfile />}
                /> */}


                {/* =========================
                    DEFAULT
                ========================= */}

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
                    UNKNOWN URL
                ========================= */}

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
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Sidebar() {
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">

            <h2>College ERP</h2>

            <p>
                Logged in as:
                <strong> {user?.username}</strong>
            </p>

            <nav>

                {user?.role === "admin" && (
                    <>
                        <Link to="/admin">
                            Dashboard
                        </Link>

                        <Link to="/admin/students">
                            Students
                        </Link>

                        <Link to="/admin/teachers">
                            Teachers
                        </Link>
                    </>
                )}

                {user?.role === "student" && (
                    <>
                        <Link to="/student">
                            Dashboard
                        </Link>

                        <Link to="/student/profile">
                            My Profile
                        </Link>
                    </>
                )}

                {user?.role === "teacher" && (
                    <>
                        <Link to="/teacher">
                            Dashboard
                        </Link>

                        <Link to="/teacher/profile">
                            My Profile
                        </Link>
                    </>
                )}

            </nav>

            <button onClick={logout}>
                Logout
            </button>

        </aside>
    );
}
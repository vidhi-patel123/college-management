import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("token");

        navigate("/login");
    };

    return (
        <nav className="navbar">

            <div className="navbar-left">

                <h2>
                    College Management
                </h2>

            </div>


            <div className="navbar-right">

                <span className="admin-name">
                    Admin
                </span>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="logout-button"
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}
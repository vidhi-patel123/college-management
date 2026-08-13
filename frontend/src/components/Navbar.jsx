import { useAuth } from "../auth/AuthContext";

export default function Navbar({ children }) {
    const { user } = useAuth();

    return (
        <header className="navbar">

            <div>
                <h3>College Management System</h3>
            </div>

            <div className="navbar-right">

                <span>
                    {user?.username}
                </span>

                <span>
                    {user?.role}
                </span>

                {children}

            </div>

        </header>
    );
}
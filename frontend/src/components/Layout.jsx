import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import NotificationBell from "./NotificationBell";

export default function Layout({ children }) {
    return (
        <div className="app-layout">

            <Sidebar />

            <div className="main-area">

                <Navbar>
                    <NotificationBell />
                </Navbar>

                <main className="content">
                    {children}
                </main>

            </div>

        </div>
    );
}
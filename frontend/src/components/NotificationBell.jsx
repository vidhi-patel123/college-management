import { useState } from "react";

export default function NotificationBell() {
    const [open, setOpen] = useState(false);

    const [notifications, setNotifications] = useState([
        {
            id: 1,
            message: "Welcome to College Management System",
            read: false,
        },
    ]);

    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;

    const markAsRead = (id) => {
        setNotifications((current) =>
            current.map((notification) =>
                notification.id === id
                    ? { ...notification, read: true }
                    : notification
            )
        );
    };

    return (
        <div className="notification-wrapper">

            <button
                type="button"
                className="notification-button"
                onClick={() => setOpen(!open)}
            >
                🔔

                {unreadCount > 0 && (
                    <span className="notification-count">
                        {unreadCount}
                    </span>
                )}
            </button>

            {open && (
                <div className="notification-dropdown">

                    <div className="notification-header">
                        <strong>Notifications</strong>
                    </div>

                    {notifications.length === 0 ? (
                        <p className="no-notifications">
                            No notifications
                        </p>
                    ) : (
                        notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={`notification-item ${
                                    notification.read ? "read" : "unread"
                                }`}
                                onClick={() =>
                                    markAsRead(notification.id)
                                }
                            >
                                {notification.message}
                            </div>
                        ))
                    )}

                </div>
            )}

        </div>
    );
}

import { useState } from "react";
import { currentUser } from "../data";
import { Link } from "react-router-dom";

export default function Topbar() {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "Payment Service Critical",
      message: "Payment service is experiencing failures.",
      time: "2 minutes ago",
      type: "danger",
    },
    {
      id: 2,
      title: "Database Warning",
      message: "Database connection timeout detected.",
      time: "12 minutes ago",
      type: "warning",
    },
    {
      id: 3,
      title: "Auth Service Healthy",
      message: "Authentication service is running normally.",
      time: "30 minutes ago",
      type: "success",
    },
  ];

  return (
    <div className="dash-topbar d-flex align-items-center gap-3 pb-2">

      {/* Search Bar */}
      <div className="dash-search flex-grow-1 mr-2 d-flex align-items-center gap-2">
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
        <input
          type="search"
          placeholder="Search services, incidents..."
          aria-label="Search"
        />
        <i className="fa-regular fa-keyboard" aria-hidden="true" />
      </div>

      {/* Notification Button */}
      <div className="notification-wrapper">

        <button
          type="button"
          className="dash-icon-btn mr-2 position-relative"
          aria-label="Notifications"
          aria-expanded={showNotifications}
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <i className="fa-regular fa-bell" aria-hidden="true" />
          <span className="dash-notif-dot" />
        </button>

        {/* Notification Popup */}
        {showNotifications && (
          <div className="notification-dropdown">

            <div className="notification-header">
              <h6>Notifications</h6>
              <button
                type="button"
                className="notification-close"
                aria-label="Close notifications"
                onClick={() => setShowNotifications(false)}
              >
                &times;
              </button>
            </div>

            <div className="notification-list">

              {notifications.map((notification) => (
                <div className="notification-item" key={notification.id}>

                  <span
                    className={`notification-indicator ${notification.type}`}
                  />

                  <div className="notification-content">
                    <h6>{notification.title}</h6>
                    <p>{notification.message}</p>
                    <small>{notification.time}</small>
                  </div>

                </div>
              ))}

            </div>

            <div className="notification-footer">
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
              >
                Close notifications
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Profile Avatar */}
      <Link to="/settings">
        <span
          className="dash-avatar dash-avatar-sm"
          title={currentUser.email}
        >
          {currentUser.name?.[0]?.toUpperCase() || "U"}
        </span>
      </Link>

    </div>
  );
}

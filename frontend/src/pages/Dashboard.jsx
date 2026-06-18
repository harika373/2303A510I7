import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchNotifications } from "../services/api";
import { Log } from "../utils/logger";

function Dashboard() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    Log(
      "frontend",
      "info",
      "page",
      "Dashboard Loaded"
    );

    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await fetchNotifications();

      const formattedData = data.map((item) => ({
        id: item.id,
        title: item.title,
        type:
          item.id % 3 === 0
            ? "Event"
            : item.id % 2 === 0
            ? "Result"
            : "Placement",
        read: item.id % 2 === 0,
      }));

      const priority = {
        Placement: 3,
        Result: 2,
        Event: 1,
      };

      formattedData.sort((a, b) => {
        // Unread First
        if (a.read !== b.read) {
          return a.read - b.read;
        }

        // Higher Priority First
        if (priority[a.type] !== priority[b.type]) {
          return priority[b.type] - priority[a.type];
        }

        // Newest First
        return b.id - a.id;
      });

      Log(
        "frontend",
        "info",
        "api",
        "Notifications Fetched"
      );

      setNotifications(formattedData);
    } catch (error) {
      console.error(error);

      Log(
        "frontend",
        "error",
        "api",
        "Failed To Fetch Notifications"
      );
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = (id) => {
    Log(
      "frontend",
      "info",
      "component",
      "Notification Marked Read"
    );

    const updatedNotifications = notifications.map(
      (notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
    );

    setNotifications(updatedNotifications);
  };

  const handleLogout = () => {
    Log(
      "frontend",
      "info",
      "auth",
      "User Logged Out"
    );

    navigate("/login");
  };

  if (loading) {
    return <h2>Loading Notifications...</h2>;
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const topNotifications = notifications.slice(0, 10);

  const filteredNotifications = topNotifications.filter(
    (notification) =>
      notification.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Campus Notification Dashboard</h1>

      <button
        onClick={handleLogout}
        style={{
          marginBottom: "15px",
          padding: "8px 15px",
        }}
      >
        Logout
      </button>

      <h2>Total Notifications: {notifications.length}</h2>

      <h2>Unread Notifications: {unreadCount}</h2>

      <input
        type="text"
        placeholder="Search Notifications..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <h2>Top Notifications</h2>

      {filteredNotifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            margin: "10px",
            padding: "15px",
          }}
        >
          <h3>{notification.title}</h3>

          <p>
            <strong>Type:</strong> {notification.type}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {notification.read
              ? "✅ Read"
              : "🔴 Unread"}
          </p>

          <p>
            <strong>ID:</strong> {notification.id}
          </p>

          <button
            onClick={() =>
              markAsRead(notification.id)
            }
            disabled={notification.read}
          >
            Mark as Read
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
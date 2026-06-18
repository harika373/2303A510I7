function NotificationCard({ title, type, read }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>

      <p>
        <strong>Type:</strong> {type}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {read ? "✅ Read" : "🔴 Unread"}
      </p>
    </div>
  );
}

export default NotificationCard;
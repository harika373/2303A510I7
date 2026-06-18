import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  return (
    <div>
      <nav
        style={{
          padding: "15px",
          backgroundColor: "#f4f4f4",
        }}
      >
        <Link to="/" style={{ marginRight: "20px" }}>
          Dashboard
        </Link>

        <Link to="/login">
          Login
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
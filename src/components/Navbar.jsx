// src/components/Navbar.jsx

import { Link, useNavigate } from "react-router-dom";
import "../index.css";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const username =
    user?.username ||
    user?.user?.username ||
    "Profile";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/signin");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Realworld Blog
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>

          {token ? (
            <>
              <Link
                to="/new-article"
                className="nav-link new-post"
              >
                <span className="plus">+</span>
                {" "}New Article
              </Link>

              <Link
                to="/settings"
                className="nav-link"
              >
                <span className="icon">⚙</span>
                {" "}Settings
              </Link>

              <Link
                to="/profile"
                className="nav-link"
              >
                <span className="icon">👤</span>
                {" "}{username}
              </Link>

              <button
                onClick={handleLogout}
                className="nav-link logout-btn"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="nav-link"
              >
                Sign In
              </Link>

              <Link
                to="/signup"
                className="nav-link"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
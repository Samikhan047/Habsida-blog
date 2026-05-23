// src/pages/SignInPage.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../index2.css";

export default function SignInPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const response = await fetch(
        "https://realworld.habsida.net/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            user: {
              email: formData.email,
              password: formData.password,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError("Invalid email or password");
        return;
      }

      // SAVE TOKEN
      localStorage.setItem("token", data.user.token);

      // SAVE USER
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/");
    } catch (error) {
      setError("Something went wrong");
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">
            Realworld Blog
          </Link>

          <div className="nav-links">
            <Link to="/" className="nav-link">
              Home
            </Link>

            <Link to="/signin" className="nav-link active">
              Sign In
            </Link>

            <Link to="/signup" className="nav-link">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <main className="form-page">
        <div className="form-container">
          <h1 className="page-title">Sign In</h1>

          {error && <p className="error-message">{error}</p>}

          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="Password"
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Sign In
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
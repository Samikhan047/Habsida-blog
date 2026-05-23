import { Link } from "react-router-dom";
import "../index2.css";

export default function SettingsPage() {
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

            <Link
              to="/write-article"
              className="nav-link new-post"
            >
              <span className="plus">
                &#10010;
              </span>{" "}
              New Post
            </Link>

            <Link
              to="/settings"
              className="nav-link active"
            >
              <span className="icon">
                &#9881;
              </span>{" "}
              Settings
            </Link>

            <a href="#" className="nav-link">
              <span className="icon">
                &#128100;
              </span>{" "}
              Profile
            </a>
          </div>
        </div>
      </nav>

      <main className="form-page">
        <div className="form-container">
          <h1 className="page-title">
            Your Settings
          </h1>

          <form className="form">
            <div className="form-group">
              <input
                type="text"
                className="form-input"
                placeholder="Username"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                className="form-input"
                placeholder="Email Address"
                required
              />
            </div>

            <div className="form-group">
              <textarea
                className="form-input textarea"
                rows="3"
                placeholder="Input your bio"
              ></textarea>
            </div>

            <div className="form-group">
              <input
                type="text"
                className="form-input"
                placeholder="Avatar image URL"
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                className="form-input"
                placeholder="Password"
              />
            </div>

            <div className="form-actions right">
              <button
                type="submit"
                className="btn btn-primary"
              >
                Update Settings
              </button>
            </div>
          </form>

          <div className="form-footer">
            <a
              href="#"
              className="logout-link"
            >
              Or click here to logout
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
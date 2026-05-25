import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../index2.css";

function SignUpPage() {
  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [repeatPassword, setRepeatPassword] =
    useState("");

  const [agree, setAgree] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (password !== repeatPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agree) {
      setError("Please accept terms");
      return;
    }

    try {
      const response = await fetch(
        "https://realworld.habsida.net/api/users",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            user: {
              username,
              email,
              password,
            },
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        setError(
          "User already exists"
        );
        return;
      }

      localStorage.setItem(
        "token",
        data.user.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      navigate("/");
    } catch (error) {
      setError("Something went wrong");
    }
  };

  return (
    <main className="form-page">
      <div className="form-container">
        <h1 className="page-title">
          Sign Up
        </h1>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <form
          className="form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Username"
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              className="form-input"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder="Repeat Password"
              value={repeatPassword}
              onChange={(e) =>
                setRepeatPassword(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) =>
                setAgree(
                  e.target.checked
                )
              }
            />

            <label>
              I agree to terms
            </label>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
            >
              Sign Up
            </button>
          </div>
        </form>

        <p>
          Already have account?{" "}
          <Link to="/signin">
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}

export default SignUpPage;
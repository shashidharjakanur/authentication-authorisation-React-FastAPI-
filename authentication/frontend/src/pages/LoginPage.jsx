import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const demoUsers = [
  { username: "alice", password: "alice123", role: "user" },
  { username: "admin", password: "admin123", role: "admin" },
];

export const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectPath = location.state?.from?.pathname ?? "/home";

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await login(formData);
      setStatusMessage("Authentication successful. Redirecting to home page.");
      navigate(redirectPath, { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return (
    <section className="card">
      <p className="eyebrow">React + FastAPI</p>
      <h1>Authentication Demo</h1>
      <p className="description">
        Sign in with a JSON-backed user account and see authentication and
        authorization results.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Username
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {statusMessage ? <p className="success">{statusMessage}</p> : null}
      {errorMessage ? <p className="error">{errorMessage}</p> : null}

      <div className="demo-users">
        <h2>Demo users</h2>
        <ul>
          {demoUsers.map((user) => (
            <li key={user.username}>
              <strong>{user.username}</strong> / {user.password} ({user.role})
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

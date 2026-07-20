import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkAdminAccess } from "../api";
import { useAuth } from "../hooks/useAuth";

export const HomePage = () => {
  const navigate = useNavigate();
  const { token, user, logout, refreshUser } = useAuth();
  const [authStatus, setAuthStatus] = useState("");
  const [authzStatus, setAuthzStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const verifyAuthentication = async () => {
    setAuthStatus("");
    setAuthzStatus("");
    setErrorMessage("");

    try {
      const currentUser = await refreshUser();
      setAuthStatus(`Authentication successful for ${currentUser.username}.`);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const verifyAuthorization = async () => {
    setAuthStatus("");
    setAuthzStatus("");
    setErrorMessage("");

    try {
      const data = await checkAdminAccess(token);
      setAuthzStatus(data.message);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <section className="card">
      <p className="eyebrow">Home Page</p>
      <h1>Welcome, {user.full_name}</h1>
      <p className="description">
        You are signed in as <strong>{user.username}</strong> with the role{" "}
        <strong>{user.role}</strong>.
      </p>

      <div className="actions">
        <button onClick={verifyAuthentication}>Check Authentication</button>
        <button onClick={verifyAuthorization}>Check Authorization</button>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {authStatus ? <p className="success">{authStatus}</p> : null}
      {authzStatus ? <p className="success">{authzStatus}</p> : null}
      {errorMessage ? <p className="error">{errorMessage}</p> : null}
    </section>
  );
};

import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

/**
 * Shared authentication form used by both SignUp and Login pages.
 */
function AuthForm({
  title,
  subtitle,
  endpoint,
  submitLabel,
  includeUsername = false,
  footerText,
  footerLinkText,
  footerLinkTo,
}) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [shouldSignup, setShouldSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setShouldSignup(false);
    setLoading(true);

    const payload = includeUsername
      ? formData
      : { email: formData.email, password: formData.password };

    try {
      const { data } = await axios.post(`${API_URL}${endpoint}`, payload, {
        withCredentials: true,
      });

      if (data?.success) {
        window.location.href = DASHBOARD_URL;
        return;
      }

      setError(data?.message || "Authentication failed. Please try again.");
    } catch (err) {
      const respData = err.response?.data;
      setError(
        respData?.message || "Unable to connect to server. Please try again."
      );
      setShouldSignup(Boolean(respData?.shouldSignup));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-7 col-lg-5">
          <div className="card border shadow-sm p-4 rounded-3">
            <h2 className="fw-semibold mb-1">{title}</h2>
            <p className="text-muted mb-4">{subtitle}</p>

            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                {error}
                {shouldSignup && (
                  <>
                    {" "}
                    <Link to="/signup" className="alert-link">
                      Create an account
                    </Link>
                  </>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {includeUsername && (
                <div className="mb-3">
                  <label htmlFor="username" className="form-label fw-medium">
                    Username
                  </label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    className="form-control"
                    placeholder="Enter username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-medium">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label fw-medium">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 fw-medium"
                disabled={loading}
              >
                {loading ? "Please wait..." : submitLabel}
              </button>
            </form>

            <p className="text-center text-muted small mt-4 mb-0">
              {footerText}{" "}
              <Link to={footerLinkTo} className="text-decoration-none fw-medium">
                {footerLinkText}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;

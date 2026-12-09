
import "../../styles/main/Auth.css";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService.js";
import { useState } from "react";
import toast from "react-hot-toast";

function Login() {

  // Get role from URL
  const roleParam = new URLSearchParams(window.location.search).get("role");

  const role = ["student", "teacher", "admin"].includes(roleParam)
    ? roleParam
    : "student";

  const roleName = role.charAt(0).toUpperCase() + role.slice(1);

  // Input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Handle login
  const handleForm = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const allData = {
        email,
        password,
        role
      };

      const { data } = await loginUser(allData);

      if (data.success) {

        toast.success(data.message || "Login successful!");

        setEmail("");
        setPassword("");

        // Redirect according to role
        if (role === "admin") {
          navigate("/admin");
        } else if (role === "teacher") {
          navigate("/teacher/dashboard");
        } else {
          navigate("/student/dashboard");
        }

      } else {
        toast.error(data.message || "Login failed!");
      }

    } catch (error) {
      console.log("Login Error:", error);

      toast.error(
        error.response?.data?.message || "Something went wrong!"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth-card">

        {/* Back + Home buttons */}
        <div className="auth-nav">

          <button
            type="button"
            className="auth-nav__btn"
            onClick={() => navigate(-1)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          <Link to="/" className="auth-nav__btn">
            <svg viewBox="0 0 24 24" width="16" height="16"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10" />
            </svg>
            Go to Home page
          </Link>

        </div>

        {/* Heading */}
        <div className="auth-card__head">

          <span className="auth-card__icon">
            <svg viewBox="0 0 24 24" width="22" height="22"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>

          <span className="auth-card__badge">
            {roleName} Portal
          </span>

          <h2>{roleName} Login</h2>

          <p>
            Enter your credentials to access your {role} account.
          </p>

        </div>

        {/* Login Form */}
        <form
          className="auth-form"
          onSubmit={handleForm}
        >

          <input type="hidden" name="role" value={role} />

          {/* Email */}
          <div className="auth-field">

            <label htmlFor="loginEmail">Email Address</label>

            <div className="auth-input">

              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true">
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>

              <input
                type="email"
                id="loginEmail"
                name="email"
                value={email}
                placeholder="you@example.com"
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>
          </div>

          {/* Password */}
          <div className="auth-field">

            <label htmlFor="loginPassword">Password</label>

            <div className="auth-input">

              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>

              <input
                type="password"
                id="loginPassword"
                name="password"
                value={password}
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />

            </div>
          </div>

          {/* Remember + Forgot Password */}
          <div className="auth-row">

            <label className="auth-check">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
            </label>

            <Link to="/forgot-password" className="auth-link">
              Forgot password?
            </Link>

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register Link */}
          {role !== "admin" && (
            <p className="auth-switch">
              Don’t have an account?{" "}
              <Link to={`/register?role=${role}`}>
                Register
              </Link>
            </p>
          )}

        </form>

      </div>
    </main>
  );
}

export default Login;
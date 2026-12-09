import "../../styles/main/Auth.css";
import { registerUser } from "../../services/authService.js";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

function Register() {

  const roleParam = new URLSearchParams(window.location.search).get("role");
  const role = ["student", "teacher", "admin"].includes(roleParam)
    ? roleParam
    : "student";

  const roleName = role.charAt(0).toUpperCase() + role.slice(1);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleForm = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const formdata = {
        name,
        phone,
        email,
        password,
        role
      };

      const { data } = await registerUser(formdata);

      if (data.success) {
        toast.success(data.message || "Registration successful!");
        navigate(`/login?role=${role}`);
      } else {
        toast.error(data.message || "Registration failed!");
      }

    } catch (error) {
      console.log("Registration Error:", error);

      toast.error(
        error.response?.data?.message || "Something went wrong!"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth-card auth-card--wide">

        {/* Back + Home buttons */}
        <div className="auth-nav">

          <button
            type="button"
            className="auth-nav__btn"
            onClick={() => navigate(-1)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          <Link to="/" className="auth-nav__btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10" />
            </svg>
            Go to Home page
          </Link>

        </div>

        {/* Heading */}
        <div className="auth-card__head">

          <span className="auth-card__icon">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M22 11h-6" />
            </svg>
          </span>

          <span className="auth-card__badge">{roleName} Portal</span>
          <h2>{roleName} Registration</h2>
          <p>Fill in the details below to create your {role} account.</p>

        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleForm}>

          <input type="hidden" name="role" value={role} />

          <div className="auth-grid">

            {/* Full Name */}
            <div className="auth-field">
              <label htmlFor="regName">Full Name</label>

              <div className="auth-input">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>

                <input
                  type="text"
                  id="regName"
                  name="name"
                  value={name}
                  placeholder="Your full name"
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="auth-field">
              <label htmlFor="regPhone">Phone Number</label>

              <div className="auth-input">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>

                <input
                  type="tel"
                  id="regPhone"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

          </div>

          {/* Email */}
          <div className="auth-field">
            <label htmlFor="regEmail">Email Address</label>

            <div className="auth-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>

              <input
                type="email"
                id="regEmail"
                name="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="auth-field">
            <label htmlFor="regPassword">Password</label>

            <div className="auth-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>

              <input
                type="password"
                id="regPassword"
                name="password"
                placeholder="Min. 3 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={3}
                required
              />
            </div>
          </div>

          {/* Terms */}
          <label className="auth-check auth-check--terms">
            <input type="checkbox" name="terms" required />

            <span>
              I agree to the <Link to="/terms">Terms of Service</Link>
              {" "}and <Link to="/privacy-policy">Privacy Policy</Link>
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          {/* Login Link */}
          <p className="auth-switch">
            Already have an account?{" "}
            <Link to={`/login?role=${role}`}>Login</Link>
          </p>

        </form>

      </div>
    </main>
  );
}

export default Register;
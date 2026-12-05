import "../../styles/main/Auth.css";

function Login() {
  // role comes from the link: /login?role=student | teacher | admin
  const roleParam = new URLSearchParams(window.location.search).get("role");
  const role = ["student", "teacher", "admin"].includes(roleParam) ? roleParam : "student";
  const roleName = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <main className="auth">
      <div className="auth-card">

        {/* Back + Home buttons */}
        <div className="auth-nav">
          <button type="button" className="auth-nav__btn" onClick={() => window.history.back()}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            Back
          </button>
          <a href="/" className="auth-nav__btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10" /></svg>
            Go to Home page
          </a>
        </div>

        {/* Heading */}
        <div className="auth-card__head">
          <span className="auth-card__icon">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          </span>
          <span className="auth-card__badge">{roleName} Portal</span>
          <h2>{roleName} Login</h2>
          <p>Enter your credentials to access your {role} account.</p>
        </div>

        {/* Form */}
        <form className="auth-form" action="/login" method="post">
          <input type="hidden" name="role" value={role} />

          <div className="auth-field">
            <label htmlFor="loginEmail">Email Address</label>
            <div className="auth-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              <input
                type="email"
                id="loginEmail"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="loginPassword">Password</label>
            <div className="auth-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              <input
                type="password"
                id="loginPassword"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <div className="auth-row">
            <label className="auth-check">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
            </label>
            <a href="/forgot-password" className="auth-link">Forgot password?</a>
          </div>

          <button type="submit" className="auth-btn">Login</button>

          <p className="auth-switch">
            Don’t have an account? <a href={`/register?role=${role}`}>Register</a>
          </p>
        </form>

      </div>
    </main>
  );
}

export default Login;
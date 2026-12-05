import "../../styles/admin/Navbar.css";

function Navbar() {
  // JS used ONLY for the hamburger (toggles a class on <body>)
  const toggleSidebar = () => document.body.classList.toggle("admin-sidebar-toggled");

  return (
    <header className="admin-navbar">

      {/* ===== Left: hamburger + search ===== */}
      <div className="admin-navbar__left">
        <button className="admin-navbar__toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <form className="admin-search" action="/admin/search" method="get" role="search">
          <svg className="admin-search__icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" /></svg>
          <input type="text" name="q" placeholder="Search students, courses, payments..." aria-label="Search" autoComplete="off" />
          <button type="submit" className="admin-search__btn" aria-label="Search">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </form>
      </div>

      {/* ===== Right: actions ===== */}
      <div className="admin-navbar__right">

        {/* Messages */}
        <a href="/admin/messages" className="admin-navbar__icon-btn admin-navbar__hide-sm" aria-label="Messages">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6" /></svg>
          <span className="admin-navbar__badge">3</span>
        </a>

        {/* Notifications (hover / tap) */}
        <div className="admin-dd">
          <div className="admin-navbar__icon-btn" tabIndex={0} role="button" aria-label="Notifications">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0" /></svg>
            <span className="admin-navbar__badge admin-navbar__badge--dot"></span>
          </div>

          <div className="admin-dd__menu admin-dd__menu--notify">
            <div className="admin-dd__card">
              <div className="admin-dd__head">
                <strong>Notifications</strong>
                <span>3 new</span>
              </div>

              <a href="/admin/enrollments" className="admin-notify">
                <span className="admin-notify__icon admin-notify__icon--blue">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17 11l2 2 4-4" /></svg>
                </span>
                <span className="admin-notify__text">
                  <strong>New student enrolled</strong>
                  <small>Ananya Sen joined Web Development</small>
                </span>
                <em>2 min ago</em>
              </a>

              <a href="/admin/payments" className="admin-notify">
                <span className="admin-notify__icon admin-notify__icon--green">₹</span>
                <span className="admin-notify__text">
                  <strong>Payment received</strong>
                  <small>₹4,999 for Full Stack Bootcamp</small>
                </span>
                <em>18 min ago</em>
              </a>

              <a href="/admin/messages" className="admin-notify">
                <span className="admin-notify__icon admin-notify__icon--orange">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6" /></svg>
                </span>
                <span className="admin-notify__text">
                  <strong>New contact message</strong>
                  <small>Rohit Das sent you a message</small>
                </span>
                <em>1 hr ago</em>
              </a>

              <a href="/admin/notifications" className="admin-dd__footer">View all notifications</a>
            </div>
          </div>
        </div>

        <span className="admin-navbar__divider"></span>

        {/* Profile (hover / tap) */}
        <div className="admin-dd">
          <div className="admin-profile" tabIndex={0} role="button" aria-label="Profile menu">
            <span className="admin-profile__avatar">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Admin" />
              <i></i>
            </span>
            <span className="admin-profile__text">
              <strong>Admin User</strong>
              <small>Administrator</small>
            </span>
            <svg className="admin-profile__chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </div>

          <div className="admin-dd__menu admin-dd__menu--profile">
            <div className="admin-dd__card">
              <div className="admin-dd__user">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Admin" />
                <div>
                  <strong>Admin User</strong>
                  <small>admin@nextstep.com</small>
                </div>
              </div>

              <a href="/admin/profile" className="admin-dd__link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /></svg>
                My Profile
              </a>
              <a href="/admin/settings" className="admin-dd__link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></svg>
                Account Settings
              </a>
              <a href="/admin/support" className="admin-dd__link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3 M12 17h.01" /></svg>
                Help Center
              </a>
              <a href="/login?role=admin" className="admin-dd__link admin-dd__link--danger">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" /></svg>
                Logout
              </a>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;

import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/main/Navbar.css";

function Navbar() {
  // JS is used ONLY for the hamburger (sidebar open / close)
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__container">

        {/* ===== Logo ===== */}
        <Link to="/" className="navbar__logo">
          <img src="/nextstep_new_logo.png" alt="NextStep logo" className="navbar__logo-img" />
        </Link>

        {/* ===== Menu (desktop inline / mobile right sidebar) ===== */}
        <nav className={`navbar__nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">

          {/* Sidebar header (mobile only) */}
          <div className="navbar__sidebar-head">
            <Link to="/" className="navbar__logo">
              <img src="/nextstep_new_logo.png" alt="NextStep logo" className="navbar__logo-img" />
            </Link>

            <button className="navbar__icon-btn navbar__icon-btn--close" onClick={closeMenu} aria-label="Close menu">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <ul className="navbar__menu">

            <li className="navbar__item">
              <Link to="/" className="navbar__link" onClick={closeMenu}>Home</Link>
            </li>

            <li className="navbar__item">
              <Link to="/about" className="navbar__link" onClick={closeMenu}>About</Link>
            </li>

            {/* Category with sub menu */}
            <li className="navbar__item navbar__item--dropdown">
              <input type="checkbox" id="navCategoryToggle" className="navbar__check" />

              {/* Desktop: normal link (hover opens sub menu) */}
              <Link to="/category" className="navbar__link navbar__link--desktop">
                Category
                <svg className="navbar__chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </Link>

              {/* Mobile: tap to expand sub menu */}
              <label htmlFor="navCategoryToggle" className="navbar__link navbar__link--mobile">
                Category
                <svg className="navbar__chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </label>

              <div className="navbar__dropdown">
                <div className="navbar__dropdown-card">
                  <ul className="navbar__dropdown-list">

                    <li>
                      <Link to="/category/web-development" className="navbar__sub-link" onClick={closeMenu}>
                        <span className="navbar__sub-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
                          </svg>
                        </span>
                        <span className="navbar__sub-text">
                          <strong>Web Development</strong>
                          <small>HTML, CSS, React & more</small>
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/category/data-science" className="navbar__sub-link" onClick={closeMenu}>
                        <span className="navbar__sub-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M18 20V10M12 20V4M6 20v-6" />
                          </svg>
                        </span>
                        <span className="navbar__sub-text">
                          <strong>Data Science</strong>
                          <small>Python, AI & analytics</small>
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/category/design" className="navbar__sub-link" onClick={closeMenu}>
                        <span className="navbar__sub-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                          </svg>
                        </span>
                        <span className="navbar__sub-text">
                          <strong>Design & Creative</strong>
                          <small>UI/UX, graphics, video</small>
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/category/business" className="navbar__sub-link" onClick={closeMenu}>
                        <span className="navbar__sub-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                          </svg>
                        </span>
                        <span className="navbar__sub-text">
                          <strong>Business & Finance</strong>
                          <small>Management, marketing</small>
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/category/languages" className="navbar__sub-link" onClick={closeMenu}>
                        <span className="navbar__sub-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                          </svg>
                        </span>
                        <span className="navbar__sub-text">
                          <strong>Languages</strong>
                          <small>English & communication</small>
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/category/exam-preparation" className="navbar__sub-link" onClick={closeMenu}>
                        <span className="navbar__sub-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                          </svg>
                        </span>
                        <span className="navbar__sub-text">
                          <strong>Exam Preparation</strong>
                          <small>Boards, entrance & govt. exams</small>
                        </span>
                      </Link>
                    </li>

                  </ul>

                  <div className="navbar__dropdown-footer">
                    <span>Not sure where to start?</span>
                    <Link to="/category" onClick={closeMenu}>
                      View all categories
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </li>

            <li className="navbar__item">
              <Link to="/course" className="navbar__link" onClick={closeMenu}>Course</Link>
            </li>

            <li className="navbar__item">
              <Link to="/contact" className="navbar__link" onClick={closeMenu}>Contact</Link>
            </li>

          </ul>

          {/* Login + Create CV inside sidebar (mobile only) */}
          <div className="navbar__sidebar-actions">
            <div className="navbar__login-acc">
              <input type="checkbox" id="navLoginToggle" className="navbar__check" />

              <label htmlFor="navLoginToggle" className="btn btn--ghost navbar__login-label">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
                Login
                <svg className="btn-chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </label>

              <div className="navbar__login-acc-panel">
                <div className="navbar__login-acc-inner">
                  <ul className="navbar__login-list">

                    <li>
                      <Link to="/login?role=student" className="navbar__login-link">
                        <span className="navbar__login-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" />
                          </svg>
                        </span>
                        <span className="navbar__login-text">
                          <strong>Student Login</strong>
                          <small>Access your student dashboard</small>
                        </span>
                        <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>

                    <li>
                      <Link to="/login?role=teacher" className="navbar__login-link">
                        <span className="navbar__login-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </span>
                        <span className="navbar__login-text">
                          <strong>Teacher Login</strong>
                          <small>Manage classes and students</small>
                        </span>
                        <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>

                    <li>
                      <Link to="/login?role=admin" className="navbar__login-link">
                        <span className="navbar__login-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          </svg>
                        </span>
                        <span className="navbar__login-text">
                          <strong>Admin Login</strong>
                          <small>Administration portal</small>
                        </span>
                        <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>

                  </ul>
                </div>
              </div>
            </div>

            <Link to="/create-cv" className="btn btn--primary">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M12 18v-6 M9 15h6" />
              </svg>
              Create CV
            </Link>
          </div>
        </nav>

        {/* ===== Right side ===== */}
        <div className="navbar__right">

          {/* Search bar */}
          <input type="checkbox" id="navSearchToggle" className="navbar__check navbar__search-toggle" />

          <div className="navbar__search">
            <form className="navbar__search-form" action="/search" method="get" role="search">
              <input
                type="text"
                name="q"
                placeholder="Search here"
                aria-label="Search"
                autoComplete="off"
              />

              <button type="reset" className="navbar__search-clear" aria-label="Clear search">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              <button type="submit" className="navbar__search-submit" aria-label="Search">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0 16 8 8 0 0 0 0 16z" />
                </svg>
              </button>
            </form>
          </div>

          {/* Desktop buttons */}
          <div className="navbar__actions">

            <div className="navbar__login">
              <button type="button" className="btn btn--ghost" aria-haspopup="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
                Login
                <svg className="btn-chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <div className="navbar__login-menu">
                <div className="navbar__login-card">
                  <p className="navbar__login-title">Select Login Type</p>
                  <p className="navbar__login-sub">Choose your portal to continue.</p>

                  <ul className="navbar__login-list">

                    <li>
                      <Link to="/login?role=student" className="navbar__login-link">
                        <span className="navbar__login-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" />
                          </svg>
                        </span>
                        <span className="navbar__login-text">
                          <strong>Student Login</strong>
                          <small>Access your student dashboard</small>
                        </span>
                        <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>

                    <li>
                      <Link to="/login?role=teacher" className="navbar__login-link">
                        <span className="navbar__login-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </span>
                        <span className="navbar__login-text">
                          <strong>Teacher Login</strong>
                          <small>Manage classes and students</small>
                        </span>
                        <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>

                    <li>
                      <Link to="/login?role=admin" className="navbar__login-link">
                        <span className="navbar__login-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          </svg>
                        </span>
                        <span className="navbar__login-text">
                          <strong>Admin Login</strong>
                          <small>Administration portal</small>
                        </span>
                        <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>

                  </ul>
                </div>
              </div>
            </div>

            <Link to="/create-cv" className="btn btn--primary">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M12 18v-6 M9 15h6" />
              </svg>
              Create CV
            </Link>

          </div>

          {/* Mobile icons */}
          <label
            htmlFor="navSearchToggle"
            className="navbar__icon-btn navbar__icon-btn--search"
            aria-label="Toggle search"
          >
            <svg className="icon-search" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
            </svg>
            <svg className="icon-close" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </label>

          {/* Mobile profile */}
          <div className="navbar__profile">
            <input type="checkbox" id="navProfileToggle" className="navbar__check navbar__profile-toggle" />

            <label htmlFor="navProfileToggle" className="navbar__icon-btn" aria-label="Login options">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
              </svg>
            </label>

            <div className="navbar__profile-menu">
              <div className="navbar__login-card">
                <p className="navbar__login-title">Select Login Type</p>
                <p className="navbar__login-sub">Choose your portal to continue.</p>

                <ul className="navbar__login-list">

                  <li>
                    <Link to="/login?role=student" className="navbar__login-link">
                      <span className="navbar__login-icon">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" />
                        </svg>
                      </span>
                      <span className="navbar__login-text">
                        <strong>Student Login</strong>
                        <small>Access your student dashboard</small>
                      </span>
                      <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>

                  <li>
                    <Link to="/login?role=teacher" className="navbar__login-link">
                      <span className="navbar__login-icon">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </span>
                      <span className="navbar__login-text">
                        <strong>Teacher Login</strong>
                        <small>Manage classes and students</small>
                      </span>
                      <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>

                  <li>
                    <Link to="/login?role=admin" className="navbar__login-link">
                      <span className="navbar__login-icon">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      </span>
                      <span className="navbar__login-text">
                        <strong>Admin Login</strong>
                        <small>Administration portal</small>
                      </span>
                      <svg className="navbar__login-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>

                </ul>
              </div>
            </div>
          </div>

          <button className="navbar__toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>

      {/* Dark overlay behind the sidebar (mobile) */}
      <div
        className={`navbar__overlay ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
      ></div>

    </header>
  );
}

export default Navbar;

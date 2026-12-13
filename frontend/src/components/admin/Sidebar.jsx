
import { Link, useLocation } from "react-router-dom";
import "../../styles/admin/Sidebar.css";

function Sidebar() {
  const location = useLocation();

  const closeSidebar = () => {
    document.body.classList.remove("admin-sidebar-toggled");
  };

  const isActive = (path) => location.pathname === path;

  const isGroupActive = (paths) =>
    paths.some(
      (path) =>
        location.pathname === path ||
        location.pathname.startsWith(path + "/")
    );

  const linkClass = (path) =>
    `admin-menu__link ${isActive(path) ? "is-active" : ""}`;

  const groupClass = (paths) =>
    `admin-menu__group ${isGroupActive(paths) ? "is-active" : ""}`;

  return (
    <>
      <aside className="admin-sidebar">

        {/* Logo */}
        <div className="admin-sidebar__head">
          <Link
            to="/admin"
            className="admin-sidebar__logo"
            onClick={closeSidebar}
          >
            <img src="/nextstep_new_logo.png" alt="NextStep" />
          </Link>

          <button
            type="button"
            className="admin-sidebar__close"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <svg viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="admin-sidebar__nav">

          <p className="admin-sidebar__label">Main Menu</p>

          <ul className="admin-menu">

            {/* Dashboard */}
            <li>
              <Link
                to="/admin"
                className={linkClass("/admin")}
                onClick={closeSidebar}
              >
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>Dashboard</span>
              </Link>
            </li>

            {/* Categories */}
            <li>
              <details
                className={groupClass([
                  "/admin/all_category",
                  "/admin/add_category"
                ])}
                open={isGroupActive([
                  "/admin/all_category",
                  "/admin/add_category"
                ])}
              >
                <summary className="admin-menu__link">
                  <svg viewBox="0 0 24 24">
                    <path d="m12 2 10 5-10 5L2 7z M2 17l10 5 10-5 M2 12l10 5 10-5" />
                  </svg>
                  <span>Categories</span>
                  <svg className="admin-menu__chevron" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <ul className="admin-submenu">
                  <li>
                    <Link
                      to="/admin/all_category"
                      className={linkClass("/admin/all_category")}
                      onClick={closeSidebar}
                    >
                      All Categories
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/add_category"
                      className={linkClass("/admin/add_category")}
                      onClick={closeSidebar}
                    >
                      Add Category
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            {/* Students */}
            <li>
              <details
                className={groupClass([
                  "/admin/all_student",
                  "/admin/add_student"
                ])}
                open={isGroupActive([
                  "/admin/all_student",
                  "/admin/add_student"
                ])}
              >
                <summary className="admin-menu__link">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>Students</span>
                  <svg className="admin-menu__chevron" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <ul className="admin-submenu">
                  <li>
                    <Link
                      to="/admin/all_student"
                      className={linkClass("/admin/all_student")}
                      onClick={closeSidebar}
                    >
                      All Students
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/add_student"
                      className={linkClass("/admin/add_student")}
                      onClick={closeSidebar}
                    >
                      Add Student
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            {/* Teachers */}
            <li>
              <details
                className={groupClass([
                  "/admin/all_teacher",
                  "/admin/add_teacher"
                ])}
                open={isGroupActive([
                  "/admin/all_teacher",
                  "/admin/add_teacher"
                ])}
              >
                <summary className="admin-menu__link">
                  <svg viewBox="0 0 24 24">
                    <path d="m22 10-10-5-10 5 10 5z M6 12v5c3 3 9 3 12 0v-5 M22 10v6" />
                  </svg>
                  <span>Teachers</span>
                  <svg className="admin-menu__chevron" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <ul className="admin-submenu">
                  <li>
                    <Link
                      to="/admin/all_teacher"
                      className={linkClass("/admin/all_teacher")}
                      onClick={closeSidebar}
                    >
                      All Teachers
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/add_teacher"
                      className={linkClass("/admin/add_teacher")}
                      onClick={closeSidebar}
                    >
                      Add Teacher
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

          </ul>

          <p className="admin-sidebar__label admin-sidebar__label--system">
            Management
          </p>

          <ul className="admin-menu">

            {/* Reports */}
            {/* <li>
              <Link
                to="/admin/reports"
                className={linkClass("/admin/reports")}
                onClick={closeSidebar}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M18 20V10M12 20V4M6 20v-6" />
                </svg>
                <span>Reports & Analytics</span>
              </Link>
            </li> */}

            {/* Settings */}
            {/* <li>
              <Link
                to="/admin/settings"
                className={linkClass("/admin/settings")}
                onClick={closeSidebar}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.76.57l-.05.07h-3.4l-.04-.08a1.7 1.7 0 0 0-1.49-1.02l-.09-.01-2.94-1.7.02-.08a1.7 1.7 0 0 0-.57-1.76l-.07-.05v-3.4l.08-.04a1.7 1.7 0 0 0 1.02-1.49l.01-.09 1.7-2.94.08.02a1.7 1.7 0 0 0 1.76-.57l.05-.07h3.4l.04.08a1.7 1.7 0 0 0 1.49 1.02l.09.01 2.94 1.7-.02.08a1.7 1.7 0 0 0 .57 1.76l.07.05v3.4z" />
                </svg>
                <span>Settings</span>
              </Link>
            </li> */}

          </ul>
        </nav>

        {/* Footer */}
        <div className="admin-sidebar__foot">
          <Link
            to="/login?role=admin"
            className={linkClass("/login")}
            onClick={closeSidebar}
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" />
            </svg>
            <span>Logout</span>
          </Link>

          <div className="admin-sidebar__version">
            NEXTSTEP ADMIN <span>•</span> v1.0
          </div>
        </div>

      </aside>

      <div className="admin-overlay" onClick={closeSidebar}></div>
    </>
  );
}

export default Sidebar;

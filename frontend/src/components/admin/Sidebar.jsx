
import { useLocation } from "react-router-dom";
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
          <a href="/admin" className="admin-sidebar__logo">
            <img src="/nextstep_new_logo.png" alt="NextStep" />
          </a>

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
              <a
                href="/admin"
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
              </a>
            </li>

            {/* Courses */}
            {/* <li>
              <details className={groupClass(["/admin/courses"])} open={isGroupActive(["/admin/courses"])}>
                <summary className="admin-menu__link">
                  <svg viewBox="0 0 24 24">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                  <span>Courses</span>
                  <svg className="admin-menu__chevron" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <ul className="admin-submenu">
                  <li>
                    <a href="/admin/courses" className={linkClass("/admin/courses")} onClick={closeSidebar}>
                      All Courses
                    </a>
                  </li>
                  <li>
                    <a href="/admin/courses/add" className={linkClass("/admin/courses/add")} onClick={closeSidebar}>
                      Add Course
                    </a>
                  </li>
                </ul>
              </details>
            </li> */}

            {/* Categories */}
            <li>
              <details className={groupClass(["/admin/categories"])} open={isGroupActive(["/admin/categories"])}>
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
                    <a href="/admin/categories" className={linkClass("/admin/categories")} onClick={closeSidebar}>
                      All Categories
                    </a>
                  </li>
                  <li>
                    <a href="/admin/categories/add" className={linkClass("/admin/categories/add")} onClick={closeSidebar}>
                      Add Category
                    </a>
                  </li>
                </ul>
              </details>
            </li>

            {/* Students */}
            <li>
              <details className={groupClass(["/admin/students"])} open={isGroupActive(["/admin/students"])}>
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
                    <a href="/admin/students" className={linkClass("/admin/students")} onClick={closeSidebar}>
                      All Students
                    </a>
                  </li>
                  <li>
                    <a href="/admin/students/add" className={linkClass("/admin/students/add")} onClick={closeSidebar}>
                      Add Student
                    </a>
                  </li>
                </ul>
              </details>
            </li>

            {/* Teachers */}
            <li>
              <details className={groupClass(["/admin/teachers"])} open={isGroupActive(["/admin/teachers"])}>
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
                    <a href="/admin/teachers" className={linkClass("/admin/teachers")} onClick={closeSidebar}>
                      All Teachers
                    </a>
                  </li>
                  <li>
                    <a href="/admin/teachers/add" className={linkClass("/admin/teachers/add")} onClick={closeSidebar}>
                      Add Teacher
                    </a>
                  </li>
                </ul>
              </details>
            </li>

            {/* Enrollments */}
            {/* <li>
              <details className={groupClass(["/admin/enrollments"])} open={isGroupActive(["/admin/enrollments"])}>
                <summary className="admin-menu__link">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6v4H9z M9 14l2 2 4-4" />
                  </svg>
                  <span>Enrollments</span>
                  <svg className="admin-menu__chevron" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <ul className="admin-submenu">
                  <li>
                    <a href="/admin/enrollments" className={linkClass("/admin/enrollments")} onClick={closeSidebar}>
                      All Enrollments
                    </a>
                  </li>
                  <li>
                    <a href="/admin/enrollments/pending" className={linkClass("/admin/enrollments/pending")} onClick={closeSidebar}>
                      Pending Requests
                    </a>
                  </li>
                </ul>
              </details>
            </li> */}

            {/* Payments */}
            {/* <li>
              <details className={groupClass(["/admin/payments"])} open={isGroupActive(["/admin/payments"])}>
                <summary className="admin-menu__link">
                  <svg viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M2 10h20" />
                  </svg>
                  <span>Payments</span>
                  <svg className="admin-menu__chevron" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <ul className="admin-submenu">
                  <li>
                    <a href="/admin/payments" className={linkClass("/admin/payments")} onClick={closeSidebar}>
                      All Payments
                    </a>
                  </li>
                  <li>
                    <a href="/admin/payments/refunds" className={linkClass("/admin/payments/refunds")} onClick={closeSidebar}>
                      Refunds
                    </a>
                  </li>
                </ul>
              </details>
            </li> */}

            {/* Contact Messages */}
            {/* <li>
              <a
                href="/admin/messages"
                className={linkClass("/admin/messages")}
                onClick={closeSidebar}
              >
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
                <span>Contact Messages</span>
                <b className="admin-menu__pill">3</b>
              </a>
            </li> */}

          </ul>

          <p className="admin-sidebar__label admin-sidebar__label--system">
            Management
          </p>

          <ul className="admin-menu">

            <li>
              <a href="/admin/reports" className={linkClass("/admin/reports")} onClick={closeSidebar}>
                <svg viewBox="0 0 24 24">
                  <path d="M18 20V10M12 20V4M6 20v-6" />
                </svg>
                <span>Reports & Analytics</span>
              </a>
            </li>

            <li>
              <a href="/admin/settings" className={linkClass("/admin/settings")} onClick={closeSidebar}>
                <svg viewBox="0 0 24 24">
                  <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.76.57l-.05.07h-3.4l-.04-.08a1.7 1.7 0 0 0-1.49-1.02l-.09-.01-2.94-1.7.02-.08a1.7 1.7 0 0 0-.57-1.76l-.07-.05v-3.4l.08-.04a1.7 1.7 0 0 0 1.02-1.49l.01-.09 1.7-2.94.08.02a1.7 1.7 0 0 0 1.76-.57l.05-.07h3.4l.04.08a1.7 1.7 0 0 0 1.49 1.02l.09.01 2.94 1.7-.02.08a1.7 1.7 0 0 0 .57 1.76l.07.05v3.4z" />
                </svg>
                <span>Settings</span>
              </a>
            </li>

          </ul>
        </nav>

        {/* Footer */}
        <div className="admin-sidebar__foot">
          <a
            href="/login?role=admin"
            className={linkClass("/login")}
            onClick={closeSidebar}
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" />
            </svg>
            <span>Logout</span>
          </a>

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

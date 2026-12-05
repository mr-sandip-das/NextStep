import Sidebar from "../../components/admin/Sidebar";
import Navbar from "../../components/admin/Navbar";
import Footer from "../../components/admin/Footer";
import "../../styles/admin/Dashboard.css";

function Dashboard() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <Navbar />

        <main className="admin-dashboard">




          {/* ===== Platform overview ===== */}
          <div className="dash-section-head">
            <div>
              <h2>Platform Overview</h2>
              <p>Important statistics about your platform.</p>
            </div>
            <span className="dash-date">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z M16 2v4 M8 2v4 M3 10h18" /></svg>
              03 Dec 2026
            </span>
          </div>

          <div className="stat-grid">

            {/* 1 */}
            <article className="stat-card stat-card--blue">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 8.2%</span>
              </div>
              <p className="stat-card__label">Total Courses</p>
              <h3 className="stat-card__value">48</h3>
              <p className="stat-card__note">Courses on your platform</p>
            </article>

            {/* 2 */}
            <article className="stat-card stat-card--green">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17 11l2 2 4-4" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 12.5%</span>
              </div>
              <p className="stat-card__label">Active Students</p>
              <h3 className="stat-card__value">12,480</h3>
              <p className="stat-card__note">Currently active students</p>
            </article>

            {/* 3 */}
            <article className="stat-card stat-card--orange">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M18 8l5 5 M23 8l-5 5" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--down">↓ 2.1%</span>
              </div>
              <p className="stat-card__label">Inactive Students</p>
              <h3 className="stat-card__value">320</h3>
              <p className="stat-card__note">Currently inactive students</p>
            </article>

            {/* 4 */}
            <article className="stat-card stat-card--green">
              <div className="stat-card__top">
                <span className="stat-card__icon stat-card__icon--text">₹</span>
                <span className="stat-card__trend stat-card__trend--up">↑ 15.3%</span>
              </div>
              <p className="stat-card__label">Total Revenue</p>
              <h3 className="stat-card__value">₹4,52,800</h3>
              <p className="stat-card__note">Total paid enrollment amount</p>
            </article>

            {/* 5 */}
            <article className="stat-card stat-card--blue">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z M16 2v4 M8 2v4 M3 10h18 M9 16l2 2 4-4" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--down">↓ 25.8%</span>
              </div>
              <p className="stat-card__label">This Month Revenue</p>
              <h3 className="stat-card__value">₹68,400</h3>
              <p className="stat-card__note">December 2026</p>
            </article>

            {/* 6 */}
            <article className="stat-card stat-card--purple">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z M16 2v4 M8 2v4 M3 10h18" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 14.9%</span>
              </div>
              <p className="stat-card__label">Last Month Revenue</p>
              <h3 className="stat-card__value">₹92,150</h3>
              <p className="stat-card__note">November 2026</p>
            </article>

            {/* 7 */}
            <article className="stat-card stat-card--red">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 4v6h6 M3.51 15a9 9 0 1 0 2.13-9.36L1 10" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--down">↓ 3.4%</span>
              </div>
              <p className="stat-card__label">Refund Amount</p>
              <h3 className="stat-card__value">₹5,200</h3>
              <p className="stat-card__note">4 processed refunds</p>
            </article>

            {/* 8 */}
            <article className="stat-card stat-card--blue">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6v4H9z M9 14l2 2 4-4" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 9.7%</span>
              </div>
              <p className="stat-card__label">Total Enrollments</p>
              <h3 className="stat-card__value">1,860</h3>
              <p className="stat-card__note">Valid course enrollments</p>
            </article>

            {/* 9 */}
            {/* <article className="stat-card stat-card--purple">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 6.1%</span>
              </div>
              <p className="stat-card__label">This Month Enrollments</p>
              <h3 className="stat-card__value">142</h3>
              <p className="stat-card__note">New enrollments in December</p>
            </article> */}

            {/* 10 */}
            {/* <article className="stat-card stat-card--red">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M15 9l-6 6 M9 9l6 6" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--down">↓ 1.8%</span>
              </div>
              <p className="stat-card__label">Cancelled Enrollments</p>
              <h3 className="stat-card__value">37</h3>
              <p className="stat-card__note">Cancelled by students</p>
            </article> */}

            {/* 11 */}
            {/* <article className="stat-card stat-card--teal">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 4.0%</span>
              </div>
              <p className="stat-card__label">Total Teachers</p>
              <h3 className="stat-card__value">64</h3>
              <p className="stat-card__note">Verified instructors</p>
            </article> */}

            {/* 12 */}
            {/* <article className="stat-card stat-card--teal">
              <div className="stat-card__top">
                <span className="stat-card__icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12" /></svg>
                </span>
                <span className="stat-card__trend stat-card__trend--up">↑ 11.2%</span>
              </div>
              <p className="stat-card__label">Certificates Issued</p>
              <h3 className="stat-card__value">956</h3>
              <p className="stat-card__note">Completed course certificates</p>
            </article> */}

          </div>



        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;
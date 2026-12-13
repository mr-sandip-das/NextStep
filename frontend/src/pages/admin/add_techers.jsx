
import "../../styles/admin/admin_from.css";

import Navbar from "../../components/admin/Navbar.jsx";
import Sidebar from "../../components/admin/Sidebar.jsx";
import Footer from "../../components/admin/Footer.jsx";

function AddTeacher() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <Navbar />

        <main className="admin-form-page">

          {/* Page Header */}
          <div className="admin-form-header">
            <div>
              <h2>Add New Teacher</h2>
              <p>Create a new teacher account for NextStep.</p>
            </div>

            <div className="admin-form-breadcrumb">
              <span>Dashboard</span>
              <span>/</span>
              <span>Teachers</span>
              <span>/</span>
              <strong>Add Teacher</strong>
            </div>
          </div>

          {/* Teacher Form */}
          <form className="admin-form">

            <section className="admin-form-card">

              <div className="admin-form-section-header">
                <div>
                  <h3>Teacher Information</h3>
                  <p>Enter the teacher's basic account details.</p>
                </div>
              </div>

              <div className="admin-form-grid">

                {/* Teacher Name */}
                <div className="admin-form-group">
                  <label>
                    Teacher Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter teacher name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="admin-form-group">
                  <label>
                    Email Address <span>*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter teacher email"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="admin-form-group">
                  <label>
                    Phone Number <span>*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    required
                  />
                </div>

                {/* Password */}
                <div className="admin-form-group">
                  <label>
                    Password <span>*</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    required
                  />
                </div>

              </div>
            </section>

            {/* Form Actions */}
            <div className="admin-form-actions">
              <button
                type="reset"
                className="admin-form-reset"
              >
                Reset
              </button>

              <button
                type="submit"
                className="admin-form-submit"
              >
                Add Teacher
              </button>
            </div>

          </form>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default AddTeacher;

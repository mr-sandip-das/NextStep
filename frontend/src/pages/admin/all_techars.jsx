
import { Link } from "react-router-dom";
import "../../styles/admin/admin_table.css";

import Navbar from "../../components/admin/Navbar.jsx";
import Sidebar from "../../components/admin/Sidebar.jsx";
import Footer from "../../components/admin/Footer.jsx";

function AllTeachers() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <Navbar />

        <main className="admin-table-page">

          {/* Page Header */}
          <div className="admin-table-header">
            <div>
              <h2>All Teachers</h2>
              <p>Manage all registered teachers on NextStep.</p>
            </div>

            <Link to="/admin/add_teacher" className="admin-add-btn">
              <span>+</span>
              Add Teacher
            </Link>
          </div>

          {/* Statistics */}
          <div className="admin-table-stats">

            <div className="admin-stat-card">
              <div className="admin-stat-icon student-icon">
                <i className="fa-solid fa-chalkboard-user"></i>
              </div>
              <div>
                <p>Total Teachers</p>
                <h3>06</h3>
                <span>All registered teachers</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon active-icon">
                <i className="fa-solid fa-circle-check"></i>
              </div>
              <div>
                <p>Active Teachers</p>
                <h3>05</h3>
                <span>Currently active</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon inactive-icon">
                <i className="fa-solid fa-circle-pause"></i>
              </div>
              <div>
                <p>Inactive Teachers</p>
                <h3>01</h3>
                <span>Currently inactive</span>
              </div>
            </div>

          </div>

          {/* Teacher Table */}
          <div className="admin-table-card">

            <div className="admin-table-top">
              <div>
                <h3>Teacher List</h3>
                <p>View and manage all registered teachers.</p>
              </div>

              <div className="admin-table-tools">
                <div className="admin-search-box">
                  <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                  <input
                    type="text"
                    placeholder="Search teacher..."
                  />
                </div>

                <button type="button" className="admin-filter-btn">
                  <i className="fa-solid fa-filter"></i> Filter
                </button>
              </div>
            </div>

            <div className="admin-table-responsive">
              <table className="admin-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Teacher</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                    <th>Status</th>
                    <th>Joined Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>01</td>
                    <td>
                      <div className="admin-user-info">
                        <img src="https://i.pravatar.cc/100?img=12" alt="Rahul Sharma" />
                        <div>
                          <h4>Rahul Sharma</h4>
                          <span>Teacher ID: TCH001</span>
                        </div>
                      </div>
                    </td>
                    <td>rahul@gmail.com</td>
                    <td>9876543210</td>
                    <td>
                      <span className="admin-status status-active">Active</span>
                    </td>
                    <td>01 Dec 2026</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">View</button>
                        <button type="button" className="admin-action-btn edit-btn">Edit</button>
                        <button type="button" className="admin-action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>02</td>
                    <td>
                      <div className="admin-user-info">
                        <img src="https://i.pravatar.cc/100?img=47" alt="Priya Das" />
                        <div>
                          <h4>Priya Das</h4>
                          <span>Teacher ID: TCH002</span>
                        </div>
                      </div>
                    </td>
                    <td>priya@gmail.com</td>
                    <td>9876543211</td>
                    <td>
                      <span className="admin-status status-active">Active</span>
                    </td>
                    <td>02 Dec 2026</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">View</button>
                        <button type="button" className="admin-action-btn edit-btn">Edit</button>
                        <button type="button" className="admin-action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>03</td>
                    <td>
                      <div className="admin-user-info">
                        <img src="https://i.pravatar.cc/100?img=13" alt="Amit Kumar" />
                        <div>
                          <h4>Amit Kumar</h4>
                          <span>Teacher ID: TCH003</span>
                        </div>
                      </div>
                    </td>
                    <td>amit@gmail.com</td>
                    <td>9876543212</td>
                    <td>
                      <span className="admin-status status-active">Active</span>
                    </td>
                    <td>03 Dec 2026</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">View</button>
                        <button type="button" className="admin-action-btn edit-btn">Edit</button>
                        <button type="button" className="admin-action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>04</td>
                    <td>
                      <div className="admin-user-info">
                        <img src="https://i.pravatar.cc/100?img=44" alt="Sneha Roy" />
                        <div>
                          <h4>Sneha Roy</h4>
                          <span>Teacher ID: TCH004</span>
                        </div>
                      </div>
                    </td>
                    <td>sneha@gmail.com</td>
                    <td>9876543213</td>
                    <td>
                      <span className="admin-status status-active">Active</span>
                    </td>
                    <td>04 Dec 2026</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">View</button>
                        <button type="button" className="admin-action-btn edit-btn">Edit</button>
                        <button type="button" className="admin-action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>05</td>
                    <td>
                      <div className="admin-user-info">
                        <img src="https://i.pravatar.cc/100?img=14" alt="Arjun Das" />
                        <div>
                          <h4>Arjun Das</h4>
                          <span>Teacher ID: TCH005</span>
                        </div>
                      </div>
                    </td>
                    <td>arjun@gmail.com</td>
                    <td>9876543214</td>
                    <td>
                      <span className="admin-status status-inactive">Inactive</span>
                    </td>
                    <td>05 Dec 2026</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">View</button>
                        <button type="button" className="admin-action-btn edit-btn">Edit</button>
                        <button type="button" className="admin-action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>06</td>
                    <td>
                      <div className="admin-user-info">
                        <img src="https://i.pravatar.cc/100?img=49" alt="Neha Singh" />
                        <div>
                          <h4>Neha Singh</h4>
                          <span>Teacher ID: TCH006</span>
                        </div>
                      </div>
                    </td>
                    <td>neha@gmail.com</td>
                    <td>9876543215</td>
                    <td>
                      <span className="admin-status status-active">Active</span>
                    </td>
                    <td>06 Dec 2026</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">View</button>
                        <button type="button" className="admin-action-btn edit-btn">Edit</button>
                        <button type="button" className="admin-action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>

                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="admin-table-footer">
              <p>
                Showing <strong>1 to 6</strong> of <strong>6</strong> teachers
              </p>

              <div className="admin-pagination">
                <button type="button" disabled>Previous</button>
                <button type="button" className="active-page">1</button>
                <button type="button" disabled>Next</button>
              </div>
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default AllTeachers;

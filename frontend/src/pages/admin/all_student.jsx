
import "../../styles/admin/admin_table.css";

import Navbar from "../../components/admin/Navbar.jsx";
import Sidebar from "../../components/admin/Sidebar.jsx";
import Footer from "../../components/admin/Footer.jsx";
import { Link } from "react-router-dom";
import { fetchStudent } from "../../services/adminService.js";
import { useEffect, useState } from "react";
import { deleteUser } from "../../services/adminService.js";
import toast from "react-hot-toast";

function AllStudent() {
  var ind=1;

  const [student, setStudent] = useState([]);

  useEffect(() => {
    const studentData = async () => {
      try {
        const resp = await fetchStudent();
        setStudent(resp.data.data);

      } catch (error) {
        console.log(error);

      }
    }
    studentData();
  }, []);

  const DeleteClick=async (id)=>{
    try {
      const {data}=await deleteUser(id);
      const result=student.filter((user)=>{
        return user._id != data.deleteStudent._id
      });
      setStudent(result);
      
     if (data.success) {
        toast.success(data.message || "student Delete successful!");
      } else {
        toast.error(data.message || "student Delete failed!");
      }

    } catch (error) {
      console.log("Delete Error:", error);

      toast.error(
        error.response?.data?.message || "Something went wrong!"
      );

    }
  }


  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <Navbar />

        <main className="admin-table-page">

          {/* Page Heading */}
          <div className="admin-table-header">
            <div>
              <h2>Students Management</h2>
              <p>Manage, monitor and organize all registered students.</p>
            </div>
            <Link to="/admin/add_student" >
              <button className="admin-add-btn">
                <span>+</span> Add Student
              </button>
            </Link>
          </div>

          {/* Statistics */}
          <div className="admin-table-stats">

            <div className="admin-stat-card">
              <div className="admin-stat-icon student-icon">♙</div>
              <div>
                <p>Total Students</p>
                <h3>1,250</h3>
                <span>Registered students</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon active-icon">✓</div>
              <div>
                <p>Active Students</p>
                <h3>1,120</h3>
                <span>Currently active</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon inactive-icon">◷</div>
              <div>
                <p>Inactive Students</p>
                <h3>130</h3>
                <span>Currently inactive</span>
              </div>
            </div>

          </div>

          {/* Table Container */}
          <section className="admin-table-card">

            {/* Table Header */}
            <div className="admin-table-top">
              <div>
                <h3>All Students</h3>
                <p>Complete list of registered students</p>
              </div>

              <div className="admin-table-tools">
                <div className="admin-search-box">
                  <span>⌕</span>
                  <input
                    type="text"
                    placeholder="Search student..."
                  />
                </div>

                {/* <button className="admin-filter-btn">
                  <span>☷</span> Filter
                </button> */}
              </div>
            </div>

            {/* Students Table */}
            <div className="admin-table-responsive">
              <table className="admin-table">

                <thead>
                  <tr>
                    <th>STUDENT ID</th>
                    <th>STUDENT</th>
                    <th>EMAIL ADDRESS</th>
                    <th>PHONE NUMBER</th>
                    <th>COURSE</th>
                    <th>JOINED DATE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>

                  {

                    student.map((item) => (

                      <tr key={item._id}>
                        <td>{ind++}</td>
                        <td>
                          <div className="admin-user-info">
                            <img
                              src="https://i.pravatar.cc/100?img=12"
                              alt="Rahul Das"
                            />
                            <div>
                              <h4>{item.name}</h4>
                              <span>{item.role}</span>
                            </div>
                          </div>
                        </td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>Full Stack Development</td>
                        <td>
                          {new Date(item.createdAt).toLocaleDateString("en-IN")}
                        </td>
                        <td><span className="admin-status status-active">Active</span></td>
                        <td>
                          <div className="admin-table-actions">
                            <button className="admin-action-btn view-btn">View</button>
                            <button className="admin-action-btn edit-btn">Edit</button>
                            
                              <button className="admin-action-btn delete-btn" onClick={()=>DeleteClick(item._id)}>Delete</button>
                          </div>
                        </td>
                      </tr>

                    ))
                  }




                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="admin-table-footer">
              <p>Showing <strong>1–5</strong> of <strong>1,250</strong> students</p>

              <div className="admin-pagination">
                <button disabled>Previous</button>
                <button className="active-page">1</button>
                <button>2</button>
                <button>3</button>
                <button>...</button>
                <button>250</button>
                <button>Next</button>
              </div>
            </div>

          </section>

        </main>

        <Footer />
      </div>
    </div>
  );
}

export default AllStudent;

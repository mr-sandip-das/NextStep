
import { Link } from "react-router-dom";
import "../../styles/admin/admin_table.css";
import { deleteCategories } from "../../services/adminService.js";

import Navbar from "../../components/admin/Navbar.jsx";
import Sidebar from "../../components/admin/Sidebar.jsx";
import Footer from "../../components/admin/Footer.jsx";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { fetchCategories } from "../../services/adminService.js";

function AllCategories() {
   var ind=1;

  const [categories, setCategories] = useState([]);

    useEffect(() => {
      const categoriesData = async () => {
        try {
          const resp = await fetchCategories();
          setCategories(resp.data.data);
  
        } catch (error) {
          console.log(error);
  
        }
      }
      categoriesData();
    }, []);

      const DeleteClick=async (id)=>{
    try {
      const {data}=await deleteCategories(id);
      const result=categories.filter((catag)=>{
        return catag._id != data.deleteCategorie._id
      });
      setCategories(result);
      
     if (data.success) {
        toast.success(data.message || "Categorie Delete successful!");
      } else {
        toast.error(data.message || "Categorie Delete failed!");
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

          {/* Page Header */}
          <div className="admin-table-header">
            <div>
              <h2>All Categories</h2>
              <p>Manage all course categories on NextStep.</p>
            </div>

            <Link to="/admin/add_category" className="admin-add-btn">
              <span>+</span>
              Add Category
            </Link>
          </div>

          {/* Statistics */}
          <div className="admin-table-stats">

            <div className="admin-stat-card">
              <div className="admin-stat-icon student-icon">
                <i className="fa-solid fa-layer-group"></i>
              </div>

              <div>
                <p>Total Categories</p>
                <h3>06</h3>
                <span>All registered categories</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon active-icon">
                <i className="fa-solid fa-circle-check"></i>
              </div>

              <div>
                <p>Active Categories</p>
                <h3>05</h3>
                <span>Currently available</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon inactive-icon">
                <i className="fa-solid fa-circle-pause"></i>
              </div>

              <div>
                <p>Inactive Categories</p>
                <h3>01</h3>
                <span>Currently unavailable</span>
              </div>
            </div>

          </div>

          {/* Categories Table */}
          <div className="admin-table-card">

            {/* Table Header */}
            <div className="admin-table-top">
              <div>
                <h3>Category List</h3>
                <p>View and manage all registered categories.</p>
              </div>

              <div className="admin-table-tools">
                <div className="admin-search-box">
                  <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>

                  <input
                    type="text"
                    placeholder="Search category..."
                  />
                </div>

                <button type="button" className="admin-filter-btn">
                  <i className="fa-solid fa-filter"></i> Filter
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="admin-table-responsive">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Category Name</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {

                    categories.map((item) => (

                    <tr key={item._id}>
                    <td>{ind++}</td>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.description}</td>
                    <td>
                      <span className="admin-status status-active">
                        {item.status}
                      </span>
                    </td>
                    <td>{new Date(item.createdAt).toLocaleDateString("en-IN")}</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-action-btn view-btn">
                          View
                        </button>
                        <button type="button" className="admin-action-btn edit-btn">
                          Edit
                        </button>
                        <button type="button" className="admin-action-btn delete-btn" onClick={()=>DeleteClick(item._id)}>
                          Delete
                        </button>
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
              <p>
                Showing <strong>1 to 6</strong> of <strong>6</strong> categories
              </p>

              <div className="admin-pagination">
                <button type="button" disabled>
                  Previous
                </button>

                <button type="button" className="active-page">
                  1
                </button>

                <button type="button" disabled>
                  Next
                </button>
              </div>
            </div>

          </div>

        </main>

        <Footer />
      </div>
    </div>
  );
}

export default AllCategories;

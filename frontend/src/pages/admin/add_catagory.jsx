
import "../../styles/admin/admin_from.css";

import Navbar from "../../components/admin/Navbar.jsx";
import Sidebar from "../../components/admin/Sidebar.jsx";
import Footer from "../../components/admin/Footer.jsx";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addCategories } from "../../services/adminService.js";

function AddCategory() {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("active");
  

  const navigate = useNavigate();

  const handleForm = async (e) => {
    e.preventDefault();

    try {

      const formdata = {
        name,
        description,
        status
      };

      const { data } = await addCategories(formdata);

      if (data.success) {
        toast.success(data.message || "Categorie add successful!");
        navigate(`/admin//all_category`);
      } else {
        toast.error(data.message || "Categorie add failed!");
      }

    } catch (error) {
      console.log("Categorie add Error:", error);

      toast.error(
        error.response?.data?.message || "Something went wrong!"
      );

    }
  };


  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <Navbar />

        <main className="admin-form-page">

          {/* Page Header */}
          <div className="admin-form-header">
            <div>
              <h2>Add New Category</h2>
              <p>Create a new course category for NextStep.</p>
            </div>

            <div className="admin-form-breadcrumb">
              <span>Dashboard</span>
              <span>/</span>
              <span>Categories</span>
              <span>/</span>
              <strong>Add Category</strong>
            </div>
          </div>

          {/* Category Form */}
          <form className="admin-form" onSubmit={handleForm}>

            <section className="admin-form-card">

              <div className="admin-form-section-header">
                <div>
                  <h3>Category Information</h3>
                  <p>Enter the basic details of the category.</p>
                </div>
              </div>

              <div className="admin-form-grid">

                {/* Category Name */}
                <div className="admin-form-group">
                  <label>
                    Category Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter category name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Category Status */}
                <div className="admin-form-group">
                  <label>Category Status</label>

                  <select
                    defaultValue="active"
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="active">Active</option>
                    <option value="inActive">Inactive</option>
                  </select>
                </div>

                {/* Description */}
                <div className="admin-form-group admin-form-full">
                  <label>Category Description</label>

                  <textarea
                    rows="4"
                    placeholder="Enter category description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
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
                Add Category
              </button>

            </div>

          </form>

        </main>

        <Footer />
      </div>
    </div>
  );
}

export default AddCategory;

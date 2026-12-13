
import "../../styles/admin/admin_from.css";

import Navbar from "../../components/admin/Navbar.jsx";
import Sidebar from "../../components/admin/Sidebar.jsx";
import Footer from "../../components/admin/Footer.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { registerUser } from "../../services/authService.js";

function AddStudent() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const role="student";

    const navigate = useNavigate();

     const handleForm = async (e) => {
    e.preventDefault();

    try {

      const formdata = {
        name,
        phone,
        email,
        password,
        role
      };

      const { data } = await registerUser(formdata);

      if (data.success) {
        toast.success(data.message || "student add successful!");
        navigate(`/admin/all_student`);
      } else {
        toast.error(data.message || "student add failed!");
      }

    } catch (error) {
      console.log("student add Error:", error);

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
              <h2>Add New Student</h2>
              <p>Create a new student account.</p>
            </div>

            <div className="admin-form-breadcrumb">
              <span>Dashboard</span>
              <span>/</span>
              <span>Students</span>
              <span>/</span>
              <strong>Add Student</strong>
            </div>
          </div>

          {/* Student Form */}
          <form className="admin-form" onSubmit={handleForm}>

            <section className="admin-form-card">

              <div className="admin-form-section-header">
                <div>
                  <h3>Student Information</h3>
                  <p>Enter the student's account details.</p>
                </div>
              </div>

              <div className="admin-form-grid">

                <div className="admin-form-group">
                  <label>
                    Student Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>
                    Student Email <span>*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter student email"
                    required
                    value={email}
                onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>
                    Phone Number <span>*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>
                    Password <span>*</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Enter password"
                    required
                    value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={3}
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
                Add Student
              </button>
            </div>

          </form>

        </main>

        <Footer />
      </div>
    </div>
  );
}

export default AddStudent;


import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/admin/Dashboard.jsx";
import AllStudent from "../pages/admin/all_student.jsx";
import AddStudent from "../pages/admin/add_student.jsx";
import AllCategories from "../pages/admin/all_catagories.jsx";
import AddCategory from "../pages/admin/add_catagory.jsx";
import AllTeachers from "../pages/admin/all_techars.jsx";
import AddTeacher from "../pages/admin/add_techers.jsx";

function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/all_student" element={<AllStudent />} />
      <Route path="/add_student" element={<AddStudent />} />
      <Route path="/all_category" element={<AllCategories />} />
      <Route path="/add_category" element={<AddCategory />} />
      <Route path="/all_teacher" element={<AllTeachers />} />
      <Route path="/add_teacher" element={<AddTeacher />} />
    </Routes>
  );
}

export default AdminRoutes;

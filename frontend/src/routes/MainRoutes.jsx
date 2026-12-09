
import { Routes,Route } from "react-router-dom";
import Home from "../pages/main/Home.jsx";
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";
import About from "../pages/main/About.jsx";
import Contact from "../pages/main/Contact.jsx";
import Course from "../pages/main/Course.jsx";
import Category from "../pages/main/Category.jsx";

function MainRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/course" element={<Course />} />
        <Route path="/category" element={<Category />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

    </>
  );
}

export default MainRoutes;

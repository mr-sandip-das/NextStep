
import { Routes, Route } from "react-router-dom";

import MainRoutes from "./MainRoutes.jsx";
import AdminRoutes from "./AdminRoutes.jsx";

function AppRoutes() {
  return (
    <Routes>
      {/* Admin Panel */}
      <Route path="/admin/*" element={<AdminRoutes />} />

      {/* Main Website */}
      <Route path="/*" element={<MainRoutes />} />
    </Routes>
  );
}

export default AppRoutes;

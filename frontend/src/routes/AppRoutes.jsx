
import { Routes, Route } from "react-router-dom";

import MainRoutes from "./MainRoutes.jsx";
import AdminRoutes from "./AdminRoutes.jsx";

function AppRoutes() {
    return (
        <Routes>

            {/* Main Website */}
            <Route path="/*" element={<MainRoutes />} />

            {/* Admin Panel */}
            <Route path="/admin/*" element={<AdminRoutes />} />


        </Routes>
    );
}

export default AppRoutes;


import React from 'react';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from './pages/main/Home.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';



function App() {

    return (
        <BrowserRouter>
        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/admin" element={<Dashboard />} />


        </Routes>
        </BrowserRouter>
    );
}

export default App;

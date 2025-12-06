import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import bg from "./assets/sam.png";
import Navbar from "./layout/Navbar";
import ContactForm from "./Screens/Contact";
import Dashboard from "./Screens/Dashboard";
import Pending from "./Screens/Pending";
import Login from "./Screens/Login";

export default function App() {
  return (
    <Router>
      {/* Background */}
      <div
        className="min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pending" element={<Pending />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

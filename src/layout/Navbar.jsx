import React from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "../Components/ThemeToogle";

export default function Navbar() {
  return (
    <nav className="w-full backdrop-blur-md text-white py-4 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">

        {/* Left Side - Logo */}
        <h1 className="font-bold text-3xl">Sam Hospital</h1>

        {/* Center - Nav Items */}
        <div className="flex justify-center items-center gap-10 text-lg">
          <Link 
            to="/dashboard" 
            className="w-32 text-center cursor-pointer p-1 bg-green-600 rounded-lg hover:bg-green-500 transition-all"
          >
            Dashboard
          </Link>

          <Link 
            to="/pending" 
            className="w-32 text-center cursor-pointer p-1 bg-green-600 rounded-xl hover:bg-green-500 transition-all"
          >
            Pending
          </Link>

          <Link 
            to="/contact" 
            className="w-32 text-center cursor-pointer p-1 bg-green-600 rounded-xl hover:bg-green-500 transition-all"
          >
            Contact
          </Link>

          <Link 
            to="/login" 
            className="w-32 text-center cursor-pointer p-1 bg-green-600 rounded-xl hover:bg-green-500 transition-all"
          >
            Login
          </Link>
        </div>

        {/* Right Side - Theme Toggle */}
        <ThemeToggle />
      </div>
    </nav>
  );
}

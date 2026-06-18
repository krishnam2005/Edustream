import React, { useState, useRef, useEffect } from "react";
import { FaBell, FaBars, FaSearch, FaUserCircle, FaBook, FaCertificate, FaCog, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Topbar({ onMenuClick }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="px-4 md:px-6 py-4 flex justify-between items-center gap-4">
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden text-gray-500 hover:text-slate-800 focus:outline-none"
          >
            <FaBars size={24} />
          </button>
          
          <div className="hidden sm:flex relative items-center">
            <FaSearch className="absolute left-3 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="pl-10 pr-4 py-2 bg-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-5">
          <Link to="/notifications" className="relative text-gray-500 hover:text-slate-800 transition-colors">
            <FaBell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 w-2.5 h-2.5 rounded-full border-2 border-white"></span>
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 focus:outline-none"
            >
              <img
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                alt="User Avatar"
                className="w-10 h-10 rounded-full border-2 border-transparent hover:border-blue-500 transition-colors object-cover"
              />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1"
                >
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 transition-colors" onClick={() => setIsDropdownOpen(false)}>
                    <FaUserCircle className="text-gray-400" /> Profile
                  </Link>
                  <Link to="/my-courses" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 transition-colors" onClick={() => setIsDropdownOpen(false)}>
                    <FaBook className="text-gray-400" /> My Courses
                  </Link>
                  <Link to="/certificates" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 transition-colors" onClick={() => setIsDropdownOpen(false)}>
                    <FaCertificate className="text-gray-400" /> Certificates
                  </Link>
                  <Link to="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 transition-colors" onClick={() => setIsDropdownOpen(false)}>
                    <FaCog className="text-gray-400" /> Settings
                  </Link>
                  <div className="border-t border-gray-100 my-1"></div>
                  <button onClick={handleLogout} className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    <FaSignOutAlt className="text-red-400" /> Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </header>
  );
}
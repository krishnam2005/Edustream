import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaUser,
  FaCertificate,
  FaCog,
  FaTimes
} from "react-icons/fa";

export default function Sidebar({ onClose, className = "" }) {
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: FaHome },
    { name: "Courses", path: "/courses", icon: FaBook },
    { name: "My Courses", path: "/my-courses", icon: FaBook },
    { name: "Profile", path: "/profile", icon: FaUser },
    { name: "Certificates", path: "/certificates", icon: FaCertificate },
    { name: "Settings", path: "/settings", icon: FaCog },
  ];

  return (
    <aside className={`bg-white shadow-lg min-h-screen flex flex-col ${className}`}>
      <div className="p-6 border-b flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-900">
          EduStream
        </h1>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-gray-500 hover:text-gray-800">
            <FaTimes size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 p-5 overflow-y-auto">
        <div className="space-y-2">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors font-medium ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
                onClick={onClose}
              >
                <Icon className={isActive ? "text-blue-600" : "text-gray-400"} />
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
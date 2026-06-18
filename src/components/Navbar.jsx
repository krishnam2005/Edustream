import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-900">
          EduStream
        </Link>

        <div className="hidden md:flex gap-8">

          <a href="#courses" className="text-gray-600 hover:text-blue-900 transition-colors font-medium">Courses</a>
          <a href="#features" className="text-gray-600 hover:text-blue-900 transition-colors font-medium">Features</a>
          <a href="#pricing" className="text-gray-600 hover:text-blue-900 transition-colors font-medium">Pricing</a>

        </div>

        <div className="flex gap-4 items-center">

          <Link to="/login" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
            Login
          </Link>

          <Link to="/register" className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}
import React, { useState, useEffect } from "react";
import { FileText, User, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Error parsing user data:", err);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <header className="flex items-center justify-between px-8 py-6 border-b border-gray-300 bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute left-4 top-5 flex items-center gap-1 text-gray-800 hover:text-purple-600 transition"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer ml-12"
        onClick={() => navigate("/dashboard")}
      >
        <div className="bg-purple-600 p-2 rounded-lg">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-gray-900 text-2xl font-bold">ResumeBuilder</h1>
      </div>

      {/* Center Navigation */}
      {/*<nav className="flex items-center gap-8">
        <a
          href="/dashboard"
          className="text-gray-800 hover:text-purple-600 font-medium transition"
        >
          Dashboard
        </a>
        <a
          href="/templates"
          className="text-gray-800 hover:text-purple-600 font-medium transition"
        >
          Templates
        </a>
        <a
          href="/analyzer"
          className="text-gray-800 hover:text-purple-600 font-medium transition"
        >
          Skill Analyzer
        </a>
      </nav>
    */}
      {/* Profile Section */}
      <div className="relative">
        {user ? (
          <div className="group inline-block">
            <button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-600 transition">
              <User className="w-5 h-5" />
              Profile
            </button>

            {/* Dropdown */}
            <div className="absolute right-0 mt-2 w-56 bg-white text-gray-800 rounded-lg shadow-lg hidden group-hover:block">
              <div className="p-4 border-b border-gray-200">
                <p className="font-semibold">{user.name || "User"}</p>
                <p className="text-sm text-gray-600">{user.email || "No Email"}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-600 transition shadow-lg"
          >
            Sign In / Login
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;

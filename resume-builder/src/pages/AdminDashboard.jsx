import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDownloads: 0,
    mostUsedTemplate: { name: "N/A", count: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if admin is logged in
    const adminUser = localStorage.getItem("adminUser");
    if (!adminUser) {
      navigate("/login");
      return;
    }

    fetchAdminStats();
  }, [navigate]);

  const fetchAdminStats = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/admin/stats");
      
      if (!response.ok) {
        throw new Error("Failed to fetch admin statistics");
      }

      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error("Error fetching admin stats:", err);
      setError("Failed to load statistics. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-2xl font-semibold text-gray-700">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="flex-grow p-8">
        <div className="max-w-6xl mx-auto">
          {/* Admin Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Manage and monitor resume builder statistics
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition shadow-lg"
            >
              Logout
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {/* Statistics Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Total Users Card */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Total Users
                  </p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">
                    {stats.totalUsers}
                  </p>
                </div>
                <div className="bg-blue-100 p-4 rounded-full">
                  <span className="text-3xl">👥</span>
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-4">
                Number of registered users
              </p>
            </div>

            {/* Total Downloads Card */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Total Downloads
                  </p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">
                    {stats.totalDownloads}
                  </p>
                </div>
                <div className="bg-green-100 p-4 rounded-full">
                  <span className="text-3xl">📥</span>
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-4">
                Total resume PDFs downloaded
              </p>
            </div>

            {/* Most Used Template Card */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Most Used Template
                  </p>
                  <p className="text-2xl font-bold text-gray-800 mt-2">
                    {stats.mostUsedTemplate.name}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {stats.mostUsedTemplate.count} downloads
                  </p>
                </div>
                <div className="bg-purple-100 p-4 rounded-full">
                  <span className="text-3xl">📄</span>
                </div>
              </div>
              <p className="text-gray-500 text-xs mt-4">
                Most popular resume template
              </p>
            </div>
          </div>

          {/* Template Usage Breakdown */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Template Usage Breakdown
            </h2>
            {stats.templateBreakdown && stats.templateBreakdown.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-gray-700">
                      <th className="py-3 px-4 border-b">Template Name</th>
                      <th className="py-3 px-4 border-b text-center">
                        Downloads
                      </th>
                      <th className="py-3 px-4 border-b text-center">
                        Percentage
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.templateBreakdown.map((template, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-all"
                      >
                        <td className="py-3 px-4 border-b font-medium">
                          {template.name}
                        </td>
                        <td className="py-3 px-4 border-b text-center">
                          {template.count}
                        </td>
                        <td className="py-3 px-4 border-b text-center">
                          {stats.totalDownloads > 0
                            ? (
                                (template.count / stats.totalDownloads) *
                                100
                              ).toFixed(1)
                            : 0}
                          %
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-6">
                No template usage data available yet.
              </p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;


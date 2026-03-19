import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [resumes, setResumes] = useState([]);

  // ✅ Fetch user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  console.log("User in Dashboard:", localStorage.getItem("user"));

  // ✅ Fetch resume list from backend
  useEffect(() => {
    if (user?.email) {
      const fetchResumes = async () => {
        try {
          const response = await fetch(
            `http://localhost:5000/api/resumes?email=${user.email}`
          );
          const data = await response.json();

          if (response.ok) {
            setResumes(data.resumes || []);
          } else {
            console.error("Failed to fetch resumes:", data.message);
          }
        } catch (error) {
          console.error("Error fetching resumes:", error);
        }
      };
      fetchResumes();
    }
  }, [user]);

  if (!user) return null; // Don’t render until user is loaded

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* ✅ Reusable Header */}
      <Header />

      {/* ✅ Main Dashboard Content */}
      <main className="flex-grow p-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-800">
              Welcome, {user.name || "User"} 👋
            </h1>
            <p className="text-gray-600 mt-2">
              Manage and create your professional resumes effortlessly.
            </p>
          </div>

          {/* Resume Creation Options */}
          <div className="resume-actions">
            <div
              onClick={() => navigate("/create-resume")}
              className="cursor-pointer bg-white hover:bg-blue-50 transition-all p-6 rounded-2xl shadow-lg text-center border border-gray-200"
            >
              <span className="text-4xl">✏️</span>
              <h2 className="text-xl font-semibold mt-3">
                Create a New Resume
              </h2>
              <p className="text-gray-500 mt-1">
                Build your resume using our smart AI-powered form.
              </p>
            </div>

            {/*<div
              onClick={() => navigate("/upload-resume")}
              className="cursor-pointer bg-white hover:bg-green-50 transition-all p-6 rounded-2xl shadow-lg text-center border border-gray-200"
            >
              <span className="text-4xl">📁</span>
              <h2 className="text-xl font-semibold mt-3">
                Upload Existing Resume
              </h2>
              <p className="text-gray-500 mt-1">
                Upload your current resume and let AI enhance it.
              </p>
            </div>*/}
          </div>

          {/* Resume Versions */}
          {/*<div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Your Resume Versions
            </h2>

            {resumes.length === 0 ? (
              <p className="text-gray-500 text-center py-6">
                No resumes found yet. Create or upload one to get started!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-gray-700">
                      <th className="py-3 px-4 border-b">Title</th>
                      <th className="py-3 px-4 border-b">Created On</th>
                      <th className="py-3 px-4 border-b text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {resumes.map((resume) => (
                      <tr
                        key={resume._id}
                        className="hover:bg-gray-50 transition-all"
                      >
                        <td className="py-3 px-4 border-b">{resume.title}</td>
                        <td className="py-3 px-4 border-b">
                          {new Date(resume.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 border-b text-center">
                          <button
                            onClick={() =>
                              navigate(`/view-resume/${resume._id}`)
                            }
                            className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                          >
                            View
                          </button>
                          <button
                            onClick={() =>
                              navigate(`/edit-resume/${resume._id}`)
                            }
                            className="ml-3 bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>*/}
        </div>
      </main>

      {/* ✅ Reusable Footer */}
      <Footer />
    </div>
  );
};

export default Dashboard;

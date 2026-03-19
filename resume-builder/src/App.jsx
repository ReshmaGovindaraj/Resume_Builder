import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import CreateResumePage from "./pages/CreateResumePage";
import AdminDashboard from "./pages/AdminDashboard";
import TemplatesPage from "./pages/TemplatesPage";
import PreviewPage from "./pages/PreviewPage";

function App() {
  const [user, setUser] = useState(undefined); // undefined = not yet loaded

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing user:", error);
        localStorage.removeItem("user");
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, []);

  // Wait for localStorage to load
  if (user === undefined) return <div className="text-white text-center mt-20">Loading...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={
            localStorage.getItem("adminUser") ? (
              <Navigate to="/admin" />
            ) : user ? (
              <Navigate to="/dashboard" />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <SignupPage />} />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin"
          element={
            localStorage.getItem("adminUser") ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/create-resume"
          element={user ? <CreateResumePage userEmail={user.email} /> : <Navigate to="/login" />}
        />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/preview/:template" element={<PreviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;

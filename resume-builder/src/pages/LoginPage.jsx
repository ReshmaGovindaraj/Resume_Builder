import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Facebook, Twitter, Linkedin, Github, ArrowLeft } from "lucide-react";
import "./login.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // --- ADMIN LOGIN ---
    if (email === "admin@123" && password === "99999") {
      localStorage.setItem(
        "adminUser",
        JSON.stringify({ email: "admin@123", role: "admin" })
      );
      alert("Admin login successful!");
      window.location.href = "/admin";
      return;
    }

    // --- USER LOGIN ---
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        alert("Login successful!");
        navigate("/dashboard");
        window.location.reload();
      } else {
        if (data.message && data.message.toLowerCase().includes("not found")) {
          alert("User not found. Please sign up first.");
          navigate("/signup");
        } else {
          alert(data.message || "Invalid login credentials");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-page-container">

      {/* HEADER */}
      <header
        className="auth-header"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/")}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            marginLeft: "10px",
          }}
        >
          <ArrowLeft size={26} color="white" />
        </button>

        {/* LOGO + TITLE */}
        <div className="auth-logo" style={{ marginLeft: "10px" }}>
          <div className="logo-bg">
            <FileText className="logo-icon" />
          </div>
          <h1 style={{ marginLeft: "10px" }}>ResumeBuilder</h1>
        </div>
      </header>

      {/* LOGIN CARD */}
      <div className="login-container">
        <div className="login-card">
          <h2>Sign In</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Sign In</button>
          </form>

          <p className="signup-link">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/signup")}>Sign Up</span>
          </p>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="auth-footer">
        <div className="icons">
          <a href="#"><Facebook className="icon" /></a>
          <a href="#"><Twitter className="icon" /></a>
          <a href="#"><Linkedin className="icon" /></a>
          <a href="#"><Github className="icon" /></a>
        </div>
        <p>© {new Date().getFullYear()} ResumeBuilder. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default LoginPage;

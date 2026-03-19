import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";
import { FileText, Facebook, Twitter, Linkedin, Github, ArrowLeft } from "lucide-react";

const SignupPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify({ name, email }));
        navigate("/dashboard");
        window.location.reload();
      } else {
        setMessage(data.message || "Signup failed");
      }
    } catch (err) {
      setMessage("Error connecting to server");
      console.error(err);
    }
  };

  return (
    <div className="auth-page-container">

      {/* HEADER */}
      <header className="auth-header" style={{ display: "flex", alignItems: "center", gap: "20px" }}>

  {/* Back Arrow Button */}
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

  {/* Logo + Title */}
  <div className="auth-logo" style={{ marginLeft: "10px" }}>
    <div className="logo-bg">
      <FileText className="logo-icon" />
    </div>
    <h1 style={{ marginLeft: "10px" }}>ResumeBuilder</h1>
  </div>

</header>


      {/* SIGNUP CARD */}
      <div className="signup-container">
        <div className="signup-card">
          <h2>Sign Up</h2>
          {message && <p className="error-message">{message}</p>}

          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">Sign Up</button>
          </form>

          <p className="login-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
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

export default SignupPage;

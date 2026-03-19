import React from "react";
import "./ClassicTemplate.css";

const ElegantTemplate = ({ resumeData }) => {
  if (!resumeData) return null;

  const {
    personal = {},
    skills = [],
    experience = [],
    projects = [],
    education = [],
    certifications = [],
    languages = [],
    internships = [],
  } = resumeData;

  const headerStyle = {
    background: "linear-gradient(90deg, #4b5d67, #a5b4c3)",
    color: "#fff",
    padding: "28px 36px",
    borderRadius: "14px",
    marginBottom: "28px",
  };

  const tagStyle = {
    display: "inline-block",
    background: "rgba(255,255,255,0.18)",
    padding: "6px 12px",
    borderRadius: "999px",
    marginRight: "10px",
    marginBottom: "8px",
    fontSize: "0.85rem",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  };

  return (
    <div className="resume-wrapper" style={{ padding: "32px 36px", background: "#fbfbfb" }}>
      <header style={headerStyle}>
        <h1 style={{ margin: 0, fontSize: "2.3rem" }}>{personal.fullName || "Your Name"}</h1>
        <p style={{ marginTop: "10px", fontSize: "0.95rem" }}>
          {[personal.email, personal.phone, personal.linkedIn, personal.github]
            .filter(Boolean)
            .join(" • ")}
        </p>
        {personal.objective && (
          <p style={{ marginTop: "18px", lineHeight: "1.6", maxWidth: "680px" }}>
            {personal.objective}
          </p>
        )}
      </header>

      {skills.length > 0 && (
        <section style={{ marginBottom: "28px" }}>
          <h2 style={{ color: "#4b5d67" }}>Signature Skills</h2>
          <div>
            {skills.map((skill, idx) => (
              <span key={idx} style={tagStyle}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      <div style={gridStyle}>
        {experience.length > 0 && (
          <section className="resume-section">
            <h2 style={{ color: "#4b5d67" }}>Experience</h2>
            {experience.map((exp, idx) => (
              <div key={idx} style={{ marginBottom: "16px" }}>
                <strong>{exp.role}</strong>
                {exp.company && <span> — {exp.company}</span>}
                {exp.duration && (
                  <div style={{ fontSize: "0.9rem", color: "#52606d" }}>{exp.duration}</div>
                )}
                {exp.details && <p style={{ marginTop: "6px" }}>{exp.details}</p>}
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="resume-section">
            <h2 style={{ color: "#4b5d67" }}>Projects</h2>
            {projects.map((project, idx) => (
              <div key={idx} style={{ marginBottom: "16px" }}>
                <strong>{project.title}</strong>
                {project.description && <p style={{ marginTop: "6px" }}>{project.description}</p>}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="resume-section">
            <h2 style={{ color: "#4b5d67" }}>Education</h2>
            {education.map((edu, idx) => (
              <p key={idx} style={{ marginBottom: "12px" }}>
                <strong>{edu.degree}</strong> — {edu.institution}
                {edu.year && <span> ({edu.year})</span>}
              </p>
            ))}
          </section>
        )}

        {(certifications.length > 0 || languages.length > 0 || internships.length > 0) && (
          <section className="resume-section">
            <h2 style={{ color: "#4b5d67" }}>Additional Highlights</h2>
            {certifications.length > 0 && (
              <div style={{ marginBottom: "14px" }}>
                <strong>Certifications:</strong>
                <ul style={{ margin: "8px 0 0 18px" }}>
                  {certifications.map((cert, idx) => (
                    <li key={idx}>{cert.name || cert}</li>
                  ))}
                </ul>
              </div>
            )}
            {languages.length > 0 && (
              <p>
                <strong>Languages:</strong> {languages.join(", ")}
              </p>
            )}
            {internships.length > 0 && (
              <div style={{ marginTop: "12px" }}>
                <strong>Internships:</strong>
                <ul style={{ margin: "8px 0 0 18px" }}>
                  {internships.map((intern, idx) => (
                    <li key={idx}>
                      {intern.role} — {intern.company}
                      {intern.duration && ` (${intern.duration})`}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default ElegantTemplate;


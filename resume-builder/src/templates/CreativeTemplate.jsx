/*import React from "react";
import "./ClassicTemplate.css";

const CreativeTemplate = ({ resumeData }) => {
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

  const bannerStyle = {
    background: "linear-gradient(135deg, #2d9cdb, #27ae60)",
    color: "#fff",
    padding: "26px 34px",
    borderRadius: "18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px",
  };

  const columnWrapper = {
    display: "flex",
    gap: "26px",
    alignItems: "flex-start",
  };

  const leftColumn = {
    flex: "1",
    background: "#f2f7fb",
    borderRadius: "14px",
    padding: "22px",
  };

  const rightColumn = {
    flex: "2",
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  };

  const subHeading = {
    fontSize: "0.9rem",
    color: "#0f5f5c",
    textTransform: "uppercase",
    letterSpacing: "1.3px",
    marginBottom: "10px",
  };

  return (
    <div className="resume-wrapper" style={{ padding: "32px 36px" }}>
      <header style={bannerStyle}>
        <div>
          <h1 style={{ margin: 0, fontSize: "2.3rem", letterSpacing: "1px" }}>
            {personal.fullName || "Your Name"}
          </h1>
          <p style={{ margin: "10px 0 0", fontSize: "0.95rem" }}>
            {[personal.email, personal.phone].filter(Boolean).join(" • ")}
          </p>
        </div>
        {personal.linkedIn || personal.github ? (
          <div style={{ textAlign: "right", fontSize: "0.9rem", lineHeight: 1.6 }}>
            {personal.linkedIn && <div>{personal.linkedIn}</div>}
            {personal.github && <div>{personal.github}</div>}
          </div>
        ) : null}
      </header>

      <div style={columnWrapper}>
        <aside style={leftColumn}>
          {personal.objective && (
            <section style={{ marginBottom: "20px" }}>
              <h3 style={subHeading}>Narrative</h3>
              <p style={{ lineHeight: "1.6", color: "#2b3a55" }}>{personal.objective}</p>
            </section>
          )}

          {skills.length > 0 && (
            <section style={{ marginBottom: "20px" }}>
              <h3 style={subHeading}>Toolbox</h3>
              <ul style={{ margin: 0, paddingLeft: "18px", color: "#2b3a55" }}>
                {skills.map((skill, idx) => (
                  <li key={idx} style={{ marginBottom: "6px" }}>
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {languages.length > 0 && (
            <section>
              <h3 style={subHeading}>Languages</h3>
              <p style={{ color: "#2b3a55" }}>{languages.join(", ")}</p>
            </section>
          )}
        </aside>

        <main style={rightColumn}>
          {experience.length > 0 && (
            <section className="resume-section">
              <h2 style={{ color: "#1b2838" }}>Impact Experience</h2>
              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  style={{
                    marginBottom: "16px",
                    paddingBottom: "14px",
                    borderBottom: "1px solid #e1e5ee",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <strong>{exp.role}</strong>
                    {exp.duration && <span style={{ color: "#596275" }}>{exp.duration}</span>}
                  </div>
                  {exp.company && (
                    <div style={{ marginTop: "4px", color: "#2b3a55" }}>{exp.company}</div>
                  )}
                  {exp.details && <p style={{ marginTop: "8px" }}>{exp.details}</p>}
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section className="resume-section">
              <h2 style={{ color: "#1b2838" }}>Signature Projects</h2>
              {projects.map((project, idx) => (
                <div key={idx} style={{ marginBottom: "14px" }}>
                  <strong>{project.title}</strong>
                  {project.description && <p style={{ marginTop: "6px" }}>{project.description}</p>}
                </div>
              ))}
            </section>
          )}

          {education.length > 0 && (
            <section className="resume-section">
              <h2 style={{ color: "#1b2838" }}>Education</h2>
              {education.map((edu, idx) => (
                <p key={idx} style={{ marginBottom: "12px" }}>
                  <strong>{edu.degree}</strong> — {edu.institution}
                  {edu.year && <span> ({edu.year})</span>}
                </p>
              ))}
            </section>
          )}

          {(certifications.length > 0 || internships.length > 0) && (
            <section className="resume-section">
              <h2 style={{ color: "#1b2838" }}>Additional Credits</h2>
              {certifications.length > 0 && (
                <div style={{ marginBottom: "12px" }}>
                  <strong>Certifications:</strong>
                  <ul style={{ margin: "8px 0 0 18px" }}>
                    {certifications.map((cert, idx) => (
                      <li key={idx}>{cert.name || cert}</li>
                    ))}
                  </ul>
                </div>
              )}
              {internships.length > 0 && (
                <div>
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
        </main>
      </div>
    </div>
  );
};

export default CreativeTemplate;
*/

import React from "react";
//import "./CreativeTemplate.css";

const CreativeTemplate = ({ resumeData }) => {
  const {
    personal = {},
    experience = [],
    education = [],
    skills = [],
    references = [],
  } = resumeData;

  return (
    <div className="creative-resume">
      {/* Sidebar */}
      <aside className="creative-sidebar">
        <div className="photo-container">
          {personal.photo ? (
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          ) : (
            <div className="photo-placeholder" />
          )}
        </div>

        <section className="sidebar-section about">
          <h3>About Me</h3>
          <p>
            <strong>Show your passion.</strong> Don’t be afraid to get personal,
            especially in your bio. After all, they’ve expressed an interest in
            you as a person.
          </p>
        </section>

        <section className="sidebar-section contact">
          <h3>Contact</h3>
          <p>
            <strong>Phone</strong>
            <br />
            {personal.phone || "555-555-5555"}
          </p>
          <p>
            <strong>Email</strong>
            <br />
            {personal.email || "email@myemail.com"}
          </p>
        </section>

        {references.length > 0 && (
          <section className="sidebar-section references">
            <h3>References</h3>
            {references.map((ref, i) => (
              <p key={i}>
                <strong>{ref.name}</strong>
                <br />
                {ref.phone}
              </p>
            ))}
          </section>
        )}
      </aside>

      {/* Main Section */}
      <main className="creative-main">
        <header className="creative-header">
          <h1>{personal.fullName || "SANDRA BARNES"}</h1>
          <h2>{personal.jobTitle || "GRAPHIC DESIGNER"}</h2>
        </header>

        <section className="main-section">
          <h3>Employment</h3>
          {experience.length > 0 ? (
            experience.map((exp, i) => (
              <div key={i} className="employment-item">
                <div className="employment-header">
                  <p className="employment-position">{exp.title || "Position"}</p>
                  <p className="employment-year">{exp.year || "2016 - Present"}</p>
                </div>
                <p className="employment-company">
                  {exp.company || "Place of Employment"}
                </p>
                <p className="employment-desc">
                  {exp.description ||
                    "A job description is a document that describes the general tasks or responsibilities of a position."}
                </p>
              </div>
            ))
          ) : (
            <>
              <div className="employment-item">
                <div className="employment-header">
                  <p className="employment-position">Position</p>
                  <p className="employment-year">2016 - Present</p>
                </div>
                <p className="employment-company">Place of Employment</p>
                <p className="employment-desc">
                  A job description is a document that describes the general tasks
                  or responsibilities of a position.
                </p>
              </div>
            </>
          )}
        </section>

        <section className="main-section">
          <h3>Education</h3>
          {education.length > 0 ? (
            education.map((edu, i) => (
              <div key={i} className="education-item">
                <p className="edu-degree">
                  {edu.degree || "Master of Design"}
                </p>
                <p className="edu-institution">
                  {edu.institution || "OCAD University, Toronto ON"}
                </p>
                <p className="edu-year">{edu.year || "2013 - 2016"}</p>
              </div>
            ))
          ) : (
            <div className="education-item">
              <p className="edu-degree">Master of Design</p>
              <p className="edu-institution">OCAD University, Toronto ON</p>
              <p className="edu-year">2013 - 2016</p>
            </div>
          )}
        </section>

        <section className="main-section">
          <h3>Skills</h3>
          <div className="skills-list">
            {(skills.length > 0 ? skills : ["Photoshop", "Illustrator", "Creativity", "Leadership", "Management"]).map(
              (skill, i) => (
                <div key={i} className="skill-bar">
                  <span>{skill}</span>
                  <div className="bar">
                    <div className="bar-fill" style={{ width: `${80 - i * 10}%` }}></div>
                  </div>
                </div>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CreativeTemplate;


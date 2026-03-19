/*import React from "react";
import "./SimpleTemplate.css";

const SimpleTemplate = ({ resumeData, primaryColor = "#2563eb" }) => {
  const {
    personal = {},
    achievements = [],
    education = [],
    experience = [],
    skills = [],
    certifications = [],
  } = resumeData;

  if (!resumeData) return null;

  const hasAchievements = achievements && achievements.length > 0;
  const hasEducation = education && education.length > 0;
  const hasExperience = experience && experience.length > 0;
  const hasSkills = skills && skills.length > 0;
  const hasCerts = certifications && certifications.length > 0;

  const hasContact =
    personal.phone ||
    personal.email ||
    personal.address ||
    personal.linkedin;

  return (
    <div
      className="pro-template"
      style={{
        "--accent-color": primaryColor,
      }}
    >
     
      <header className="pro-header">
        {personal.fullName && (
          <h1 className="pro-name">{personal.fullName}</h1>
        )}
        {personal.objective && (
          <p className="pro-tagline">{personal.objective}</p>
        )}

        {hasContact && (
          <div className="pro-contact-row">
            {personal.phone && <span>📞 {personal.phone}</span>}
            {personal.email && <span>✉️ {personal.email}</span>}
            {personal.address && <span>📍 {personal.address}</span>}
            {personal.linkedin && <span>🔗 {personal.linkedin}</span>}
          </div>
        )}
      </header>

     
      {hasAchievements && (
        <section className="pro-section">
          <h2 className="pro-section-title">KEY ACHIEVEMENTS</h2>

          <div className="pro-achievements-grid">
            {achievements.map((ach, i) => (
              <div key={i} className="pro-ach-item">
                <h4>{ach.title}</h4>
                <p>{ach.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

     
      {hasEducation && (
        <section className="pro-section">
          <h2 className="pro-section-title">EDUCATION</h2>

          {education.map((edu, i) => (
            <div key={i} className="pro-edu-item">
              <div className="pro-edu-year">
                {edu.startDate}
                {edu.startDate && edu.endDate && " - "}
                {edu.endDate}
              </div>
              <div>
                {edu.degree && (
                  <h4 className="pro-edu-degree">{edu.degree}</h4>
                )}
                {edu.institution && (
                  <p className="pro-edu-school">{edu.institution}</p>
                )}
                {edu.gpa && (
                  <p className="pro-edu-gpa">GPA {edu.gpa}</p>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

   
      {hasExperience && (
        <section className="pro-section">
          <h2 className="pro-section-title">EXPERIENCE</h2>

          {experience.map((exp, i) => (
            <div key={i} className="pro-exp-item">
              <div className="pro-exp-left">
                {(exp.startDate || exp.endDate) && (
                  <p className="pro-exp-year">
                    {exp.startDate}
                    {exp.startDate && (exp.endDate || "Ongoing") && " - "}
                    {exp.endDate || "Ongoing"}
                  </p>
                )}
                {exp.location && (
                  <p className="pro-exp-location">{exp.location}</p>
                )}
              </div>

              <div className="pro-exp-right">
                {exp.title && (
                  <h4 className="pro-exp-role">{exp.title}</h4>
                )}
                {exp.company && (
                  <p className="pro-exp-company">{exp.company}</p>
                )}

                {exp.description && (
                  <ul className="pro-exp-desc">
                    {exp.description
                      .split("\n")
                      .filter((line) => line.trim().length > 0)
                      .map((line, index) => (
                        <li key={index}>{line}</li>
                      ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

    
      {hasSkills && (
        <section className="pro-section">
          <h2 className="pro-section-title">TECHNICAL SKILLS</h2>

          <div className="pro-skills-row">
            {skills.map((skill, i) => (
              <span key={i} className="pro-skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

     
      {hasCerts && (
        <section className="pro-section">
          <h2 className="pro-section-title">CERTIFICATIONS</h2>

          <ul className="pro-cert-list">
            {certifications.map((cert, i) => (
              <li key={i}>{cert}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default SimpleTemplate;
*/

/*
import React from "react";
import "./SimpleTemplate.css";

const SimpleTemplate = ({ resumeData = {}, primaryColor = "#2563eb" }) => {
  const {
    personal = {},
    achievements = [],
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    cellsAndClubs = [],
    extracurricularActivities = [],
  } = resumeData;

  if (!resumeData) return null;

  const hasContact =
    personal.phone || personal.email || personal.github || personal.linkedin;

  return (
    <div className="pro-template" style={{ "--accent-color": primaryColor }}>
      
      <header className="pro-header">
        {personal.fullName && <h1 className="pro-name">{personal.fullName}</h1>}

        
        {hasContact && (
          <div className="pro-contact-row">
            {personal.phone && <span>📞 {personal.phone}</span>}
            {personal.email && <span>✉️ {personal.email}</span>}
            {personal.github && <span>💻 {personal.github}</span>}
            {personal.linkedin && <span>🔗 {personal.linkedin}</span>}
          </div>
        )}

        {personal.objective && (
          <p className="pro-objective">{personal.objective}</p>
        )}
      </header>

      
      {achievements.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Achievements</h2>
          <ul className="pro-list">
            {achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      )}

     
      {education.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Education</h2>
          {education.map((edu, i) => (
            <div key={i} className="pro-edu-item">
              <div className="pro-edu-year">{edu.year}</div>
              <div className="pro-edu-info">
                {edu.degree && <h4 className="pro-edu-degree">{edu.degree}</h4>}
                {edu.institution && <p className="pro-edu-school">{edu.institution}</p>}
                {edu.details && <p className="pro-edu-details">{edu.details}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

   
      {experience.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="pro-exp-item">
              <div className="pro-exp-left">
                <p className="pro-exp-year">{exp.duration || exp.year || ""}</p>
                {exp.location && <p className="pro-exp-location">{exp.location}</p>}
              </div>
              <div className="pro-exp-right">
                {exp.role && <h4 className="pro-exp-role">{exp.role}</h4>}
                {exp.company && <p className="pro-exp-company">{exp.company}</p>}
                {exp.details && <p className="pro-exp-desc">{exp.details}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

     
      {internships.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Internships</h2>
          {internships.map((it, i) => (
            <div key={i} className="pro-exp-item">
              <div className="pro-exp-left">
                <p className="pro-exp-year">{it.duration}</p>
              </div>
              <div className="pro-exp-right">
                <h4 className="pro-exp-role">{it.role}</h4>
                <p className="pro-exp-company">{it.company}</p>
                {it.details && <p className="pro-exp-desc">{it.details}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

     
      {projects.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="pro-proj-item">
              <h4 className="proj-title">{p.title}</h4>
              {p.description && <p className="proj-desc">{p.description}</p>}
            </div>
          ))}
        </section>
      )}

      
      {technicalSkills.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Technical Skills</h2>
          <div className="pro-skills-row">
            {technicalSkills.map((s, i) => (
              <span key={i} className="pro-skill-chip">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

     
      {softSkills.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Soft Skills</h2>
          <ul className="pro-list">
            {softSkills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      
      {languages.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Languages</h2>
          <ul className="pro-list">
            {languages.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </section>
      )}

      
      {areasOfInterest.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Areas of Interest</h2>
          <ul className="pro-list">
            {areasOfInterest.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      )}

    
      {cellsAndClubs.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Cells & Clubs</h2>
          <ul className="pro-list">
            {cellsAndClubs.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}

    
      {extracurricularActivities.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Extracurricular Activities</h2>
          <ul className="pro-list">
            {extracurricularActivities.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </section>
      )}

      
      {certifications.length > 0 && (
        <section className="pro-section">
          <h2 className="pro-section-title">Certifications</h2>
          <ul className="pro-list">
            {certifications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default SimpleTemplate;
*/

import React, { useEffect, useState } from "react";
import "./SimpleTemplate.css";

const SimpleTemplate = ({
  resumeData = {},
  primaryColor = "#2563eb",
  isEditable = false,
  onEdit,
}) => {
  const [localData, setLocalData] = useState(resumeData);

  useEffect(() => {
    setLocalData(resumeData);
  }, [resumeData]);

  const {
    personal = {},
    achievements = [],
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    cellsAndClubs = [],
    extracurricularActivities = [],
  } = localData;

  if (!resumeData) return null;

  const updateField = (path, value) => {
    const updated = structuredClone(localData);
    let ref = updated;
    for (let i = 0; i < path.length - 1; i++) {
      if (!ref[path[i]]) ref[path[i]] = {};
      ref = ref[path[i]];
    }
    ref[path[path.length - 1]] = value;
    setLocalData(updated);
    onEdit && onEdit(updated);
  };

  const addArrayItem = (path, emptyItem) => {
    const updated = structuredClone(localData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.push(emptyItem);
    setLocalData(updated);
    onEdit && onEdit(updated);
  };

  const removeArrayItem = (path, index) => {
    const updated = structuredClone(localData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.splice(index, 1);
    setLocalData(updated);
    onEdit && onEdit(updated);
  };

  const hasContact =
    personal.phone || personal.email || personal.github || personal.linkedin;

  return (
    <div className="pro-template" style={{ "--accent-color": primaryColor }}>
      {/* HEADER */}
      <header className="pro-header">
        <h1
          contentEditable={isEditable}
          suppressContentEditableWarning
          onBlur={(e) => updateField(["personal", "fullName"], e.target.innerText)}
        >
          {personal.fullName || "Full Name"}
        </h1>

        {hasContact && (
          <div className="pro-contact-row">
            {["phone", "email", "github", "linkedin", "address"].map(
              (f) =>
                personal[f] || isEditable ? (
                  <span
                    key={f}
                    contentEditable={isEditable}
                    suppressContentEditableWarning
                    onBlur={(e) => updateField(["personal", f], e.target.innerText)}
                  >
                    {personal[f] || f}
                  </span>
                ) : null
            )}
          </div>
        )}

        {personal.objective || isEditable ? (
          <p
            className="pro-objective"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => updateField(["personal", "objective"], e.target.innerText)}
          >
            {personal.objective || "Write your objective here"}
          </p>
        ) : null}
      </header>

      {/* EDUCATION */}
      {(education.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Education</h2>
          {education.map((edu, i) => (
            <div key={i} className="pro-edu-item">
              <div className="pro-edu-year">
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) => updateField(["education", i, "year"], e.target.innerText)}
                >
                  {edu.year || ""}
                </p>
              </div>
              <div className="pro-edu-info">
                <h4
                  className="pro-edu-degree"
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) => updateField(["education", i, "degree"], e.target.innerText)}
                >
                  {edu.degree || ""}
                </h4>
                <p
                  className="pro-edu-school"
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["education", i, "institution"], e.target.innerText)
                  }
                >
                  {edu.institution || ""}
                </p>
                <p
                  className="pro-edu-details"
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) => updateField(["education", i, "details"], e.target.innerText)}
                >
                  {edu.details || ""}
                </p>
                {isEditable && <button onClick={() => removeArrayItem(["education"], i)}>✕</button>}
              </div>
            </div>
          ))}
          {isEditable && (
            <button
              onClick={() =>
                addArrayItem(["education"], { year: "", degree: "", institution: "", details: "" })
              }
            >
              + Add Education
            </button>
          )}
        </section>
      )}

      {/* EXPERIENCE */}
      {(experience.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="pro-exp-item">
              <p
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["experience", i, "duration"], e.target.innerText)}
              >
                {exp.duration || ""}
              </p>
              <h4
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["experience", i, "role"], e.target.innerText)}
              >
                {exp.role || ""}
              </h4>
              <p
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["experience", i, "company"], e.target.innerText)}
              >
                {exp.company || ""}
              </p>
              <p
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["experience", i, "details"], e.target.innerText)}
              >
                {exp.details || ""}
              </p>
              {isEditable && <button onClick={() => removeArrayItem(["experience"], i)}>✕</button>}
            </div>
          ))}
          {isEditable && (
            <button
              onClick={() =>
                addArrayItem(["experience"], { duration: "", role: "", company: "", details: "" })
              }
            >
              + Add Experience
            </button>
          )}
        </section>
      )}

      {/* INTERNSHIPS */}
{(internships.length > 0 || isEditable) && (
  <section className="pro-section">
    <h2 className="pro-section-title">Internships</h2>
    {internships.map((it, i) => (
      <div key={i} className="intern-item">
        <div className="intern-left">
          <p
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => updateField(["internships", i, "duration"], e.target.innerText)}
          >
            {it.duration || ""}
          </p>
        </div>
        <div className="intern-right">
          <h4
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => updateField(["internships", i, "role"], e.target.innerText)}
          >
            {it.role || ""}
          </h4>
          <p
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => updateField(["internships", i, "company"], e.target.innerText)}
          >
            {it.company || ""}
          </p>
          <p
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => updateField(["internships", i, "details"], e.target.innerText)}
          >
            {it.details || ""}
          </p>
          {isEditable && <button onClick={() => removeArrayItem(["internships"], i)}>✕</button>}
        </div>
      </div>
    ))}
    {isEditable && (
      <button
        onClick={() =>
          addArrayItem(["internships"], { duration: "", role: "", company: "", details: "" })
        }
      >
        + Add Internship
      </button>
    )}
  </section>
)}


      {/* PROJECTS */}
      {(projects.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="pro-proj-item">
              <h4
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["projects", i, "title"], e.target.innerText)}
              >
                {p.title || ""}
              </h4>
              <p
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["projects", i, "description"], e.target.innerText)}
              >
                {p.description || ""}
              </p>
              {isEditable && <button onClick={() => removeArrayItem(["projects"], i)}>✕</button>}
            </div>
          ))}
          {isEditable && <button onClick={() => addArrayItem(["projects"], { title: "", description: "" })}>+ Add Project</button>}
        </section>
      )}

      {/* ACHIEVEMENTS */}
      {(achievements.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Achievements</h2>
          <ul>
            {achievements.map((a, i) => (
              <li
                key={i}
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["achievements", i], e.target.innerText)}
              >
                {a}
                {isEditable && <button onClick={() => removeArrayItem(["achievements"], i)}>✕</button>}
              </li>
            ))}
            {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
              const value = e.target.innerText.trim();
              if (!value) return;
              addArrayItem(["achievements"], value);
              e.target.innerText = "";
            }}>+ Add Achievement</li>}
          </ul>
        </section>
      )}

      {/* SKILLS */}
      {["technicalSkills", "softSkills"].map((key) => {
        const list = localData[key] || [];
        const title = key === "technicalSkills" ? "Technical Skills" : "Soft Skills";

        return (list.length > 0 || isEditable) && (
          <section className="pro-section" key={key}>
            <h2 className="pro-section-title">{title}</h2>
            <ul>
              {list.map((item, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) => updateField([key, i], e.target.innerText)}
                >
                  {item}
                  {isEditable && <button onClick={() => removeArrayItem([key], i)}>✕</button>}
                </li>
              ))}
              {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
                const value = e.target.innerText.trim();
                if (!value) return;
                addArrayItem([key], value);
                e.target.innerText = "";
              }}>+ Add {title.slice(0, -1)}</li>}
            </ul>
          </section>
        );
      })}

      {/* LANGUAGES */}
      {(languages.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Languages</h2>
          <ul>
            {languages.map((l, i) => (
              <li
                key={i}
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["languages", i], e.target.innerText)}
              >
                {l}
                {isEditable && <button onClick={() => removeArrayItem(["languages"], i)}>✕</button>}
              </li>
            ))}
            {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
              const value = e.target.innerText.trim();
              if (!value) return;
              addArrayItem(["languages"], value);
              e.target.innerText = "";
            }}>+ Add Language</li>}
          </ul>
        </section>
      )}

      {/* AREAS OF INTEREST */}
      {(areasOfInterest.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Areas of Interest</h2>
          <ul>
            {areasOfInterest.map((a, i) => (
              <li
                key={i}
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["areasOfInterest", i], e.target.innerText)}
              >
                {a}
                {isEditable && <button onClick={() => removeArrayItem(["areasOfInterest"], i)}>✕</button>}
              </li>
            ))}
            {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
              const value = e.target.innerText.trim();
              if (!value) return;
              addArrayItem(["areasOfInterest"], value);
              e.target.innerText = "";
            }}>+ Add Interest</li>}
          </ul>
        </section>
      )}

      {/* CELLS & CLUBS */}
      {(cellsAndClubs.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Cells & Clubs</h2>
          <ul>
            {cellsAndClubs.map((c, i) => (
              <li
                key={i}
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["cellsAndClubs", i], e.target.innerText)}
              >
                {c}
                {isEditable && <button onClick={() => removeArrayItem(["cellsAndClubs"], i)}>✕</button>}
              </li>
            ))}
            {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
              const value = e.target.innerText.trim();
              if (!value) return;
              addArrayItem(["cellsAndClubs"], value);
              e.target.innerText = "";
            }}>+ Add Club</li>}
          </ul>
        </section>
      )}

      {/* EXTRACURRICULAR ACTIVITIES */}
      {(extracurricularActivities.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Extracurricular Activities</h2>
          <ul>
            {extracurricularActivities.map((a, i) => (
              <li
                key={i}
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["extracurricularActivities", i], e.target.innerText)}
              >
                {a}
                {isEditable && <button onClick={() => removeArrayItem(["extracurricularActivities"], i)}>✕</button>}
              </li>
            ))}
            {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
              const value = e.target.innerText.trim();
              if (!value) return;
              addArrayItem(["extracurricularActivities"], value);
              e.target.innerText = "";
            }}>+ Add Activity</li>}
          </ul>
        </section>
      )}

      {/* CERTIFICATIONS */}
      {(certifications.length > 0 || isEditable) && (
        <section className="pro-section">
          <h2 className="pro-section-title">Certifications</h2>
          <ul>
            {certifications.map((c, i) => (
              <li
                key={i}
                contentEditable={isEditable}
                suppressContentEditableWarning
                onBlur={(e) => updateField(["certifications", i], e.target.innerText)}
              >
                {c}
                {isEditable && <button onClick={() => removeArrayItem(["certifications"], i)}>✕</button>}
              </li>
            ))}
            {isEditable && <li contentEditable suppressContentEditableWarning onBlur={(e) => {
              const value = e.target.innerText.trim();
              if (!value) return;
              addArrayItem(["certifications"], value);
              e.target.innerText = "";
            }}>+ Add Certification</li>}
          </ul>
        </section>
      )}
    </div>
  );
};

export default SimpleTemplate;

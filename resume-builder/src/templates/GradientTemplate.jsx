/*import React from "react";
import "./GradientTemplate.css";

const GradientSidebarTemplate = ({ resumeData, primaryColor = "#0f766e" }) => {
  const {
    personal = {},
    experience = [],
    education = [],
    skills = [],
    awards = [],
    references = [],
  } = resumeData;

  if (!resumeData) return null;

  const hasContact =
    personal.phone ||
    personal.email ||
    personal.address ||
    personal.linkedin ||
    personal.github;
  const hasSkills = skills && skills.length > 0;

  return (
    <div
      className="grad-container"
      style={{
        "--accent-color": primaryColor,
      }}
    >

      <aside className="grad-left-panel">

        
        {personal.profileImage && (
          <div className="grad-profile-img-wrapper">
            <img
              src={personal.profileImage}
              alt="Profile"
              className="grad-profile-img"
            />
          </div>
        )}

       
        {hasContact && (
          <section className="grad-section">
            <h3 className="grad-left-title">CONTACT</h3>
            <ul className="grad-contact-list">
              {personal.phone && <li>📞 {personal.phone}</li>}
              {personal.email && <li>✉️ {personal.email}</li>}
              {personal.address && <li>📍 {personal.address}</li>}
              {personal.linkedin && <li>🔗 {personal.linkedin}</li>}
              {personal.github && <li>💻 {personal.github}</li>}
            </ul>
          </section>
        )}

        {hasSkills && (
          <section className="grad-section">
            <h3 className="grad-left-title">PRO SKILL</h3>

            <div className="grad-skill-bars">
              {skills.map((skill, i) => (
                <div className="grad-skill-item" key={i}>
                  <span>{skill.name || skill}</span>
                  <div className="grad-skill-bar">
                    <div
                      className="grad-skill-level"
                      style={{ width: `${skill.level || 70}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        
        {references.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">REFERENCE</h3>

            {references.map((ref, i) => (
              <div key={i} className="grad-ref-item">
                <p className="grad-ref-name">{ref.name}</p>
                <p className="grad-ref-role">{ref.position}</p>
                <p className="grad-ref-contact">{ref.phone}</p>
              </div>
            ))}
          </section>
        )}

      </aside>

    
      <main className="grad-right-panel">

       
        <header className="grad-header">
          <h1 className="grad-name">{personal.fullName || "Your Name"}</h1>
          <p className="grad-job">{personal.role || "Your Job Title"}</p>
          <p className="grad-summary">
            {personal.summary ||
              "Write a short professional summary that tells who you are and what you do best."}
          </p>
        </header>

       
        <section className="grad-right-section">
          <h2 className="grad-right-title">WORK EXPERIENCE</h2>

          {experience.map((exp, i) => (
            <div key={i} className="grad-exp-item">
              <div className="grad-exp-header">
                <h3 className="grad-exp-role">{exp.title}</h3>
                <span className="grad-exp-year">
                  {exp.startDate} - {exp.endDate}
                </span>
              </div>
              <p className="grad-exp-company">{exp.company}</p>

              <ul className="grad-exp-desc">
                {(exp.description || "")
                  .split("\n")
                  .map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
              </ul>
            </div>
          ))}
        </section>

      
        {awards.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">AWARDS</h2>

            {awards.map((award, i) => (
              <div key={i} className="grad-award-item">
                <h3>{award.title}</h3>
                <p>{award.description}</p>
              </div>
            ))}
          </section>
        )}

      </main>
    </div>
  );
};

export default GradientSidebarTemplate;
*/

/*================================================*/
/*
import React from "react";
import "./GradientTemplate.css";

const GradientSidebarTemplate = ({ resumeData = {}, primaryColor = "#0f766e" }) => {
  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    technicalSkills = [],
    softSkills = [],
    languages = [],
    achievements = [],
    extracurricularActivities = [],
    areasOfInterest = [],
    cellsAndClubs = [],
    awards = [],
    references = [],
  } = resumeData;

  if (!resumeData) return null;

  const hasContact =
    personal.phone ||
    personal.email ||
    personal.address ||
    personal.linkedIn ||
    personal.github ||
    personal.website;

  const hasAnySkills =
    (technicalSkills && technicalSkills.length > 0) ||
    (softSkills && softSkills.length > 0);

  return (
    <div className="grad-container" style={{ "--accent-color": primaryColor }}>
      
      <aside className="grad-left-panel">
        
       
        {personal.photo && (
          <div className="grad-profile-img-wrapper">
            <img src={personal.photo} alt="Profile" className="grad-profile-img" />
          </div>
        )}

        {hasContact && (
          <section className="grad-section">
            <h3 className="grad-left-title">CONTACT</h3>
            <ul className="grad-contact-list">
              {personal.phone && <li>📞 {personal.phone}</li>}
              {personal.email && <li>✉️ {personal.email}</li>}
              {personal.address && <li>📍 {personal.address}</li>}
              {personal.linkedIn && <li>🔗 {personal.linkedIn}</li>}
              {personal.github && <li>💻 {personal.github}</li>}
              {personal.website && <li>🌐 {personal.website}</li>}
            </ul>
          </section>
        )}

        {hasAnySkills && (
          <section className="grad-section">
            <h3 className="grad-left-title">SKILLS</h3>

            {technicalSkills.length > 0 && (
              <>
                <p className="grad-skill-heading">Technical Skills</p>
                <div className="grad-skill-bars">
                  {technicalSkills.map((skill, i) => (
                    <div className="grad-skill-item" key={i}>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {softSkills.length > 0 && (
              <>
                <p className="grad-skill-heading">Soft Skills</p>
                <ul className="grad-contact-list">
                  {softSkills.map((skill, i) => (
                    <li key={i}>✔️ {skill}</li>
                  ))}
                </ul>
              </>
            )}
          </section>
        )}

        
        {languages.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">LANGUAGES</h3>
            <ul className="grad-contact-list">
              {languages.map((lang, i) => (
                <li key={i}>🌐 {lang}</li>
              ))}
            </ul>
          </section>
        )}

     
        {references.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">REFERENCES</h3>
            {references.map((ref, i) => (
              <div key={i} className="grad-ref-item">
                <p className="grad-ref-name">{ref.name}</p>
                <p className="grad-ref-role">{ref.position}</p>
                <p className="grad-ref-contact">{ref.phone}</p>
              </div>
            ))}
          </section>
        )}
      </aside>


      <main className="grad-right-panel">

     
        <header className="grad-header">
          <h1 className="grad-name">{personal.fullName || "Your Name"}</h1>
          <p className="grad-job">{personal.title || personal.role || "Your Job Title"}</p>
          <p className="grad-summary">{personal.objective || personal.summary}</p>
        </header>

     
        {experience.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">WORK EXPERIENCE</h2>
            {experience.map((exp, i) => (
              <div key={i} className="grad-exp-item">
                <div className="grad-exp-header">
                  <h3 className="grad-exp-role">{exp.role}</h3>
                  <span className="grad-exp-year">{exp.duration}</span>
                </div>
                <p className="grad-exp-company">{exp.company}</p>
                <ul className="grad-exp-desc">
                  {(exp.details || "").split("\n").map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

     
        {education.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">EDUCATION</h2>
            {education.map((edu, i) => (
              <p key={i}>
                <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
              </p>
            ))}
          </section>
        )}

       
        {internships.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">INTERNSHIPS</h2>
            {internships.map((it, i) => (
              <p key={i}>
                <strong>{it.role}</strong> - {it.company} ({it.duration})
              </p>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">PROJECTS</h2>
            {projects.map((p, i) => (
              <p key={i}>
                <strong>{p.title}</strong> - {p.description}
              </p>
            ))}
          </section>
        )}

        
        {certifications.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">CERTIFICATIONS</h2>
            <ul>
              {certifications.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>
        )}

      
        {achievements.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">ACHIEVEMENTS</h2>
            <ul>
              {achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        )}

       
        {cellsAndClubs.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">CELLS & CLUBS</h2>
            <ul>
              {cellsAndClubs.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>
        )}

       
        {extracurricularActivities.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">EXTRACURRICULAR ACTIVITIES</h2>
            <ul>
              {extracurricularActivities.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </section>
        )}

      
        {areasOfInterest.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">AREAS OF INTEREST</h2>
            <ul>
              {areasOfInterest.map((ai, i) => (
                <li key={i}>{ai}</li>
              ))}
            </ul>
          </section>
        )}

        {awards.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">AWARDS</h2>
            {awards.map((award, i) => (
              <p key={i}>
                <strong>{award.title}</strong> - {award.description}
              </p>
            ))}
          </section>
        )}

      </main>
    </div>
  );
};

export default GradientSidebarTemplate;

*/
/*================================================*/

/*
import React from "react";
import "./GradientTemplate.css";

const GradientSidebarTemplate = ({ resumeData = {}, primaryColor = "#0f766e" }) => {
  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    technicalSkills = [],
    softSkills = [],
    languages = [],
    achievements = [],
    extracurricularActivities = [],
    areasOfInterest = [], // Moved this to sidebar
    cellsAndClubs = [],
    awards = [],
    references = [],
  } = resumeData;

  if (!resumeData) return null;

  const hasContact =
    personal.phone ||
    personal.email ||
    personal.address ||
    personal.linkedIn ||
    personal.github ||
    personal.website;

  const hasAnySkills =
    (technicalSkills && technicalSkills.length > 0) ||
    (softSkills && softSkills.length > 0);

  return (
    <div className="grad-container" style={{ "--accent-color": primaryColor }}>
      
     
      <aside className="grad-left-panel">

        {personal.photo && (
          <div className="grad-profile-img-wrapper">
            <img src={personal.photo} alt="Profile" className="grad-profile-img" />
          </div>
        )}

        {hasContact && (
          <section className="grad-section">
            <h3 className="grad-left-title">CONTACT</h3>
            <ul className="grad-contact-list">
              {personal.phone && <li>📞 {personal.phone}</li>}
              {personal.email && <li>✉️ {personal.email}</li>}
              {personal.address && <li>📍 {personal.address}</li>}
              {personal.linkedIn && <li>🔗 {personal.linkedIn}</li>}
              {personal.github && <li>💻 {personal.github}</li>}
              {personal.website && <li>🌐 {personal.website}</li>}
            </ul>
          </section>
        )}

        {hasAnySkills && (
          <section className="grad-section">
            <h3 className="grad-left-title">SKILLS</h3>

            {technicalSkills.length > 0 && (
              <>
                <p className="grad-skill-heading">Technical Skills</p>
                <div className="grad-skill-bars">
                  {technicalSkills.map((skill, i) => (
                    <div className="grad-skill-item" key={i}>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {softSkills.length > 0 && (
              <>
                <p className="grad-skill-heading">Soft Skills</p>
                <ul className="grad-contact-list">
                  {softSkills.map((skill, i) => (
                    <li key={i}>✔️ {skill}</li>
                  ))}
                </ul>
              </>
            )}
          </section>
        )}

        {languages.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">LANGUAGES</h3>
            <ul className="grad-contact-list">
              {languages.map((lang, i) => (
                <li key={i}>🌐 {lang}</li>
              ))}
            </ul>
          </section>
        )}

       
        {areasOfInterest.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">AREAS OF INTEREST</h3>
            <ul className="grad-contact-list">
              {areasOfInterest.map((ai, i) => (
                <li key={i}>➡️ {ai}</li>
              ))}
            </ul>
          </section>
        )}

        {cellsAndClubs.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">CELLS & CLUBS</h3>
            <ul className="grad-contact-list">
              {cellsAndClubs.map((c, i) => (
                <li key={i}>🏆 {c}</li>
              ))}
            </ul>
          </section>
        )}

        {references.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">REFERENCES</h3>
            {references.map((ref, i) => (
              <div key={i} className="grad-ref-item">
                <p className="grad-ref-name">{ref.name}</p>
                <p className="grad-ref-role">{ref.position}</p>
                <p className="grad-ref-contact">{ref.phone}</p>
              </div>
            ))}
          </section>
        )}
      </aside>

     
      <main className="grad-right-panel">

        <header className="grad-header">
          <h1 className="grad-name">{personal.fullName || "Your Name"}</h1>
          
          <p className="grad-summary">{personal.objective || personal.summary}</p>
        </header>

        {experience.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">WORK EXPERIENCE</h2>
            {experience.map((exp, i) => (
              <div key={i} className="grad-exp-item">
                <div className="grad-exp-header">
                  <h3 className="grad-exp-role">{exp.role}</h3>
                  <span className="grad-exp-year">{exp.duration}</span>
                </div>
                <p className="grad-exp-company">{exp.company}</p>
                <ul className="grad-exp-desc">
                  {(exp.details || "").split("\n").map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">EDUCATION</h2>
            {education.map((edu, i) => (
              <p key={i}>
                <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
              </p>
            ))}
          </section>
        )}

        {internships.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">INTERNSHIPS</h2>
            {internships.map((it, i) => (
              <p key={i}>
                <strong>{it.role}</strong> - {it.company} ({it.duration})
              </p>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">PROJECTS</h2>
            {projects.map((p, i) => (
              <p key={i}>
                <strong>{p.title}</strong> - {p.description}
              </p>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">CERTIFICATIONS</h2>
            <ul>
              {certifications.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>
        )}

        {achievements.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">ACHIEVEMENTS</h2>
            <ul>
              {achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        )}

        {awards.length > 0 && (
          <section className="grad-right-section">
            <h2 className="grad-right-title">AWARDS</h2>
            {awards.map((award, i) => (
              <p key={i}>
                <strong>{award.title}</strong> - {award.description}
              </p>
            ))}
          </section>
        )}
        {extracurricularActivities.length > 0 && (
          <section className="grad-section">
            <h3 className="grad-left-title">EXTRACURRICULAR</h3>
            <ul className="grad-contact-list">
              {extracurricularActivities.map((e, i) => (
                <li key={i}>🎯 {e}</li>
              ))}
            </ul>
          </section>
        )}

      </main>
    </div>
  );
};

export default GradientSidebarTemplate;
*/


import React, { useEffect, useState } from "react";
import "./GradientTemplate.css";

const GradientTemplate = ({
  resumeData,
  primaryColor = "#0f766e",
  isEditable = false,
  onEdit,
}) => {
  if (!resumeData) return null;

  const [localData, setLocalData] = useState(resumeData);

  useEffect(() => {
    setLocalData(resumeData);
  }, [resumeData]);

  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    technicalSkills = [],
    softSkills = [],
    languages = [],
    achievements = [],
    extracurricularActivities = [],
    areasOfInterest = [],
    cellsAndClubs = [],
    awards = [],
  } = localData;

  /* ---------- CONTACT CHECK ---------- */
  const hasContact =
    isEditable ||
    ["phone", "email", "address", "linkedIn", "github"].some(
      (f) => personal[f]
    );

  /* ---------- SAFE UPDATE ---------- */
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

  const addArrayItem = (path, item) => {
    const updated = structuredClone(localData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.push(item);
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

  /* ---------- SIMPLE LIST ---------- */
  const editableList = (title, list, key) =>
    (isEditable || list.length > 0) && (
      <section className="grad-section">
        <h3>{title}</h3>
        <ul>
          {list.map((item, i) => (
            <li
              key={i}
              contentEditable={isEditable}
              suppressContentEditableWarning
              onBlur={(e) =>
                isEditable && updateField([key, i], e.target.innerText)
              }
            >
              {item}
              {isEditable && (
                <button onClick={() => removeArrayItem([key], i)}>✕</button>
              )}
            </li>
          ))}
          {isEditable && (
            <li
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => {
                const v = e.target.innerText.trim();
                if (!v) return;
                addArrayItem([key], v);
                e.target.innerText = "";
              }}
            >
              + Add {title.slice(0, -1)}
            </li>
          )}
        </ul>
      </section>
    );

  return (
    <div className="grad-container" style={{ "--accent-color": primaryColor }}>
      {/* ================= LEFT ================= */}
      <aside className="grad-left-panel">
        {/*{personal.photo && (
          <img src={personal.photo} className="grad-profile-img" alt="Profile" />
        )}*/}
        {/* PROFILE PHOTO */}
<div className="grad-profile-img-wrapper">
  {personal.photo ? (
    <img
      src={personal.photo}
      className="grad-profile-img"
      alt="Profile"
    />
  ) : (
    isEditable && (
      <div className="grad-profile-img placeholder">
        No Photo
      </div>
    )
  )}

  {isEditable && (
    <div className="photo-actions">
      <label className="photo-btn">
        {personal.photo ? "Change Photo" : "Add Photo"}
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = () => {
              updateField(["personal", "photo"], reader.result);
            };
            reader.readAsDataURL(file);
          }}
        />
      </label>

      {personal.photo && (
        <button
          type="button"
          className="photo-btn remove"
          onClick={() => updateField(["personal", "photo"], "")}
        >
          Remove
        </button>
      )}
    </div>
  )}
</div>


        {(isEditable || personal.fullName) && (
          <h2
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "fullName"], e.target.innerText)
            }
          >
            {personal.fullName}
          </h2>
        )}

        {(isEditable || personal.jobTitle) && (
          <p
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "jobTitle"], e.target.innerText)
            }
          >
            {personal.jobTitle}
          </p>
        )}

        {hasContact && (
          <section>
            <h3>Contact</h3>
            {["phone", "email", "address", "linkedIn", "github"].map(
              (f) =>
                (isEditable || personal[f]) && (
                  <p
                    key={f}
                    contentEditable={isEditable}
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateField(["personal", f], e.target.innerText)
                    }
                  >
                    {personal[f]}
                  </p>
                )
            )}
          </section>
        )}

        {editableList("Technical Skills", technicalSkills, "technicalSkills")}
        {editableList("Soft Skills", softSkills, "softSkills")}
        {editableList("Languages", languages, "languages")}
        {editableList("Areas of Interest", areasOfInterest, "areasOfInterest")}
        {editableList("Cells & Clubs", cellsAndClubs, "cellsAndClubs")}
      </aside>

      {/* ================= RIGHT ================= */}
      <main className="grad-right-panel">
        {(isEditable || personal.objective) && (
          <section>
            <h2>About Me</h2>
            <p
              contentEditable={isEditable}
              suppressContentEditableWarning
              onBlur={(e) =>
                updateField(["personal", "objective"], e.target.innerText)
              }
            >
              {personal.objective}
            </p>
          </section>
        )}

        {/* EDUCATION */}
        {(isEditable || education.length > 0) && (
          <section>
            <h2>Education</h2>
            {education.map((e, i) => (
              <div key={i}>
                <strong
                  contentEditable={isEditable}
                  onBlur={(ev) =>
                    updateField(["education", i, "degree"], ev.target.innerText)
                  }
                >
                  {e.degree}
                </strong>
                <p
                  contentEditable={isEditable}
                  onBlur={(ev) =>
                    updateField(
                      ["education", i, "institution"],
                      ev.target.innerText
                    )
                  }
                >
                  {e.institution}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(ev) =>
                    updateField(["education", i, "year"], ev.target.innerText)
                  }
                >
                  {e.year}
                </p>
              </div>
            ))}
            {isEditable && (
              <button
                onClick={() =>
                  addArrayItem(["education"], {
                    degree: "",
                    institution: "",
                    year: "",
                  })
                }
              >
                + Add Education
              </button>
            )}
          </section>
        )}

        {/* EXPERIENCE */}
        {/*{(isEditable || experience.length > 0) && (
          <section>
            <h2>Experience</h2>
            {experience.map((x, i) => (
              <div key={i}>
                <strong
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["experience", i, "role"], e.target.innerText)
                  }
                >
                  {x.role}
                </strong>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["experience", i, "company"],
                      e.target.innerText
                    )
                  }
                >
                  {x.company}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["experience", i, "duration"],
                      e.target.innerText
                    )
                  }
                >
                  {x.duration}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["experience", i, "details"],
                      e.target.innerText
                    )
                  }
                >
                  {x.details}
                </p>
              </div>
            ))}
            {isEditable && (
              <button
                onClick={() =>
                  addArrayItem(["experience"], {
                    role: "",
                    company: "",
                    duration: "",
                    details: "",
                  })
                }
              >
                + Add Experience
              </button>
            )}
          </section>
        )}*/}

        {/* EXPERIENCE */}
{(experience.length > 0 || isEditable) && (
  <section>
    <h2>Experience</h2>
    {experience.map((x, i) => (
      <div key={i}>
        <strong
          contentEditable={isEditable}
          onBlur={(e) =>
            updateField(["experience", i, "role"], e.target.innerText)
          }
        >
          {x.role}
        </strong>
        <p
          contentEditable={isEditable}
          onBlur={(e) =>
            updateField(["experience", i, "company"], e.target.innerText)
          }
        >
          {x.company}
        </p>
        <p
          contentEditable={isEditable}
          onBlur={(e) =>
            updateField(["experience", i, "duration"], e.target.innerText)
          }
        >
          {x.duration}
        </p>
        <p
          contentEditable={isEditable}
          onBlur={(e) =>
            updateField(["experience", i, "details"], e.target.innerText)
          }
        >
          {x.details}
        </p>
        {isEditable && (
          <button type="button" onClick={() => removeArrayItem(["experience"], i)}>
            ✕
          </button>
        )}
      </div>
    ))}

    {isEditable && (
      <button
        type="button"
        onClick={() =>
          addArrayItem(["experience"], {
            role: "",
            company: "",
            duration: "",
            details: "",
          })
        }
      >
        + Add Experience
      </button>
    )}
  </section>
)}



        {/* INTERNSHIPS */}
        {(isEditable || internships.length > 0) && (
          <section>
            <h2>Internships</h2>
            {internships.map((it, i) => (
              <div key={i}>
                <strong
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["internships", i, "role"], e.target.innerText)
                  }
                >
                  {it.role}
                </strong>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["internships", i, "company"],
                      e.target.innerText
                    )
                  }
                >
                  {it.company}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["internships", i, "duration"],
                      e.target.innerText
                    )
                  }
                >
                  {it.duration}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["internships", i, "details"],
                      e.target.innerText
                    )
                  }
                >
                  {it.details}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* PROJECTS */}
        {(isEditable || projects.length > 0) && (
          <section>
            <h2>Projects</h2>
            {projects.map((p, i) => (
              <div key={i}>
                <strong
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["projects", i, "title"], e.target.innerText)
                  }
                >
                  {p.title}
                </strong>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["projects", i, "description"],
                      e.target.innerText
                    )
                  }
                >
                  {p.description}
                </p>
              </div>
            ))}
          </section>
        )}

        {editableList("Certifications", certifications, "certifications")}
        {editableList("Achievements", achievements, "achievements")}
        {editableList(
          "Extracurricular Activities",
          extracurricularActivities,
          "extracurricularActivities"
        )}
        {editableList("Awards", awards, "awards")}
      </main>
    </div>
  );
};

export default GradientTemplate;

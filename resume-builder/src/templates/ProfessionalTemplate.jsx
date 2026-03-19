/*
import React from "react";
import "./ProfessionalTemplate.css";

const CreativeTemplate = ({ resumeData, primaryColor = "#3b2e41" }) => {
  if (!resumeData) return null;

  const {
    personal = {},
    experience = [],
    education = [],
    skills = [],
    references = [],
  } = resumeData;

  const hasAbout = Boolean(personal.objective);
  const hasContact = personal.phone || personal.email;

  const filteredExperience = (experience || []).filter(
    (exp) => exp && (exp.title || exp.company || exp.year || exp.description)
  );
  const filteredEducation = (education || []).filter(
    (edu) => edu && (edu.degree || edu.institution || edu.year)
  );
  const filteredReferences = (references || []).filter(
    (ref) => ref && (ref.name || ref.phone || ref.position)
  );
  const hasSkills = skills && skills.length > 0;

  return (
    <div
      className="creative-resume"
      style={{
        "--accent-color": primaryColor,
      }}
    >
     
      <aside className="creative-sidebar">
        <div className="photo-container">
          {personal.photo && (
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          )}
        </div>

        {hasAbout && (
          <section className="sidebar-section about">
            <h3>About Me</h3>
            <p>{personal.objective}</p>
          </section>
        )}

        {hasContact && (
          <section className="sidebar-section contact">
            <h3>Contact</h3>
            {personal.phone && (
              <p>
                <strong>Phone</strong>
                <br />
                {personal.phone}
              </p>
            )}
            {personal.email && (
              <p>
                <strong>Email</strong>
                <br />
                {personal.email}
              </p>
            )}
          </section>
        )}

        {filteredReferences.length > 0 && (
          <section className="sidebar-section references">
            <h3>References</h3>
            {filteredReferences.map((ref, i) => (
              <p key={i}>
                {ref.name && (
                  <>
                    <strong>{ref.name}</strong>
                    <br />
                  </>
                )}
                {ref.phone && <>{ref.phone}</>}
              </p>
            ))}
          </section>
        )}
      </aside>

      
      <main className="creative-main">
        <header className="creative-header">
          {personal.fullName && <h1>{personal.fullName}</h1>}
        </header>

        {filteredExperience.length > 0 && (
          <section className="main-section">
            <h3>Employment</h3>
            {filteredExperience.map((exp, i) => (
              <div key={i} className="employment-item">
                <div className="employment-header">
                  {exp.title && (
                    <p className="employment-position">{exp.title}</p>
                  )}
                  {exp.year && (
                    <p className="employment-year">{exp.year}</p>
                  )}
                </div>
                {exp.company && (
                  <p className="employment-company">{exp.company}</p>
                )}
                {exp.description && (
                  <p className="employment-desc">{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {filteredEducation.length > 0 && (
          <section className="main-section">
            <h3>Education</h3>
            {filteredEducation.map((edu, i) => (
              <div key={i} className="education-item">
                {edu.degree && (
                  <p className="edu-degree">{edu.degree}</p>
                )}
                {edu.institution && (
                  <p className="edu-institution">{edu.institution}</p>
                )}
                {edu.year && <p className="edu-year">{edu.year}</p>}
              </div>
            ))}
          </section>
        )}

        {hasSkills && (
          <section className="main-section">
            <h3>Skills</h3>
            <div className="skills-list">
              {skills.map((skill, i) => (
                <div key={i} className="skill-bar">
                  <span>{skill}</span>
                  <div className="bar">
                    <div
                      className="bar-fill"
                      style={{ width: `${Math.max(30, 90 - i * 10)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default CreativeTemplate;
*/

/*===================================================*/


/*
import React from "react";
import "./ProfessionalTemplate.css";

const ProfessionalTemplate = ({ resumeData = {}, primaryColor = "#3b2e41" }) => {
  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    achievements = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    cellsAndClubs = [],
    extracurricularActivities = [],
  } = resumeData;

  return (
    <div
      className="creative-resume"
      style={{ "--accent-color": primaryColor }}
    >
     
      <aside className="creative-sidebar">
        <div className="photo-container">
          {personal.photo && (
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          )}
        </div>

       

        {(personal.phone || personal.email) && (
          <section className="sidebar-section contact">
            <h3>Contact</h3>
            {personal.phone && <p><strong>Phone</strong><br />{personal.phone}</p>}
            {personal.email && <p><strong>Email</strong><br />{personal.email}</p>}
            {personal.address && <p><strong>Address</strong><br />{personal.address}</p>}
          </section>
        )}

        {languages.length > 0 && (
          <section className="sidebar-section">
            <h3>Languages</h3>
            <ul>{languages.map((lang,i)=><li key={i}>{lang}</li>)}</ul>
          </section>
        )}

        {technicalSkills.length > 0 && (
          <section className="sidebar-section">
            <h3>Technical Skills</h3>
            <ul>{technicalSkills.map((skill,i)=><li key={i}>{skill}</li>)}</ul>
          </section>
        )}

        {softSkills.length > 0 && (
          <section className="sidebar-section">
            <h3>Soft Skills</h3>
            <ul>{softSkills.map((skill,i)=><li key={i}>{skill}</li>)}</ul>
          </section>
        )}

        {areasOfInterest.length > 0 && (
          <section className="sidebar-section">
            <h3>Areas of Interest</h3>
            <ul>{areasOfInterest.map((a,i)=><li key={i}>{a}</li>)}</ul>
          </section>
        )}

        {cellsAndClubs.length > 0 && (
          <section className="sidebar-section">
            <h3>Cells & Clubs</h3>
            <ul>{cellsAndClubs.map((c,i)=><li key={i}>{c}</li>)}</ul>
          </section>
        )}

        {extracurricularActivities.length > 0 && (
          <section className="sidebar-section">
            <h3>Extracurricular</h3>
            <ul>{extracurricularActivities.map((e,i)=><li key={i}>{e}</li>)}</ul>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="sidebar-section">
            <h3>Certifications</h3>
            <ul>{certifications.map((c,i)=><li key={i}>{c}</li>)}</ul>
          </section>
        )}
      </aside>

      
      <main className="creative-main">
        <header className="creative-header">
          {personal.fullName && <h1>{personal.fullName}</h1>}
          {personal.title && <h4>{personal.title}</h4>}
        </header>
        {personal.objective && (
          <section className="sidebar-section about">
            <h3>About Me</h3>
            <p>{personal.objective}</p>
          </section>
        )}

        {education.length > 0 && (
          <section className="main-section">
            <h3>Education</h3>
            {education.map((edu,i)=>(
              <div className="education-item" key={i}>
                <p className="edu-degree">{edu.degree}</p>
                <p className="edu-institution">{edu.institution}</p>
                <p className="edu-year">{edu.year}</p>
              </div>
            ))}
          </section>
        )}

        {experience.length > 0 && (
          <section className="main-section">
            <h3>Experience</h3>
            {experience.map((exp,i)=>(
              <div key={i} className="employment-item">
                <div className="employment-header">
                  <p className="employment-position">{exp.role}</p>
                  <p className="employment-year">{exp.duration || exp.year}</p>
                </div>
                {exp.company && <p className="employment-company">{exp.company}</p>}
                {exp.details && <p className="employment-desc">{exp.details}</p>}
              </div>
            ))}
          </section>
        )}

        {internships.length > 0 && (
          <section className="main-section">
            <h3>Internships</h3>
            {internships.map((it,i)=>(
              <div key={i}>
                <p><strong>{it.role}</strong> @ {it.company}</p>
                <p>{it.duration}</p>
                <p>{it.details}</p>
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="main-section">
            <h3>Projects</h3>
            {projects.map((p,i)=>(
              <div key={i}>
                <strong>{p.title}</strong>
                <p>{p.description}</p>
              </div>
            ))}
          </section>
        )}

        {achievements.length > 0 && (
          <section className="main-section">
            <h3>Achievements</h3>
            <ul>{achievements.map((a,i)=><li key={i}>{a}</li>)}</ul>
          </section>
        )}
      </main>
    </div>
  );
};

export default ProfessionalTemplate;
*/


import React, { useState, useEffect } from "react";
import "./ProfessionalTemplate.css";

const ProfessionalTemplate = ({
  resumeData,
  primaryColor = "#3b2e41",
  isEditable = false,
  onEdit,
}) => {
  if (!resumeData) return null;

  // Local state to handle immediate edits
  const [localData, setLocalData] = useState(resumeData);

  // Sync localData if resumeData changes from parent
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
    achievements = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    extracurricularActivities = [],
    cellsAndClubs = [],
  } = localData;

  /* ---------------- SAFE UPDATE ---------------- */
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

  /* ---------------- ADD / REMOVE ---------------- */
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

  /* ---------------- FILTERS ---------------- */
  const filteredEducation = education.filter(
    (e) => e?.year || e?.degree || e?.institution
  );

  const filteredExperience = experience.filter(
    (e) => e?.company || e?.role || e?.details || e?.duration
  );

  const filteredInternships = internships.filter(
    (i) => i?.company || i?.role || i?.details || i?.duration
  );

  const filteredProjects = projects.filter(
    (p) => p?.title || p?.description
  );

  const filteredCerts = certifications.filter((c) => c?.trim());
  const filteredLangs = languages.filter((l) => l?.trim());

  const hasContact =
    personal.phone ||
    personal.email ||
    personal.address ||
    personal.linkedIn ||
    personal.github;

  return (
    <div className="creative-resume" style={{ "--accent-color": primaryColor }}>
      {/* ================= SIDEBAR ================= */}
      <aside className="creative-sidebar">
        {/* PHOTO */}
        {personal.photo && (
          <div className="photo-container">
            <img src={personal.photo} alt="Profile" className="profile-photo" />
            {isEditable && (
              <div className="photo-actions">
                <label className="photo-btn">
                  Change
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onloadend = () =>
                        updateField(["personal", "photo"], reader.result);
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
                <button
                  className="photo-btn danger"
                  onClick={() => updateField(["personal", "photo"], "")}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}

        {!personal.photo && isEditable && (
          <label className="photo-btn">
            Add Photo
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onloadend = () =>
                  updateField(["personal", "photo"], reader.result);
                reader.readAsDataURL(file);
              }}
            />
          </label>
        )}

        {/* CONTACT */}
        {hasContact && (
          <section className="sidebar-section">
            <h3>Contact</h3>
            {["phone", "email", "address", "linkedIn", "github"].map(
              (f) =>
                personal[f] && (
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

        {/* EDUCATION */}
        {(isEditable || filteredEducation.length > 0) && (
          <section className="sidebar-section">
            <h3>Education</h3>
            {filteredEducation.map((edu, i) => (
              <div key={i}>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["education", i, "year"], e.target.innerText)
                  }
                >
                  {edu.year}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["education", i, "degree"], e.target.innerText)
                  }
                >
                  {edu.degree}
                </p>
                <p
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(
                      ["education", i, "institution"],
                      e.target.innerText
                    )
                  }
                >
                  {edu.institution}
                </p>
                {isEditable && (
                  <button onClick={() => removeArrayItem(["education"], i)}>
                    ✕
                  </button>
                )}
              </div>
            ))}
            {isEditable && (
              <button
                onClick={() =>
                  addArrayItem(["education"], {
                    year: "",
                    degree: "",
                    institution: "",
                  })
                }
              >
                + Add Education
              </button>
            )}
          </section>
        )}

        {/* SKILLS */}
        {/*{[
          ["Technical Skills", technicalSkills, "technicalSkills"],
          ["Soft Skills", softSkills, "softSkills"],
        ].map(
          ([title, list, key]) =>
            (isEditable || list.length > 0) && (
              <section className="sidebar-section" key={key}>
                <h3>{title}</h3>
                <ul>
                  {list.map((s, i) => (
                    <li
                      key={i}
                      contentEditable={isEditable}
                      suppressContentEditableWarning
                      onBlur={(e) =>
                        updateField([key, i], e.target.innerText)
                      }
                    >
                      {s}
                      {isEditable && (
                        <button onClick={() => removeArrayItem([key], i)}>
                          ✕
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
                {isEditable && (
                  <button onClick={() => addArrayItem([key], "New Skill")}>
                    + Add Skill
                  </button>
                )}
              </section>
            )
        )}*/}
        {/* ---------------- SKILLS ---------------- */}
{["technicalSkills", "softSkills"].map((key) => {
  const list = localData[key] || [];
  const title = key === "technicalSkills" ? "Technical Skills" : "Soft Skills";

  return (
    (isEditable || list.length > 0) && (
      <section className="sidebar-section" key={key}>
        <h3>{title}</h3>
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
          {isEditable && (
            <li
              contentEditable
              suppressContentEditableWarning
              className="new-item-input"
              onBlur={(e) => {
                const value = e.target.innerText.trim();
                if (!value) return;
                addArrayItem([key], value);
                e.target.innerText = "";
              }}
            >
              + Add {title.slice(0, -1)}
            </li>
          )}
        </ul>
      </section>
    )
  );
})}


        {/* AREAS OF INTEREST */}
        {/*{(isEditable || areasOfInterest.length > 0) && (
          <section className="sidebar-section">
            <h3>Areas of Interest</h3>
            <ul>
              {areasOfInterest.map((a, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["areasOfInterest", i], e.target.innerText)
                  }
                >
                  {a}
                  {isEditable && (
                    <button
                      onClick={() => removeArrayItem(["areasOfInterest"], i)}
                    >
                      ✕
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button
                onClick={() => addArrayItem(["areasOfInterest"], "New Interest")}
              >
                + Add Interest
              </button>
            )}
          </section>
        )}*/}
        {/* ---------------- AREAS OF INTEREST ---------------- */}
{(isEditable || areasOfInterest.length > 0) && (
  <section className="sidebar-section">
    <h3>Areas of Interest</h3>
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
      {isEditable && (
        <li
          contentEditable
          suppressContentEditableWarning
          className="new-item-input"
          onBlur={(e) => {
            const value = e.target.innerText.trim();
            if (!value) return;
            addArrayItem(["areasOfInterest"], value);
            e.target.innerText = "";
          }}
        >
          + Add Interest
        </li>
      )}
    </ul>
  </section>
)}


        {/* LANGUAGES */}
        {(isEditable || filteredLangs.length > 0) && (
          <section className="sidebar-section">
            <h3>Languages</h3>
            <ul>
              {filteredLangs.map((l, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["languages", i], e.target.innerText)
                  }
                >
                  {l}
                  {isEditable && (
                    <button onClick={() => removeArrayItem(["languages"], i)}>
                      ✕
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={() => addArrayItem(["languages"], "New Language")}>
                + Add Language
              </button>
            )}
          </section>
        )}

        {/* CERTIFICATIONS */}
        {(isEditable || filteredCerts.length > 0) && (
          <section className="sidebar-section">
            <h3>Certifications</h3>
            <ul>
              {filteredCerts.map((c, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  onBlur={(e) =>
                    updateField(["certifications", i], e.target.innerText)
                  }
                >
                  {c}
                  {isEditable && (
                    <button onClick={() => removeArrayItem(["certifications"], i)}>
                      ✕
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button
                onClick={() => addArrayItem(["certifications"], "New Certification")}
              >
                + Add Certification
              </button>
            )}
          </section>
        )}
      </aside>

      {/* ================= MAIN ================= */}
      <main className="creative-main">
        <header className="creative-header">
          <h1
            contentEditable={isEditable}
            onBlur={(e) =>
              updateField(["personal", "fullName"], e.target.innerText)
            }
          >
            {personal.fullName}
          </h1>
          <h4
            contentEditable={isEditable}
            onBlur={(e) =>
              updateField(["personal", "jobTitle"], e.target.innerText)
            }
          >
            {personal.jobTitle}
          </h4>
        </header>

        {/* ABOUT / OBJECTIVE */}
        {/*{(isEditable || personal.objective) && (
          <section className="main-section">
            <h3>About Me</h3>
            <p
              contentEditable={isEditable}
              onBlur={(e) =>
                updateField(["personal", "objective"], e.target.innerText)
              }
            >
              {personal.objective}
            </p>
          </section>
        )}*/}
        {/* ---------------- OBJECTIVE ---------------- */}
{(isEditable || personal.objective) && (
  <section className="main-section">
    <h3>About Me</h3>
    <p
      contentEditable={isEditable}
      suppressContentEditableWarning
      onBlur={(e) => updateField(["personal", "objective"], e.target.innerText)}
    >
      {personal.objective}
    </p>
  </section>
)}

        {/* EXPERIENCE */}
        {(isEditable || filteredExperience.length > 0) && (
          <section className="main-section">
            <h3>Experience</h3>
            {filteredExperience.map((exp, i) => (
              <div key={i}>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["experience", i, "duration"], e.target.innerText)}>
                  {exp.duration}
                </p>
                <strong contentEditable={isEditable}
                        onBlur={(e) => updateField(["experience", i, "company"], e.target.innerText)}>
                  {exp.company}
                </strong>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["experience", i, "role"], e.target.innerText)}>
                  {exp.role}
                </p>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["experience", i, "details"], e.target.innerText)}>
                  {exp.details}
                </p>
                {isEditable && <button onClick={() => removeArrayItem(["experience"], i)}>✕</button>}
              </div>
            ))}
            {isEditable && (
              <button onClick={() =>
                addArrayItem(["experience"], { company: "", role: "", duration: "", details: "" })
              }>
                + Add Experience
              </button>
            )}
          </section>
        )}

        {/* INTERNSHIPS */}
        {(isEditable || filteredInternships.length > 0) && (
          <section className="main-section">
            <h3>Internships</h3>
            {filteredInternships.map((intern, i) => (
              <div key={i}>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["internships", i, "duration"], e.target.innerText)}>
                  {intern.duration}
                </p>
                <strong contentEditable={isEditable}
                        onBlur={(e) => updateField(["internships", i, "company"], e.target.innerText)}>
                  {intern.company}
                </strong>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["internships", i, "role"], e.target.innerText)}>
                  {intern.role}
                </p>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["internships", i, "details"], e.target.innerText)}>
                  {intern.details}
                </p>
                {isEditable && <button onClick={() => removeArrayItem(["internships"], i)}>✕</button>}
              </div>
            ))}
            {isEditable && (
              <button onClick={() =>
                addArrayItem(["internships"], { company: "", role: "", duration: "", details: "" })
              }>
                + Add Internship
              </button>
            )}
          </section>
        )}

        {/* PROJECTS */}
        {(isEditable || filteredProjects.length > 0) && (
          <section className="main-section">
            <h3>Projects</h3>
            {filteredProjects.map((p, i) => (
              <div key={i}>
                <strong contentEditable={isEditable}
                        onBlur={(e) => updateField(["projects", i, "title"], e.target.innerText)}>
                  {p.title}
                </strong>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["projects", i, "description"], e.target.innerText)}>
                  {p.description}
                </p>
                {isEditable && <button onClick={() => removeArrayItem(["projects"], i)}>✕</button>}
              </div>
            ))}
            {isEditable && (
              <button onClick={() => addArrayItem(["projects"], { title: "", description: "" })}>
                + Add Project
              </button>
            )}
          </section>
        )}

        {/* ACHIEVEMENTS */}
        {(isEditable || achievements.length > 0) && (
          <section className="main-section">
            <h3>Achievements</h3>
            <ul>
              {achievements.map((a, i) => (
                <li key={i} contentEditable={isEditable}
                    onBlur={(e) => updateField(["achievements", i], e.target.innerText)}>
                  {a}
                  {isEditable && <button onClick={() => removeArrayItem(["achievements"], i)}>✕</button>}
                </li>
              ))}
            </ul>
            {isEditable && <button onClick={() => addArrayItem(["achievements"], "New Achievement")}>+ Add Achievement</button>}
          </section>
        )}

        {/* EXTRACURRICULAR */}
        {/*{(isEditable || extracurricularActivities.length > 0) && (
          <section className="main-section">
            <h3>Extracurricular Activities</h3>
            <ul>
              {extracurricularActivities.map((a, i) => (
                <li key={i} contentEditable={isEditable}
                    onBlur={(e) => updateField(["extracurricularActivities", i], e.target.innerText)}>
                  {a}
                  {isEditable && <button onClick={() => removeArrayItem(["extracurricularActivities"], i)}>✕</button>}
                </li>
              ))}
            </ul>
            {isEditable && <button onClick={() => addArrayItem(["extracurricularActivities"], "New Activity")}>+ Add Activity</button>}
          </section>
        )}*/}

        {/* ---------------- EXTRACURRICULAR ---------------- */}
{(isEditable || extracurricularActivities.length > 0) && (
  <section className="main-section">
    <h3>Extracurricular Activities</h3>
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
      {isEditable && (
        <li
          contentEditable
          suppressContentEditableWarning
          className="new-item-input"
          onBlur={(e) => {
            const value = e.target.innerText.trim();
            if (!value) return;
            addArrayItem(["extracurricularActivities"], value);
            e.target.innerText = "";
          }}
        >
          + Add Activity
        </li>
      )}
    </ul>
  </section>
)}


        {/* CELLS & CLUBS */}
        {(isEditable || cellsAndClubs.length > 0) && (
          <section className="main-section">
            <h3>Cells & Clubs</h3>
            <ul>
              {cellsAndClubs.map((c, i) => (
                <li key={i} contentEditable={isEditable}
                    onBlur={(e) => updateField(["cellsAndClubs", i], e.target.innerText)}>
                  {c}
                  {isEditable && <button onClick={() => removeArrayItem(["cellsAndClubs"], i)}>✕</button>}
                </li>
              ))}
            </ul>
            {isEditable && <button onClick={() => addArrayItem(["cellsAndClubs"], "New Club")}>+ Add Club</button>}
          </section>
        )}
      </main>
    </div>
  );
};

export default ProfessionalTemplate;

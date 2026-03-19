/*
import React from "react";
import "./MinimalTemplate.css";

const MinimalTemplate = ({ resumeData, primaryColor = "#1b2c3d" }) => {
  if (!resumeData) return null;

  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    achievements = [],
    extracurricularActivities = [],
    cellsAndClubs = [],
  } = resumeData;

  // Sidebar info
  const hasContact =
    personal.phone || personal.email || personal.address || personal.linkedIn;

  const filteredEducation = (education || []).filter(
    (edu) => edu && (edu.year || edu.degree || edu.institution)
  );
  const filteredExperience = (experience || []).filter(
    (exp) => exp && (exp.year || exp.company || exp.role || exp.details)
  );
  const filteredInternships = (internships || []).filter(
    (intern) => intern && (intern.role || intern.company || intern.duration || intern.details)
  );
  const filteredProjects = (projects || []).filter(
    (proj) => proj && (proj.title || proj.description)
  );
  const filteredCerts = (certifications || []).filter((c) => c && c.trim() !== "");
  const filteredLangs = (languages || []).filter((l) => l && l.trim() !== "");

  const hasSidebarSkills = technicalSkills.length > 0 || softSkills.length > 0;
  const hasAreasOfInterest = areasOfInterest.length > 0;

  return (
    <div
      className="minimal-resume"
      style={{
        "--accent-color": primaryColor,
      }}
    >
    
      <aside className="minimal-sidebar">
        {personal.photo && (
          <div className="photo-wrapper">
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          </div>
        )}

        {hasContact && (
          <div className="sidebar-section contact">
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
            {personal.address && (
              <p>
                <strong>Address</strong>
                <br />
                {personal.address}
              </p>
            )}
            {personal.linkedIn && (
              <p>
                <strong>LinkedIn</strong>
                <br />
                {personal.linkedIn}
              </p>
            )}
            {personal.github && (
              <p>
                <strong>Github</strong>
                <br />
                {personal.github}
              </p>
            )}
          </div>
        )}

     
        {filteredEducation.length > 0 && (
          <div className="sidebar-section education">
            <h3>Education</h3>
            {filteredEducation.map((edu, i) => (
              <div key={i}>
                {edu.year && <p className="edu-year">{edu.year}</p>}
                {edu.degree && <p className="edu-degree">{edu.degree}</p>}
                {edu.institution && <p className="edu-school">{edu.institution}</p>}
              </div>
            ))}
          </div>
        )}

    
        {hasSidebarSkills && (
          <div className="sidebar-section expertise">
            <h3>Skills</h3>
            {technicalSkills.length > 0 && (
              <>
                <h4>Technical</h4>
                <ul>
                  {technicalSkills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
              </>
            )}
            {softSkills.length > 0 && (
              <>
                <h4>Soft</h4>
                <ul>
                  {softSkills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

     
        {hasAreasOfInterest && (
          <div className="sidebar-section interest">
            <h3>Areas of Interest</h3>
            <ul>
              {areasOfInterest.map((area, i) => (
                <li key={i}>{area}</li>
              ))}
            </ul>
          </div>
        )}

       
        {filteredLangs.length > 0 && (
          <div className="sidebar-section language">
            <h3>Languages</h3>
            <ul>
              {filteredLangs.map((lang, i) => (
                <li key={i}>{lang}</li>
              ))}
            </ul>
          </div>
        )}

    
        {filteredCerts.length > 0 && (
          <div className="sidebar-section certifications">
            <h3>Certifications</h3>
            <ul>
              {filteredCerts.map((cert, i) => (
                <li key={i}>{cert}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <main className="minimal-main">
        <header className="main-header">
          {personal.fullName && <h1>{personal.fullName}</h1>}
          {personal.jobTitle && <h2>{personal.jobTitle}</h2>}
          {personal.objective && <p className="summary">{personal.objective}</p>}
        </header>

      
        {filteredExperience.length > 0 && (
          <section className="main-section">
            <h3>Experience</h3>
            {filteredExperience.map((exp, i) => (
              <div key={i} className="exp-item">
                <div className="exp-header">
                  {exp.duration && <span className="exp-year">{exp.duration}</span>}
                  <div>
                    {exp.company && <strong>{exp.company}</strong>}
                    {exp.role && <p className="exp-role">{exp.role}</p>}
                  </div>
                </div>
                {exp.details && <p className="exp-desc">{exp.details}</p>}
              </div>
            ))}
          </section>
        )}

       
        {filteredInternships.length > 0 && (
          <section className="main-section">
            <h3>Internships</h3>
            {filteredInternships.map((intern, i) => (
              <div key={i} className="exp-item">
                <div className="exp-header">
                  {intern.duration && <span className="exp-year">{intern.duration}</span>}
                  <div>
                    {intern.company && <strong>{intern.company}</strong>}
                    {intern.role && <p className="exp-role">{intern.role}</p>}
                  </div>
                </div>
                {intern.details && <p className="exp-desc">{intern.details}</p>}
              </div>
            ))}
          </section>
        )}

 
        {filteredProjects.length > 0 && (
          <section className="main-section">
            <h3>Projects</h3>
            {filteredProjects.map((proj, i) => (
              <div key={i} className="project-item">
                {proj.title && <strong>{proj.title}</strong>}
                {proj.description && <p>{proj.description}</p>}
              </div>
            ))}
          </section>
        )}

        {achievements.length > 0 && (
          <section className="main-section">
            <h3>Achievements</h3>
            <ul>
              {achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        )}

     
        {extracurricularActivities.length > 0 && (
          <section className="main-section">
            <h3>Extracurricular Activities</h3>
            <ul>
              {extracurricularActivities.map((act, i) => (
                <li key={i}>{act}</li>
              ))}
            </ul>
          </section>
        )}

     
        {cellsAndClubs.length > 0 && (
          <section className="main-section">
            <h3>Cells & Clubs</h3>
            <ul>
              {cellsAndClubs.map((cell, i) => (
                <li key={i}>{cell}</li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
};

export default MinimalTemplate;
*/

/*=================================================*/

/*
import React from "react";
import "./MinimalTemplate.css";

const MinimalTemplate = ({
  resumeData,
  primaryColor = "#1b2c3d",
  isEditable = false,
  onEdit,
}) => {
  if (!resumeData) return null;

  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    achievements = [],
    extracurricularActivities = [],
    cellsAndClubs = [],
  } = resumeData;

  
  const updateField = (path, value) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length - 1; i++) {
      if (!ref[path[i]]) ref[path[i]] = {};
      ref = ref[path[i]];
    }
    ref[path[path.length - 1]] = value;
    onEdit(updated);
  };

  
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
    <div
      className="minimal-resume"
      style={{ "--accent-color": primaryColor }}
    >
     
      <aside className="minimal-sidebar">
        
        {personal.photo && (
          <div className="photo-wrapper">
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          </div>
        )}

       
        {hasContact && (
          <div className="sidebar-section contact">
            <h3>Contact</h3>
            {["phone", "email", "address", "linkedIn", "github"].map(
              (field) =>
                personal[field] && (
                  <p
                    key={field}
                    contentEditable={isEditable}
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateField(["personal", field], e.target.innerText)
                    }
                  >
                    <strong>{field}</strong>
                    <br />
                    {personal[field]}
                  </p>
                )
            )}
          </div>
        )}

       
        {filteredEducation.length > 0 && (
          <div className="sidebar-section education">
            <h3>Education</h3>
            {filteredEducation.map((edu, i) => (
              <div key={i}>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["education", i, "year"], e.target.innerText)
                  }
                >
                  {edu.year}
                </p>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["education", i, "degree"], e.target.innerText)
                  }
                >
                  {edu.degree}
                </p>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(
                      ["education", i, "institution"],
                      e.target.innerText
                    )
                  }
                >
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        )}

        
        {(technicalSkills.length > 0 || softSkills.length > 0) && (
          <div className="sidebar-section expertise">
            <h3>Skills</h3>

            {technicalSkills.length > 0 && (
              <>
                <h4>Technical</h4>
                <ul>
                  {technicalSkills.map((s, i) => (
                    <li
                      key={i}
                      contentEditable={isEditable}
                      suppressContentEditableWarning
                      onBlur={(e) =>
                        updateField(["technicalSkills", i], e.target.innerText)
                      }
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {softSkills.length > 0 && (
              <>
                <h4>Soft</h4>
                <ul>
                  {softSkills.map((s, i) => (
                    <li
                      key={i}
                      contentEditable={isEditable}
                      suppressContentEditableWarning
                      onBlur={(e) =>
                        updateField(["softSkills", i], e.target.innerText)
                      }
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        
        {areasOfInterest.length > 0 && (
          <div className="sidebar-section interest">
            <h3>Areas of Interest</h3>
            <ul>
              {areasOfInterest.map((a, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["areasOfInterest", i], e.target.innerText)
                  }
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}

       
        {filteredLangs.length > 0 && (
          <div className="sidebar-section language">
            <h3>Languages</h3>
            <ul>
              {filteredLangs.map((l, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["languages", i], e.target.innerText)
                  }
                >
                  {l}
                </li>
              ))}
            </ul>
          </div>
        )}

       
        {filteredCerts.length > 0 && (
          <div className="sidebar-section certifications">
            <h3>Certifications</h3>
            <ul>
              {filteredCerts.map((c, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["certifications", i], e.target.innerText)
                  }
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      
      <main className="minimal-main">
        <header className="main-header">
          <h1
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "fullName"], e.target.innerText)
            }
          >
            {personal.fullName}
          </h1>

          <h2
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "jobTitle"], e.target.innerText)
            }
          >
            {personal.jobTitle}
          </h2>

          <p
            className="summary"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "objective"], e.target.innerText)
            }
          >
            {personal.objective}
          </p>
        </header>

        
        {filteredExperience.length > 0 && (
          <section className="main-section">
            <h3>Experience</h3>
            {filteredExperience.map((exp, i) => (
              <div key={i} className="exp-item">
                <span
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["experience", i, "duration"], e.target.innerText)
                  }
                >
                  {exp.duration}
                </span>
                <strong
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["experience", i, "company"], e.target.innerText)
                  }
                >
                  {exp.company}
                </strong>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["experience", i, "role"], e.target.innerText)
                  }
                >
                  {exp.role}
                </p>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["experience", i, "details"], e.target.innerText)
                  }
                >
                  {exp.details}
                </p>
              </div>
            ))}
          </section>
        )}

        
        {filteredInternships.length > 0 && (
          <section className="main-section">
            <h3>Internships</h3>
            {filteredInternships.map((intern, i) => (
              <div key={i} className="exp-item">
                <span
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["internships", i, "duration"], e.target.innerText)
                  }
                >
                  {intern.duration}
                </span>
                <strong
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["internships", i, "company"], e.target.innerText)
                  }
                >
                  {intern.company}
                </strong>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["internships", i, "role"], e.target.innerText)
                  }
                >
                  {intern.role}
                </p>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["internships", i, "details"], e.target.innerText)
                  }
                >
                  {intern.details}
                </p>
              </div>
            ))}
          </section>
        )}

        
        {filteredProjects.length > 0 && (
          <section className="main-section">
            <h3>Projects</h3>
            {filteredProjects.map((proj, i) => (
              <div key={i}>
                <strong
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["projects", i, "title"], e.target.innerText)
                  }
                >
                  {proj.title}
                </strong>
                <p
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["projects", i, "description"], e.target.innerText)
                  }
                >
                  {proj.description}
                </p>
              </div>
            ))}
          </section>
        )}

       
        {achievements.length > 0 && (
          <section className="main-section">
            <h3>Achievements</h3>
            <ul>
              {achievements.map((a, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["achievements", i], e.target.innerText)
                  }
                >
                  {a}
                </li>
              ))}
            </ul>
          </section>
        )}

       
        {extracurricularActivities.length > 0 && (
          <section className="main-section">
            <h3>Extracurricular Activities</h3>
            <ul>
              {extracurricularActivities.map((a, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["extracurricularActivities", i], e.target.innerText)
                  }
                >
                  {a}
                </li>
              ))}
            </ul>
          </section>
        )}

       
        {cellsAndClubs.length > 0 && (
          <section className="main-section">
            <h3>Cells & Clubs</h3>
            <ul>
              {cellsAndClubs.map((c, i) => (
                <li
                  key={i}
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField(["cellsAndClubs", i], e.target.innerText)
                  }
                >
                  {c}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
};

export default MinimalTemplate;
*/

/* ==============================================*/

/*
import React from "react";
import "./MinimalTemplate.css";

const MinimalTemplate = ({
  resumeData,
  primaryColor = "#1b2c3d",
  isEditable = false,
  onEdit,
}) => {
  if (!resumeData) return null;

  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    achievements = [],
    extracurricularActivities = [],
    cellsAndClubs = [],
  } = resumeData;

  
  const updateField = (path, value) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length - 1; i++) {
      if (!ref[path[i]]) ref[path[i]] = {};
      ref = ref[path[i]];
    }
    ref[path[path.length - 1]] = value;
    onEdit(updated);
  };

  
  const addArrayItem = (path, emptyItem) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.push(emptyItem);
    onEdit(updated);
  };

  const removeArrayItem = (path, index) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.splice(index, 1);
    onEdit(updated);
  };

  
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
    <div className="minimal-resume" style={{ "--accent-color": primaryColor }}>
      
      <aside className="minimal-sidebar">
        
        {personal.photo && (
  <div className="photo-wrapper">
    <img
      src={personal.photo}
      alt="Profile"
      className="profile-photo"
    />

    {isEditable && (
      <div className="photo-actions">
       
        <label className="photo-btn">
          Change Photo    
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;

              const reader = new FileReader();
              reader.onloadend = () => {
                updateField(
                  ["personal", "photo"],
                  reader.result
                );
              };
              reader.readAsDataURL(file);
            }}
          />
        </label>

       
        <button
          className="photo-btn danger"
          onClick={() =>
            updateField(["personal", "photo"], "")
          }
        >
          Remove
        </button>
      </div>
    )}
  </div>
)}


{!personal.photo && isEditable && (
  <div className="photo-wrapper">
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
          reader.onloadend = () => {
            updateField(
              ["personal", "photo"],
              reader.result
            );
          };
          reader.readAsDataURL(file);
        }}
      />
    </label>
  </div>
)}


        {hasContact && (
          <div className="sidebar-section contact">
            <h3>Contact</h3>
            {["phone", "email", "address", "linkedIn", "github"].map(
              (field) =>
                personal[field] && (
                  <p
                    key={field}
                    contentEditable={isEditable}
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateField(["personal", field], e.target.innerText)
                    }
                  >
                    <strong>{field}</strong>
                    <br />
                    {personal[field]}
                  </p>
                )
            )}
          </div>
        )}

        <div className="sidebar-section education">
          <h3>Education</h3>
          {filteredEducation.map((edu, i) => (
            <div key={i}>
              <p contentEditable={isEditable}
                onBlur={(e)=>updateField(["education",i,"year"],e.target.innerText)}>
                {edu.year}
              </p>
              <p contentEditable={isEditable}
                onBlur={(e)=>updateField(["education",i,"degree"],e.target.innerText)}>
                {edu.degree}
              </p>
              <p contentEditable={isEditable}
                onBlur={(e)=>updateField(["education",i,"institution"],e.target.innerText)}>
                {edu.institution}
              </p>
              {isEditable && (
                <button onClick={()=>removeArrayItem(["education"],i)}>✕</button>
              )}
            </div>
          ))}
          {isEditable && (
            <button onClick={() =>
              addArrayItem(["education"], { year:"", degree:"", institution:"" })
            }>
              + Add Education
            </button>
          )}
        </div>

        
        <div className="sidebar-section expertise">
          <h3>Skills</h3>

          <h4>Technical</h4>
          <ul>
            {technicalSkills.map((s,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["technicalSkills",i],e.target.innerText)}>
                {s}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["technicalSkills"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["technicalSkills"],"New Skill")}>
              + Add Skill
            </button>
          )}

          <h4>Soft</h4>
          <ul>
            {softSkills.map((s,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["softSkills",i],e.target.innerText)}>
                {s}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["softSkills"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["softSkills"],"New Skill")}>
              + Add Skill
            </button>
          )}
        </div>

       
        <div className="sidebar-section interest">
          <h3>Areas of Interest</h3>
          <ul>
            {areasOfInterest.map((a,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["areasOfInterest",i],e.target.innerText)}>
                {a}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["areasOfInterest"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["areasOfInterest"],"New Interest")}>
              + Add Interest
            </button>
          )}
        </div>

        
        <div className="sidebar-section language">
         
{(isEditable || filteredLangs.length > 0) && (
  <div className="sidebar-section language">
    <h3>Languages</h3>
    <ul>
      {filteredLangs.map((l, i) => (
        <li
          key={i}
          contentEditable={isEditable}
          suppressContentEditableWarning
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
  </div>
)}

        </div>

       
        <div className="sidebar-section certifications">
          <h3>Certifications</h3>
          <ul>
            {filteredCerts.map((c,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["certifications",i],e.target.innerText)}>
                {c}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["certifications"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["certifications"],"New Certification")}>
              + Add Certification
            </button>
          )}
        </div>
      </aside>

      
      <main className="minimal-main">
        <header className="main-header">
          <h1 contentEditable={isEditable}
            onBlur={(e)=>updateField(["personal","fullName"],e.target.innerText)}>
            {personal.fullName}
          </h1>
          <h2 contentEditable={isEditable}
            onBlur={(e)=>updateField(["personal","jobTitle"],e.target.innerText)}>
            {personal.jobTitle}
          </h2>
          <p className="summary" contentEditable={isEditable}
            onBlur={(e)=>updateField(["personal","objective"],e.target.innerText)}>
            {personal.objective}
          </p>
        </header>

       
        {filteredExperience.length > 0 && (
          <section className="main-section">
            <h3>Experience</h3>
            {filteredExperience.map((exp,i)=>(
              <div key={i} className="exp-item">
                <span contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"duration"],e.target.innerText)}>
                  {exp.duration}
                </span>
                <strong contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"company"],e.target.innerText)}>
                  {exp.company}
                </strong>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"role"],e.target.innerText)}>
                  {exp.role}
                </p>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"details"],e.target.innerText)}>
                  {exp.details}
                </p>
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["experience"],i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["experience"],
                { company:"", role:"", duration:"", details:"" }
              )}>
                + Add Experience
              </button>
            )}
          </section>
        )}

        
        {filteredInternships.length > 0 && (
          <section className="main-section">
            <h3>Internships</h3>
            {filteredInternships.map((intern,i)=>(
              <div key={i} className="exp-item">
                <span contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"duration"],e.target.innerText)}>
                  {intern.duration}
                </span>
                <strong contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"company"],e.target.innerText)}>
                  {intern.company}
                </strong>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"role"],e.target.innerText)}>
                  {intern.role}
                </p>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"details"],e.target.innerText)}>
                  {intern.details}
                </p>
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["internships"],i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["internships"],
                { company:"", role:"", duration:"", details:"" }
              )}>
                + Add Internship
              </button>
            )}
          </section>
        )}

        
        {filteredProjects.length > 0 && (
          <section className="main-section">
            <h3>Projects</h3>
            {filteredProjects.map((proj,i)=>(
              <div key={i}>
                <strong contentEditable={isEditable}
                  onBlur={(e)=>updateField(["projects",i,"title"],e.target.innerText)}>
                  {proj.title}
                </strong>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["projects",i,"description"],e.target.innerText)}>
                  {proj.description}
                </p>
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["projects"],i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["projects"],
                { title:"", description:"" }
              )}>
                + Add Project
              </button>
            )}
          </section>
        )}

        
        {achievements.length > 0 && (
          <section className="main-section">
            <h3>Achievements</h3>
            <ul>
              {achievements.map((a,i)=>(
                <li key={i} contentEditable={isEditable}
                  onBlur={(e)=>updateField(["achievements",i],e.target.innerText)}>
                  {a}
                  {isEditable && (
                    <button onClick={()=>removeArrayItem(["achievements"],i)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={()=>addArrayItem(["achievements"],"New Achievement")}>
                + Add Achievement
              </button>
            )}
          </section>
        )}

       
        {extracurricularActivities.length > 0 && (
          <section className="main-section">
            <h3>Extracurricular Activities</h3>
            <ul>
              {extracurricularActivities.map((a,i)=>(
                <li key={i} contentEditable={isEditable}
                  onBlur={(e)=>updateField(["extracurricularActivities",i],e.target.innerText)}>
                  {a}
                  {isEditable && (
                    <button onClick={()=>removeArrayItem(["extracurricularActivities"],i)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["extracurricularActivities"],
                "New Activity"
              )}>
                + Add Activity
              </button>
            )}
          </section>
        )}

        
        {cellsAndClubs.length > 0 && (
          <section className="main-section">
            <h3>Cells & Clubs</h3>
            <ul>
              {cellsAndClubs.map((c,i)=>(
                <li key={i} contentEditable={isEditable}
                  onBlur={(e)=>updateField(["cellsAndClubs",i],e.target.innerText)}>
                  {c}
                  {isEditable && (
                    <button onClick={()=>removeArrayItem(["cellsAndClubs"],i)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={()=>addArrayItem(["cellsAndClubs"],"New Club")}>
                + Add Club
              </button>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default MinimalTemplate;
*/


import React from "react";
import "./MinimalTemplate.css";

const MinimalTemplate = ({
  resumeData,
  primaryColor = "#1b2c3d",
  isEditable = false,
  onEdit,
}) => {
  if (!resumeData) return null;

  const {
    personal = {},
    education = [],
    experience = [],
    internships = [],
    projects = [],
    certifications = [],
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    achievements = [],
    extracurricularActivities = [],
    cellsAndClubs = [],
  } = resumeData;

  /* ---------------- SAFE UPDATE ---------------- */
  const updateField = (path, value) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length - 1; i++) {
      if (!ref[path[i]]) ref[path[i]] = {};
      ref = ref[path[i]];
    }
    ref[path[path.length - 1]] = value;
    onEdit(updated);
  };

  /* ---------------- ADD / REMOVE HELPERS ---------------- */
  const addArrayItem = (path, emptyItem) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.push(emptyItem);
    onEdit(updated);
  };

  const removeArrayItem = (path, index) => {
    if (!onEdit) return;
    const updated = structuredClone(resumeData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.splice(index, 1);
    onEdit(updated);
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
    <div className="minimal-resume" style={{ "--accent-color": primaryColor }}>
      {/* ================= SIDEBAR ================= */}
      <aside className="minimal-sidebar">
        {/*{personal.photo && (
          <div className="photo-wrapper">
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          </div>
        )}*/}
        {personal.photo && (
  <div className="photo-wrapper">
    <img
      src={personal.photo}
      alt="Profile"
      className="profile-photo"
    />

    {isEditable && (
      <div className="photo-actions">
        {/* CHANGE PHOTO */}
        <label className="photo-btn">
          Change Photo    
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;

              const reader = new FileReader();
              reader.onloadend = () => {
                updateField(
                  ["personal", "photo"],
                  reader.result
                );
              };
              reader.readAsDataURL(file);
            }}
          />
        </label>

        {/* REMOVE PHOTO */}
        <button
          className="photo-btn danger"
          onClick={() =>
            updateField(["personal", "photo"], "")
          }
        >
          Remove
        </button>
      </div>
    )}
  </div>
)}

{/* SHOW ADD PHOTO IF NONE EXISTS (EDIT MODE ONLY) */}
{!personal.photo && isEditable && (
  <div className="photo-wrapper">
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
          reader.onloadend = () => {
            updateField(
              ["personal", "photo"],
              reader.result
            );
          };
          reader.readAsDataURL(file);
        }}
      />
    </label>
  </div>
)}


        {hasContact && (
          <div className="sidebar-section contact">
            <h3>Contact</h3>
            {["phone", "email", "address", "linkedIn", "github"].map(
              (field) =>
                personal[field] && (
                  <p
                    key={field}
                    contentEditable={isEditable}
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateField(["personal", field], e.target.innerText)
                    }
                  >
                    <strong>{field}</strong>
                    <br />
                    {personal[field]}
                  </p>
                )
            )}
          </div>
        )}

        {/* EDUCATION */}
        <div className="sidebar-section education">
          <h3>Education</h3>
          {filteredEducation.map((edu, i) => (
            <div key={i}>
              <p contentEditable={isEditable}
                onBlur={(e)=>updateField(["education",i,"year"],e.target.innerText)}>
                {edu.year}
              </p>
              <p contentEditable={isEditable}
                onBlur={(e)=>updateField(["education",i,"degree"],e.target.innerText)}>
                {edu.degree}
              </p>
              <p contentEditable={isEditable}
                onBlur={(e)=>updateField(["education",i,"institution"],e.target.innerText)}>
                {edu.institution}
              </p>
              {isEditable && (
                <button onClick={()=>removeArrayItem(["education"],i)}>✕</button>
              )}
            </div>
          ))}
          {isEditable && (
            <button onClick={() =>
              addArrayItem(["education"], { year:"", degree:"", institution:"" })
            }>
              + Add Education
            </button>
          )}
        </div>

        {/* SKILLS */}
        <div className="sidebar-section expertise">
          <h3>Skills</h3>

          <h4>Technical</h4>
          <ul>
            {technicalSkills.map((s,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["technicalSkills",i],e.target.innerText)}>
                {s}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["technicalSkills"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["technicalSkills"],"New Skill")}>
              + Add Skill
            </button>
          )}

          <h4>Soft</h4>
          <ul>
            {softSkills.map((s,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["softSkills",i],e.target.innerText)}>
                {s}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["softSkills"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["softSkills"],"New Skill")}>
              + Add Skill
            </button>
          )}
        </div>

        {/* AREAS OF INTEREST */}
        <div className="sidebar-section interest">
          <h3>Areas of Interest</h3>
          <ul>
            {areasOfInterest.map((a,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["areasOfInterest",i],e.target.innerText)}>
                {a}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["areasOfInterest"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["areasOfInterest"],"New Interest")}>
              + Add Interest
            </button>
          )}
        </div>

        
        <div className="sidebar-section language">
          {/* LANGUAGES */}
{(isEditable || filteredLangs.length > 0) && (
  <div className="sidebar-section language">
    <h3>Languages</h3>
    <ul>
      {filteredLangs.map((l, i) => (
        <li
          key={i}
          contentEditable={isEditable}
          suppressContentEditableWarning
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
  </div>
)}

        </div>

        {/* CERTIFICATIONS */}
        <div className="sidebar-section certifications">
          <h3>Certifications</h3>
          <ul>
            {filteredCerts.map((c,i)=>(
              <li key={i} contentEditable={isEditable}
                onBlur={(e)=>updateField(["certifications",i],e.target.innerText)}>
                {c}
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["certifications"],i)}>✕</button>
                )}
              </li>
            ))}
          </ul>
          {isEditable && (
            <button onClick={()=>addArrayItem(["certifications"],"New Certification")}>
              + Add Certification
            </button>
          )}
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="minimal-main">
        <header className="main-header">
          <h1 contentEditable={isEditable}
            onBlur={(e)=>updateField(["personal","fullName"],e.target.innerText)}>
            {personal.fullName}
          </h1>
          <h2 contentEditable={isEditable}
            onBlur={(e)=>updateField(["personal","jobTitle"],e.target.innerText)}>
            {personal.jobTitle}
          </h2>
          <p className="summary" contentEditable={isEditable}
            onBlur={(e)=>updateField(["personal","objective"],e.target.innerText)}>
            {personal.objective}
          </p>
        </header>

        {/* EXPERIENCE */}
        {filteredExperience.length > 0 && (
          <section className="main-section">
            <h3>Experience</h3>
            {filteredExperience.map((exp,i)=>(
              <div key={i} className="exp-item">
                <span contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"duration"],e.target.innerText)}>
                  {exp.duration}
                </span>
                <strong contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"company"],e.target.innerText)}>
                  {exp.company}
                </strong>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"role"],e.target.innerText)}>
                  {exp.role}
                </p>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["experience",i,"details"],e.target.innerText)}>
                  {exp.details}
                </p>
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["experience"],i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["experience"],
                { company:"", role:"", duration:"", details:"" }
              )}>
                + Add Experience
              </button>
            )}
          </section>
        )}

        {/* INTERNSHIPS */}
        {filteredInternships.length > 0 && (
          <section className="main-section">
            <h3>Internships</h3>
            {filteredInternships.map((intern,i)=>(
              <div key={i} className="exp-item">
                <span contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"duration"],e.target.innerText)}>
                  {intern.duration}
                </span>
                <strong contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"company"],e.target.innerText)}>
                  {intern.company}
                </strong>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"role"],e.target.innerText)}>
                  {intern.role}
                </p>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["internships",i,"details"],e.target.innerText)}>
                  {intern.details}
                </p>
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["internships"],i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["internships"],
                { company:"", role:"", duration:"", details:"" }
              )}>
                + Add Internship
              </button>
            )}
          </section>
        )}

        {/* PROJECTS */}
        {filteredProjects.length > 0 && (
          <section className="main-section">
            <h3>Projects</h3>
            {filteredProjects.map((proj,i)=>(
              <div key={i}>
                <strong contentEditable={isEditable}
                  onBlur={(e)=>updateField(["projects",i,"title"],e.target.innerText)}>
                  {proj.title}
                </strong>
                <p contentEditable={isEditable}
                  onBlur={(e)=>updateField(["projects",i,"description"],e.target.innerText)}>
                  {proj.description}
                </p>
                {isEditable && (
                  <button onClick={()=>removeArrayItem(["projects"],i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["projects"],
                { title:"", description:"" }
              )}>
                + Add Project
              </button>
            )}
          </section>
        )}

        {/* ACHIEVEMENTS */}
        {achievements.length > 0 && (
          <section className="main-section">
            <h3>Achievements</h3>
            <ul>
              {achievements.map((a,i)=>(
                <li key={i} contentEditable={isEditable}
                  onBlur={(e)=>updateField(["achievements",i],e.target.innerText)}>
                  {a}
                  {isEditable && (
                    <button onClick={()=>removeArrayItem(["achievements"],i)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={()=>addArrayItem(["achievements"],"New Achievement")}>
                + Add Achievement
              </button>
            )}
          </section>
        )}

        {/* EXTRACURRICULAR */}
        {extracurricularActivities.length > 0 && (
          <section className="main-section">
            <h3>Extracurricular Activities</h3>
            <ul>
              {extracurricularActivities.map((a,i)=>(
                <li key={i} contentEditable={isEditable}
                  onBlur={(e)=>updateField(["extracurricularActivities",i],e.target.innerText)}>
                  {a}
                  {isEditable && (
                    <button onClick={()=>removeArrayItem(["extracurricularActivities"],i)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={()=>addArrayItem(
                ["extracurricularActivities"],
                "New Activity"
              )}>
                + Add Activity
              </button>
            )}
          </section>
        )}

        {/* CELLS & CLUBS */}
        {cellsAndClubs.length > 0 && (
          <section className="main-section">
            <h3>Cells & Clubs</h3>
            <ul>
              {cellsAndClubs.map((c,i)=>(
                <li key={i} contentEditable={isEditable}
                  onBlur={(e)=>updateField(["cellsAndClubs",i],e.target.innerText)}>
                  {c}
                  {isEditable && (
                    <button onClick={()=>removeArrayItem(["cellsAndClubs"],i)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
            {isEditable && (
              <button onClick={()=>addArrayItem(["cellsAndClubs"],"New Club")}>
                + Add Club
              </button>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default MinimalTemplate;

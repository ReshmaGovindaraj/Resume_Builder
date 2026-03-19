/*
import React, { useLayoutEffect, useRef, useState } from "react";
import "./ModernTemplate.css";

const ModernTemplate = ({ resumeData = {}, primaryColor = "#2b4f81" }) => {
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
    cellsAndClubs = [],
    extracurricularActivities = [],
  } = resumeData;

  // Build list of sections (order matters)
  const buildSections = () => {
    const sections = [];

    if (personal.objective) {
      sections.push({
        id: "about",
        title: "About Me",
        node: <p className="section-text">{personal.objective}</p>,
      });
    }

    if (achievements && achievements.length) {
      sections.push({
        id: "achievements",
        title: "Achievements",
        node: (
          <ul className="section-list">
            {achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        ),
      });
    }

    if (extracurricularActivities && extracurricularActivities.length) {
      sections.push({
        id: "extracurricular",
        title: "Extracurricular Activities",
        node: (
          <ul className="section-list">
            {extracurricularActivities.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        ),
      });
    }

    if (education && education.length) {
      sections.push({
        id: "education",
        title: "Education",
        node: (
          <div className="education-list">
            {education.map((edu, i) => (
              <div className="edu-item" key={i}>
                <div className="edu-header">
                  <strong>{edu.degree}</strong>
                  <span>{edu.year}</span>
                </div>
                {edu.institution && <div className="edu-sub">{edu.institution}</div>}
                {edu.details && <div className="edu-desc">{edu.details}</div>}
              </div>
            ))}
          </div>
        ),
      });
    }

    if (experience && experience.length) {
      sections.push({
        id: "experience",
        title: "Experience",
        node: (
          <div className="exp-list">
            {experience.map((exp, i) => (
              <div className="exp-item" key={i}>
                <div className="exp-header">
                  <strong>{exp.role}</strong>
                  <span>{exp.duration || exp.year}</span>
                </div>
                {exp.company && <div className="exp-sub">{exp.company}</div>}
                {exp.details && <div className="exp-desc">{exp.details}</div>}
              </div>
            ))}
          </div>
        ),
      });
    }

    if (internships && internships.length) {
      sections.push({
        id: "internships",
        title: "Internships",
        node: (
          <div className="intern-list">
            {internships.map((it, i) => (
              <div className="intern-item" key={i}>
                <div className="intern-header">
                  <strong>{it.role}</strong>
                  <span>{it.duration}</span>
                </div>
                {it.company && <div className="intern-sub">{it.company}</div>}
                {it.details && <div className="intern-desc">{it.details}</div>}
              </div>
            ))}
          </div>
        ),
      });
    }
    if (certifications && certifications.length) {
  sections.push({
    id: "certifications",
    title: "Certifications",
    node: (
      <ul className="section-list">
        {certifications.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    ),
  });
}


    if (projects && projects.length) {
      sections.push({
        id: "projects",
        title: "Projects",
        node: (
          <div className="proj-list">
            {projects.map((p, i) => (
              <div className="proj-item" key={i}>
                <strong>{p.title}</strong>
                {p.description && <div className="proj-desc">{p.description}</div>}
              </div>
            ))}
          </div>
        ),
      });
    }

    return sections;
  };

  const sections = buildSections();

  // Refs + state
  const measureRef = useRef(null);
  const [pages, setPages] = useState(null);

  // Sidebar markup (repeated per page)
  const Sidebar = () => (
    <aside className="modern-sidebar" aria-hidden={false}>
      <div className="modern-profile">
        {personal.photo ? (
          <img src={personal.photo} alt="Profile" className="modern-photo" />
        ) : (
          <div className="modern-photo modern-photo-placeholder" />
        )}
        {personal.fullName && (
          <h1 className="modern-name" style={{ color: primaryColor }}>
            {personal.fullName}
          </h1>
        )}
        {personal.title && <div className="modern-title">{personal.title}</div>}
      </div>

      {(personal.phone || personal.email || personal.linkedIn || personal.github || personal.website) && (
        <div className="modern-section">
          <h3 className="sec-title">Contact</h3>
          {personal.phone && <div className="contact-line">{personal.phone}</div>}
          {personal.email && <div className="contact-line">{personal.email}</div>}
          {personal.linkedIn && <div className="contact-line">{personal.linkedIn}</div>}
          {personal.github && <div className="contact-line">{personal.github}</div>}
          {personal.website && <div className="contact-line">{personal.website}</div>}
        </div>
      )}

      {technicalSkills && technicalSkills.length > 0 && (
        <div className="modern-section">
          <h3 className="sec-title">Technical Skills</h3>
          <ul className="side-list">{technicalSkills.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}

      {softSkills && softSkills.length > 0 && (
        <div className="modern-section">
          <h3 className="sec-title">Soft Skills</h3>
          <ul className="side-list">{softSkills.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}

      {areasOfInterest && areasOfInterest.length > 0 && (
        <div className="modern-section">
          <h3 className="sec-title">Areas of Interest</h3>
          <ul className="side-list">{areasOfInterest.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}



      {languages && languages.length > 0 && (
        <div className="modern-section">
          <h3 className="sec-title">Languages</h3>
          <ul className="side-list">{languages.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}

      {cellsAndClubs && cellsAndClubs.length > 0 && (
        <div className="modern-section">
          <h3 className="sec-title">Cells & Clubs</h3>
          <ul className="side-list">{cellsAndClubs.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}
    </aside>
  );

  // Measurement + pagination
  useLayoutEffect(() => {
    // If there are no sections, just render a single empty page
    if (!sections || sections.length === 0) {
      setPages([sections]);
      return;
    }

    // Ensure measurement ref exists in DOM
    const measureRoot = measureRef.current;
    if (!measureRoot) {
      // render single page fallback
      setPages([sections]);
      return;
    }

    const measureMain = measureRoot.querySelector(".measure-main");
    if (!measureMain) {
      setPages([sections]);
      return;
    }

    // available height in main column (use clientHeight)
    const availableMainHeight = measureMain.clientHeight;

    // collect section elements and their heights
    const sectionEls = Array.from(measureRoot.querySelectorAll(".measure-section"));
    const sectionHeights = sectionEls.map((el) => {
      const style = window.getComputedStyle(el);
      const marginBottom = parseFloat(style.marginBottom || 0);
      return Math.ceil(el.getBoundingClientRect().height + marginBottom);
    });

    // pack sections into pages
    const pagesArr = [];
    let currentPage = [];
    let acc = 0;

    for (let i = 0; i < sections.length; i++) {
      const h = sectionHeights[i] || 0;

      // If current page empty, always put the section (even if larger than page)
      if (currentPage.length === 0) {
        currentPage.push(sections[i]);
        acc = h;
        continue;
      }

      if (acc + h <= availableMainHeight) {
        // fits in current page
        currentPage.push(sections[i]);
        acc += h;
      } else {
        // push current page and start new one with this section
        pagesArr.push(currentPage);
        currentPage = [sections[i]];
        acc = h;
      }
    }

    if (currentPage.length > 0) pagesArr.push(currentPage);

    setPages(pagesArr);
    // rerun when resumeData changes
  }, [resumeData, sections.length, primaryColor]);

  // Render measurement container (offscreen) until pages computed
  if (!pages) {
    return (
      <>
        <div
          ref={measureRef}
          className="measure-page"
          style={{ position: "absolute", left: "-99999px", top: 0, visibility: "hidden" }}
        >
          <div className="modern-resume page-measure" style={{ "--accent-color": primaryColor }}>
            <Sidebar />
            <div className="measure-main">
              {sections.map((sec, i) => (
                <div className="measure-section" key={sec.id || i} style={{ marginBottom: "12px" }}>
                  <h2 className="measure-title">{sec.title}</h2>
                  <div className="measure-content">{sec.node}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div style={{ minHeight: 20 }} />
      </>
    );
  }

  
  return (
    <div className="resume-pages" style={{ "--accent-color": primaryColor }}>
      {pages.map((pageSections, pageIndex) => (
        <div className="modern-resume page" key={pageIndex}>
          <Sidebar />
          <main className="modern-main" aria-label={`Resume page ${pageIndex + 1}`}>
            {pageSections.map((sec, sIdx) => (
              <section className="modern-block" key={sec.id || sIdx}>
                <h2 className="block-title">{sec.title}</h2>
                <div className="block-content">{sec.node}</div>
              </section>
            ))}
          </main>
        </div>
      ))}
    </div>
  );
};

export default ModernTemplate;
*/


import React, { useEffect, useState } from "react";
import "./ModernTemplate.css";

const ModernTemplate = ({
  resumeData = {},
  primaryColor = "#2b4f81",
  isEditable = false,
  onEdit,
}) => {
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
    languages = [],
    technicalSkills = [],
    softSkills = [],
    areasOfInterest = [],
    achievements = [],
    cellsAndClubs = [],
    extracurricularActivities = [],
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

  const addArrayItem = (path, value) => {
    const updated = structuredClone(localData);
    let ref = updated;
    for (let i = 0; i < path.length; i++) ref = ref[path[i]];
    ref.push(value);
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

  /* ---------------- GENERIC LIST RENDER ---------------- */
  const renderList = (title, list, key) =>
    (isEditable || list.length > 0) && (
      <section className="modern-block">
        <h2 className="block-title">{title}</h2>
        <ul className="section-list">
          {list.map((item, i) => (
            <li
              key={i}
              contentEditable={isEditable}
              suppressContentEditableWarning
              onBlur={(e) => updateField([key, i], e.target.innerText)}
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
    );

  return (
    <div className="modern-resume page" style={{ "--accent-color": primaryColor }}>
      {/* ================= SIDEBAR ================= */}
      <aside className="modern-sidebar">
        <div className="modern-profile">
          {/*{personal.photo ? (
            <img src={personal.photo} alt="Profile" className="modern-photo" />
          ) : isEditable ? (
            <label className="photo-btn">
              Add Photo
              <input
                type="file"
                hidden
                accept="image/*"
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
          ) : null}*/}

          {personal.photo ? (
  <>
    <img src={personal.photo} alt="Profile" className="modern-photo" />
    {isEditable && (
      <div style={{ marginTop: "8px" }}>
        <label style={{ cursor: "pointer", marginRight: "8px" }}>
          Change Photo
          <input
            type="file"
            hidden
            accept="image/*"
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
          type="button"
          onClick={() => updateField(["personal", "photo"], "")}
        >
          Remove Photo
        </button>
      </div>
    )}
  </>
) : isEditable ? (
  <label className="photo-btn">
    Add Photo
    <input
      type="file"
      hidden
      accept="image/*"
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
) : null}


          <h1
            className="modern-name"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "fullName"], e.target.innerText)
            }
          >
            {personal.fullName}
          </h1>

          <div
            className="modern-title"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) =>
              updateField(["personal", "jobTitle"], e.target.innerText)
            }
          >
            {personal.jobTitle}
          </div>
        </div>
        
        {/* ================= CONTACT INFO ================= */}
{(isEditable ||
  personal.phone ||
  personal.email ||
  personal.address ||
  personal.linkedIn ||
  personal.github) && (
  <section className="modern-contact">
    <h2 className="block-title">Contact</h2>
    {["phone", "email", "address", "linkedIn", "github"].map((field) =>
      isEditable || personal[field] ? (
        <p key={field} contentEditable={isEditable}
           suppressContentEditableWarning
           onBlur={(e) => updateField(["personal", field], e.target.innerText)}>
          {personal[field] || `Enter ${field}`}
        </p>
      ) : null
    )}
  </section>
)}


        {renderList("Technical Skills", technicalSkills, "technicalSkills")}
        {renderList("Soft Skills", softSkills, "softSkills")}
        {renderList("Areas of Interest", areasOfInterest, "areasOfInterest")}
        {renderList("Languages", languages, "languages")}
        {renderList("Cells & Clubs", cellsAndClubs, "cellsAndClubs")}
        {renderList("Certifications", certifications, "certifications")}
      </aside>

      {/* ================= MAIN ================= */}
      <main className="modern-main">
        {(isEditable || personal.objective) && (
          <section className="modern-block">
            <h2 className="block-title">About Me</h2>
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
          <section className="modern-block">
            <h2 className="block-title">Education</h2>
            {education.map((edu, i) => (
              <div key={i} className="edu-item">
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["education", i, "year"], e.target.innerText)}>
                  {edu.year}
                </p>
                <strong contentEditable={isEditable}
                        onBlur={(e) => updateField(["education", i, "degree"], e.target.innerText)}>
                  {edu.degree}
                </strong>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["education", i, "institution"], e.target.innerText)}>
                  {edu.institution}
                </p>
                {isEditable && (
                  <button onClick={() => removeArrayItem(["education"], i)}>✕</button>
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

        {/* EXPERIENCE */}
        {(isEditable || experience.length > 0) && (
          <section className="modern-block">
            <h2 className="block-title">Experience</h2>
            {experience.map((exp, i) => (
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
                {isEditable && (
                  <button onClick={() => removeArrayItem(["experience"], i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button
                onClick={() =>
                  addArrayItem(["experience"], {
                    company: "",
                    role: "",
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
          <section className="modern-block">
            <h2 className="block-title">Internships</h2>
            {internships.map((it, i) => (
              <div key={i}>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["internships", i, "duration"], e.target.innerText)}>
                  {it.duration}
                </p>
                <strong contentEditable={isEditable}
                        onBlur={(e) => updateField(["internships", i, "company"], e.target.innerText)}>
                  {it.company}
                </strong>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["internships", i, "role"], e.target.innerText)}>
                  {it.role}
                </p>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["internships", i, "details"], e.target.innerText)}>
                  {it.details}
                </p>
                {isEditable && (
                  <button onClick={() => removeArrayItem(["internships"], i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button
                onClick={() =>
                  addArrayItem(["internships"], {
                    company: "",
                    role: "",
                    duration: "",
                    details: "",
                  })
                }
              >
                + Add Internship
              </button>
            )}
          </section>
        )}

        {/* PROJECTS */}
        {(isEditable || projects.length > 0) && (
          <section className="modern-block">
            <h2 className="block-title">Projects</h2>
            {projects.map((p, i) => (
              <div key={i}>
                <strong contentEditable={isEditable}
                        onBlur={(e) => updateField(["projects", i, "title"], e.target.innerText)}>
                  {p.title}
                </strong>
                <p contentEditable={isEditable}
                   onBlur={(e) => updateField(["projects", i, "description"], e.target.innerText)}>
                  {p.description}
                </p>
                {isEditable && (
                  <button onClick={() => removeArrayItem(["projects"], i)}>✕</button>
                )}
              </div>
            ))}
            {isEditable && (
              <button
                onClick={() =>
                  addArrayItem(["projects"], { title: "", description: "" })
                }
              >
                + Add Project
              </button>
            )}
          </section>
        )}

        {renderList("Achievements", achievements, "achievements")}
        {renderList(
          "Extracurricular Activities",
          extracurricularActivities,
          "extracurricularActivities"
        )}
        {/*{renderList("Certifications", certifications, "certifications")}*/}
      </main>
    </div>
  );
};

export default ModernTemplate;

// src/templates/ClassicTemplate.jsx
/*import React from "react";
import "./TemplateStyles.css";

const ClassicTemplate = ({ resumeData }) => {
  if (!resumeData) return <p>Loading...</p>;

  const { personal, skills, projects, education, experience, certifications } = resumeData;

  return (
    <div className="resume-container">
      <div className="resume-header">
        <h1>{personal?.fullName || "Full Name"}</h1>
        <p>{personal?.email}</p>
        <p>{personal?.phone}</p>
      </div>

      <div className="resume-section">
        <h3>Objective</h3>
        <p>{personal?.objective}</p>
      </div>

      <div className="resume-section">
        <h3>Skills</h3>
        <ul>
          {skills?.map((skill, idx) => (
            <li key={idx}>{skill}</li>
          ))}
        </ul>
      </div>

      <div className="resume-section">
        <h3>Projects</h3>
        {projects?.map((proj, idx) => (
          <div key={idx}>
            <strong>{proj.title}</strong>
            <p>{proj.description}</p>
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h3>Education</h3>
        {education?.map((edu, idx) => (
          <div key={idx}>
            <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h3>Experience</h3>
        {experience?.map((exp, idx) => (
          <div key={idx}>
            <strong>{exp.role}</strong> - {exp.company} ({exp.duration})
            <p>{exp.details}</p>
          </div>
        ))}
      </div>

      <div className="resume-section">
        <h3>Certifications</h3>
        <ul>
          {certifications?.map((cert, idx) => (
            <li key={idx}>{cert}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ClassicTemplate;
*/
//--------------------------------------------

/*
import React from "react";
import "./ClassicTemplate.css";
import ReactMarkdown from "react-markdown";
import removeMarkdown from "remove-markdown";

const ClassicTemplate = ({ resumeData }) => {
  if (!resumeData) return <p>Loading...</p>;

  const {
    personal = {},
    skills = [],
    projects = [],
    educations = [],
    experience = [],
    certifications = [],
    languages = [],
    jobDescription = "",
  } = resumeData;

  return (
    <div className="resume-wrapper">
      {/* Header */
      /*<header className="resume-header">
        <h1 className="resume-name">{personal.fullName || "Your Name"}</h1>
        <div className="contact-info">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
        </div>
      </header>*/

      {/* Summary */}
      /*{personal.objective && (
        <section className="resume-section">
          <h2>Profile</h2>
          <p>{personal.objective}</p>
        </section>
      )}*/

      {/* Job Description or Summary */}
       /*{jobDescription && (
        <section className="resume-section">
          <h2>About Me</h2>
          <p>{removeMarkdown(jobDescription)}</p>
        </section>
      )}
      {personal.objective && (
  <section className="resume-section">
    <h2>About Me</h2>
    <p>{removeMarkdown(personal.objective)}</p>
  </section>
)}*/


       {/* ===== SKILLS (User-entered only) ===== */}
      /*{skills.length > 0 && (
        <section className="resume-section">
          <h2>Skills</h2>
          <ul className="skills-list">
            {skills.map((skill, index) => (
              <li key={index}>{removeMarkdown(skill)}</li>
            ))}
          </ul>
        </section>
      )}*/


      {/* Projects */}
      /*{projects.length > 0 && (
        <section className="resume-section">
          <h2>Projects</h2>
          {projects.map((proj, i) => (
            <div key={i} className="project-item">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
            </div>
          ))}
        </section>
      )}*/

      {/* Education */}
      /*{educations.length > 0 && (
        <section className="resume-section">
          <h2>Education</h2>
          {educations.map((edu, i) => (
            <p key={i}>
              <strong>{edu.institute || edu.institution}</strong> — {edu.year}
            </p>
          ))}
        </section>
      )}*/

      {/* Experience */}
      /*<section className="resume-section">
        <h2>Experience</h2>
        {experience.length > 0 ? (
          experience.map((exp, i) => (
            <div key={i} className="experience-item">
              <strong>{exp.company}</strong> | {exp.role}
              <span className="date">{exp.from} - {exp.to}</span>
              <p>{exp.description}</p>
            </div>
          ))
        ) : (
          <p><em>Fresher</em></p>
        )}
      </section>*/




      {/* Certifications */}
      /*{certifications.length > 0 && (
        <section className="resume-section">
          <h2>Certifications</h2>
          <ul>
            {certifications.map((c, i) => <li key={i}>{c.title || c}</li>)}
          </ul>
        </section>
      )}
*/
      {/* Languages */}
      /*{languages.length > 0 && (
        <section className="resume-section">
          <h2>Languages</h2>
          <ul>
            {languages.map((lang, i) => <li key={i}>{lang}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;

*/

// src/templates/ClassicTemplate.jsx
// src/templates/ClassicTemplate.jsx
import React from "react";
import "./ClassicTemplate.css";

const ClassicTemplate = ({ resumeData }) => {
  const {
    personal,
    jobDescription,
    education,
    skills,
    projects,
    internships,
    experience,
    certifications,
    languages
  } = resumeData;

  return (
    <div className="resume-wrapper">
      {/* Header */}
      <header className="resume-header">
        <h1 className="resume-name">{personal?.fullName || "Your Name"}</h1>
        <p className="contact-info">
          {personal?.email} | {personal?.phone}
        </p>
      </header>

      {/* Objective */}
      {(personal?.enhancedObjective || personal?.objective) && (
        <section className="resume-section">
          <h2>Objective</h2>
          <p>{personal.enhancedObjective || personal.objective}</p>
        </section>
      )}

      {/* Education */}
{education?.length > 0 && (
  <section className="resume-section">
    <h2>Education</h2>
    {education.map((edu, index) => (
      <p key={index}>{edu.degree} - {edu.institution} ({edu.year})</p>
    ))}
  </section>
)}



      {/* Skills */}
      {skills?.length > 0 && (
        <section className="resume-section">
          <h2>Skills</h2>
          <ul className="skills-list">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Projects */}
      {projects?.length > 0 && (
        <section className="resume-section">
          <h2>Projects</h2>
          {projects.map((project, index) => (
            <div className="project-item" key={index}>
              <strong>{project.title}</strong>
              <p>{project.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Internships */}
      {internships?.length > 0 && (
        <section className="resume-section">
          <h2>Internships</h2>
          {internships.map((intern, index) => (
            <p key={index}>
              <strong>{intern.company}</strong> - {intern.role}
            </p>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience?.length > 0 && (
  <section className="resume-section">
    <h2>Experience</h2>
    {experience.map((exp, index) => (
      <p key={index}>
        <strong>{exp.company || "Fresher"}</strong> - {exp.role} ({exp.duration})
      </p>
    ))}
  </section>
)}


      {/* Certifications */}
      {certifications?.length > 0 && (
        <section className="resume-section">
          <h2>Certifications</h2>
          {certifications.map((cert, index) => (
            <p key={index}>{cert.name}</p>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages?.length > 0 && (
        <section className="resume-section">
          <h2>Languages</h2>
          <p>{languages.join(", ")}</p>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;

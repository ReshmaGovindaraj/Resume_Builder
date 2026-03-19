import React from "react";
import { useLocation } from "react-router-dom";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
//import "./PreviewPage.css";



const PreviewPage = () => {
  const location = useLocation();
  const { resumeData } = location.state || {};
  const template = location.pathname.split("/").pop();

  const handleDownloadPDF = async () => {
  const element = document.getElementById("resume-preview");
  const canvas = await html2canvas(element, { scale: 2 }); // better quality
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save("Resume.pdf");
};


  if (!resumeData)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No data available</p>;

  return (
    <div className="preview-page">
      <div id="resume-preview" className={`resume-template ${template}`}>
        <h1>{resumeData.personalInfo.fullName}</h1>
        <div className="contact-info">
          <p>{resumeData.personalInfo.email} | {resumeData.personalInfo.phone}</p>
          <p>{resumeData.personalInfo.address}</p>
        </div>
        
        {resumeData.personalInfo.linkedin && (
          <p className="social-link">LinkedIn: <a href={resumeData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer">{resumeData.personalInfo.linkedin}</a></p>
        )}
        {resumeData.personalInfo.github && (
          <p className="social-link">GitHub: <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer">{resumeData.personalInfo.github}</a></p>
        )}

        {resumeData.personalInfo.summary && (
          <>
            <h2>Professional Summary</h2>
            <p className="summary">{resumeData.personalInfo.summary}</p>
          </>
        )}

        {resumeData.skills && resumeData.skills.length > 0 && (
          <>
            <h2>Skills</h2>
            <ul className="skills-list">
              {resumeData.skills.map((skill, i) => <li key={i}>{skill}</li>)}
            </ul>
          </>
        )}

        {resumeData.experience && resumeData.experience.length > 0 && (
          <>
            <h2>Professional Experience</h2>
            <div className="experience-section">
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="experience-item">
                  <div className="experience-header">
                    <strong>{exp.role}</strong> at {exp.company}
                  </div>
                  <div className="experience-duration">
                    {exp.startDate} - {exp.endDate}
                  </div>
                  <p className="experience-description">{exp.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {resumeData.education && resumeData.education.length > 0 && (
          <>
            <h2>Education</h2>
            <div className="education-section">
              {resumeData.education.map((edu, i) => (
                <div key={i} className="education-item">
                  <strong>{edu.degree}</strong> in {edu.field}
                  <p>{edu.school}</p>
                  <p>{edu.startYear} - {edu.endYear}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {resumeData.internships && resumeData.internships.length > 0 && (
          <>
            <h2>Internships</h2>
            <div className="internships-section">
              {resumeData.internships.map((internship, i) => (
                <div key={i} className="internship-item">
                  <div className="internship-header">
                    <strong>{internship.role}</strong> at {internship.company}
                  </div>
                  <div className="internship-duration">
                    {internship.startDate} - {internship.endDate}
                  </div>
                  <p className="internship-description">{internship.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {resumeData.projects && resumeData.projects.length > 0 && (
          <>
            <h2>Projects</h2>
            <div className="projects-section">
              {resumeData.projects.map((project, i) => (
                <div key={i} className="project-item">
                  <strong>{project.title}</strong>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                      View Project
                    </a>
                  )}
                  <p className="project-description">{project.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {resumeData.certificates && resumeData.certificates.length > 0 && (
          <>
            <h2>Certifications</h2>
            <ul className="certificates-list">
              {resumeData.certificates.map((cert, i) => (
                <li key={i}>{cert}</li>
              ))}
            </ul>
          </>
        )}

        {resumeData.languages && resumeData.languages.length > 0 && (
          <>
            <h2>Languages</h2>
            <ul className="languages-list">
              {resumeData.languages.map((lang, i) => (
                <li key={i}>{lang}</li>
              ))}
            </ul>
          </>
        )}

        {resumeData.languages && resumeData.languages.length > 0 && (
          <>
            <h2>Languages</h2>
            <ul>
              {resumeData.languages.map((lang, i) => (
                <li key={i}>{lang}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      <button className="download-btn" onClick={handleDownloadPDF}>
        Download as PDF
      </button>
    </div>
  );
};

export default PreviewPage;

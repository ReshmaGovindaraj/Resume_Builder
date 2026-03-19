import React, { useState, useEffect } from "react";
import "./CreateResumePage.css";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CreateResumePage = () => {
  const navigate = useNavigate();

  // -------------------- STATES --------------------
  const [personal, setPersonal] = useState({
    fullName: "",
    email: "",
    phone: "",
    objective: "",
    linkedIn: "",
    github: "",
    photo: "",
  });

  const [jobDescription, setJobDescription] = useState("");

  // Skills and other array fields initialized empty
  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [areasOfInterest, setAreasOfInterest] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [cellsAndClubs, setCellsAndClubs] = useState([]);
  const [extracurricularActivities, setExtracurricularActivities] = useState([]);
  const [projects, setProjects] = useState([{ title: "", description: "" }]);
  const [education, setEducation] = useState([{ degree: "", institution: "", year: "" }]);
  const [experience, setExperience] = useState([{ role: "", company: "", duration: "", details: "" }]);
  const [internships, setInternships] = useState([{ company: "", role: "", duration: "", details: "" }]);
  const [certifications, setCertifications] = useState([]);
  const [languages, setLanguages] = useState([]);

  // System states
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [optimizing, setOptimizing] = useState(false);

  // Popup
  const [showPopup, setShowPopup] = useState(false);
  const [optimizedData, setOptimizedData] = useState(null);
  const [popupMessage, setPopupMessage] = useState("");

  // Load user email from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.email) {
      setPersonal(prev => ({ ...prev, email: storedUser.email }));
    }
  }, []);

  // -------------------- HANDLERS --------------------
  const handlePersonalChange = (e) => {
    setPersonal({ ...personal, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (setter, index, field, value) => {
    setter(prev => {
      const arr = [...prev];
      arr[index][field] = value;
      return arr;
    });
  };

  const handleSimpleArrayChange = (setter, index, value) => {
    setter(prev => {
      const arr = [...prev];
      arr[index] = value;
      return arr;
    });
  };

  const addField = (setter, defaultValue) =>
    setter(prev => [...prev, defaultValue]);

  const removeField = (setter, index) =>
    setter(prev => prev.filter((_, i) => i !== index));

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setPersonal(prev => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  // -------------------- CLEAN EMPTY ARRAYS --------------------
  const cleanArray = (arr) => arr.filter(item => item && item.trim() !== "");

  // -------------------- SUBMIT --------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (!personal.fullName || !personal.email) {
        setMessage("⚠️ Please fill in your Full Name and Email.");
        setLoading(false);
        return;
      }

      const finalPersonal = {
        ...personal,
        objective: optimizedData?.objective || personal.objective,
      };

      const payload = {
        email: personal.email,
        personal: finalPersonal,
        jobDescription,
        technicalSkills: cleanArray(technicalSkills),
        softSkills: cleanArray(softSkills),
        areasOfInterest: cleanArray(areasOfInterest),
        achievements: cleanArray(achievements),
        cellsAndClubs: cleanArray(cellsAndClubs),
        extracurricularActivities: cleanArray(extracurricularActivities),
        projects,
        education,
        experience,
        internships,
        certifications: cleanArray(certifications),
        languages: cleanArray(languages),
      };

      const res = await fetch("http://localhost:5000/api/resumes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Resume saved successfully!");
        setTimeout(() => navigate("/templates"), 800);
      } else {
        setMessage(data.message || "❌ Failed to save resume.");
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Server error.");
    } finally {
      setLoading(false);
    }
  };

  // -------------------- AI OPTIMIZE --------------------
  const handleOptimize = async () => {
    setOptimizing(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: personal.email,
          personal: { objective: personal.objective },
          jobDescription,
          skills: cleanArray(technicalSkills),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const improvedObjective = data.optimization?.objective || personal.objective;
        setPersonal(prev => ({ ...prev, objective: improvedObjective }));
        setOptimizedData({ objective: improvedObjective });
        setPopupMessage("✨ Resume optimized successfully!");
        setShowPopup(true);
      } else {
        setMessage("⚠️ Optimization failed.");
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ AI Service unavailable.");
    } finally {
      setOptimizing(false);
    }
  };

  // -------------------- RENDER --------------------
  return (
    <>
      <Header />
      <div className="create-resume-container">
        <form className="create-resume-card" onSubmit={handleSubmit}>
          <h2>Create Your Resume</h2>
          {message && (
            <p className={message.includes("successfully") ? "success-message" : "error-message"}>
              {message}
            </p>
          )}

          {/* ------------------ PERSONAL INFO ------------------ */}
          <div className="section">
            <h3>Personal Information</h3>
            <div className="form-group">
              <label>Full Name *</label>
              <input name="fullName" value={personal.fullName} onChange={handlePersonalChange} required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input name="email" type="email" value={personal.email} onChange={handlePersonalChange} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={personal.phone} onChange={handlePersonalChange} />
            </div>
            <div className="form-group">
              <label>LinkedIn</label>
              <input name="linkedIn" value={personal.linkedIn} onChange={handlePersonalChange} />
            </div>
            <div className="form-group">
              <label>GitHub</label>
              <input name="github" value={personal.github} onChange={handlePersonalChange} />
            </div>
            <div className="form-group">
              <label>Upload Photo</label>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} />
              {personal.photo && <img src={personal.photo} alt="preview" style={{ width: "100px", borderRadius: "10px", marginTop: "10px" }} />}
            </div>
            <div className="form-group">
              <label>Objective</label>
              <textarea name="objective" value={personal.objective} onChange={handlePersonalChange} />
            </div>
          </div>

          {/* ------------------ JOB DESCRIPTION ------------------ */}
          {/*<div className="section">
            <h3>Job Description</h3>
            <textarea value={jobDescription} onChange={e => setJobDescription(e.target.value)} />
          </div>*/}
          <div className="section">
  <h3>Job Description</h3>
  <div className="form-group">
    <textarea 
      value={jobDescription} 
      onChange={e => setJobDescription(e.target.value)} 
      placeholder="Paste the job description here..."
    />
  </div>
</div>


          {/* ------------------ ARRAY FIELDS ------------------ */}
          {[
            { title: "Technical Skills", state: technicalSkills, setter: setTechnicalSkills },
            { title: "Soft Skills", state: softSkills, setter: setSoftSkills },
            { title: "Areas of Interest", state: areasOfInterest, setter: setAreasOfInterest },
            { title: "Achievements", state: achievements, setter: setAchievements },
            { title: "Cells & Clubs", state: cellsAndClubs, setter: setCellsAndClubs },
            { title: "Extracurricular Activities", state: extracurricularActivities, setter: setExtracurricularActivities },
            { title: "Certifications", state: certifications, setter: setCertifications },
            { title: "Languages", state: languages, setter: setLanguages },
          ].map((field, idx) => (
            <div className="section" key={idx}>
              <h3>{field.title}</h3>
              {field.state.map((item, i) => (
                <div key={i} className="form-group">
                  <input value={item} onChange={e => handleSimpleArrayChange(field.setter, i, e.target.value)} />
                  <button type="button" onClick={() => removeField(field.setter, i)}>Remove</button>
                </div>
              ))}
              <button type="button" className="add-more-btn" onClick={() => addField(field.setter, "")}>Add {field.title.slice(0, -1)}</button>
            </div>
          ))}

          {/* ------------------ PROJECTS ------------------ */}
          <div className="section">
            <h3>Projects</h3>
            {projects.map((item, idx) => (
              <div key={idx} className="multi-field-block">
                <div className="form-group">
                  <label>Project Title</label>
                  <input value={item.title} onChange={e => handleArrayChange(setProjects, idx, "title", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea value={item.description} onChange={e => handleArrayChange(setProjects, idx, "description", e.target.value)} />
                </div>
                {projects.length > 1 && <button type="button" onClick={() => removeField(setProjects, idx)}>Remove</button>}
              </div>
            ))}
            <button type="button" className="add-more-btn" onClick={() => addField(setProjects, { title: "", description: "" })}>Add Project</button>
          </div>

          {/* ------------------ EDUCATION ------------------ */}
          <div className="section">
            <h3>Education</h3>
            {education.map((item, idx) => (
              <div key={idx} className="multi-field-block">
                <div className="form-group">
                  <label>Degree</label>
                  <input value={item.degree} onChange={e => handleArrayChange(setEducation, idx, "degree", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Institution</label>
                  <input value={item.institution} onChange={e => handleArrayChange(setEducation, idx, "institution", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input value={item.year} onChange={e => handleArrayChange(setEducation, idx, "year", e.target.value)} />
                </div>
                {education.length > 1 && <button type="button" onClick={() => removeField(setEducation, idx)}>Remove</button>}
              </div>
            ))}
            <button type="button" className="add-more-btn" onClick={() => addField(setEducation, { degree: "", institution: "", year: "" })}>Add Education</button>
          </div>

          {/* ------------------ EXPERIENCE ------------------ */}
          <div className="section">
            <h3>Experience</h3>
            {experience.map((item, idx) => (
              <div key={idx} className="multi-field-block">
                <div className="form-group">
                  <label>Role</label>
                  <input value={item.role} onChange={e => handleArrayChange(setExperience, idx, "role", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input value={item.company} onChange={e => handleArrayChange(setExperience, idx, "company", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input value={item.duration} onChange={e => handleArrayChange(setExperience, idx, "duration", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Details</label>
                  <textarea value={item.details} onChange={e => handleArrayChange(setExperience, idx, "details", e.target.value)} />
                </div>
                {experience.length > 1 && <button type="button" onClick={() => removeField(setExperience, idx)}>Remove</button>}
              </div>
            ))}
            <button type="button" className="add-more-btn" onClick={() => addField(setExperience, { role: "", company: "", duration: "", details: "" })}>Add Experience</button>
          </div>

          {/* ------------------ INTERNSHIPS ------------------ */}
          <div className="section">
            <h3>Internships</h3>
            {internships.map((item, idx) => (
              <div key={idx} className="multi-field-block">
                <div className="form-group">
                  <label>Company</label>
                  <input value={item.company} onChange={e => handleArrayChange(setInternships, idx, "company", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <input value={item.role} onChange={e => handleArrayChange(setInternships, idx, "role", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input value={item.duration} onChange={e => handleArrayChange(setInternships, idx, "duration", e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Details</label>
                  <textarea value={item.details} onChange={e => handleArrayChange(setInternships, idx, "details", e.target.value)} />
                </div>
                {internships.length > 1 && <button type="button" onClick={() => removeField(setInternships, idx)}>Remove</button>}
              </div>
            ))}
            <button type="button" className="add-more-btn" onClick={() => addField(setInternships, { company: "", role: "", duration: "", details: "" })}>Add Internship</button>
          </div>

          {/* ------------------ SUBMIT & OPTIMIZE ------------------ */}
          <div className="button-group">
            <button type="submit" disabled={loading}>{loading ? "Processing..." : "Submit Resume"}</button>
            <button type="button" className="optimize-btn" disabled={optimizing} onClick={handleOptimize}>{optimizing ? "Optimizing..." : "✨ Optimize with AI"}</button>
          </div>
        </form>
      </div>

      {/* ------------------ POPUP ------------------ */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <p>{popupMessage}</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CreateResumePage;

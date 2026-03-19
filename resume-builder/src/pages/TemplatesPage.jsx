/*
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import ModernTemplate from "../templates/ModernTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";
import ProfessionalTemplate from "../templates/ProfessionalTemplate";
import SimpleTemplate from "../templates/SimpleTemplate";
import GradientTemplate from "../templates/GradientTemplate";

import "./TemplatePage.css";

const TemplatesPage = () => {
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [error, setError] = useState(null);

  // NEW COLOR CONTROLS
  const [primaryColor, setPrimaryColor] = useState("#2b4f81");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#000000");
  
  // Multi-page preview state
  const contentRef = useRef(null);
  const [pageCount, setPageCount] = useState(1);

  const templates = [
    {
      id: "modern-edge",
      name: "Modern Edge",
      component: ModernTemplate,
      image: "/templates/modern.webp",
      defaultColor: "#2b4f81",
    },
    {
      id: "minimal-focus",
      name: "Minimal Focus",
      component: MinimalTemplate,
      image: "/templates/minimal.webp",
      defaultColor: "#1b2c3d",
    },
    {
      id: "professional-slate",
      name: "Professional Slate",
      component: ProfessionalTemplate,
      image: "/templates/professional.png",
      defaultColor: "#3b2e41",
    },
    {
      id: "simple",
      name: "Simple",
      component: SimpleTemplate,
      image: "/templates/simple.png",
      defaultColor: "#2563eb",
    },
    {
      id: "creative-gradient",
      name: "Creative Gradient",
      component: GradientTemplate,
      image: "/templates/gradient.jpg",
      defaultColor: "#0f766e",
    },
  ];

  const cleanResume = (obj) => {
    if (!obj) return {};

    const cleaned = { ...obj };

    const sections = [
      "education",
      "experience",
      "skills",
      "projects",
      "languages",
      "certifications",
      "internships",
    ];

    cleaned.personal = cleaned.personal || {};

    Object.keys(cleaned.personal).forEach((k) => {
      if (!cleaned.personal[k]) delete cleaned.personal[k];
    });

    sections.forEach((section) => {
      if (Array.isArray(cleaned[section])) {
        cleaned[section] = cleaned[section].filter((item) => {
          if (typeof item === "string") return item.trim() !== "";
          if (typeof item === "object")
            return Object.values(item).some((v) => v && v !== "");
          return false;
        });
      }
    });

    return cleaned;
  };

  useEffect(() => {
    const fetchResumeData = async () => {
      try {
        setLoading(true);
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (!savedUser?.email) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          `http://localhost:5000/api/resume/${savedUser.email}`
        );

        if (!response.ok) throw new Error("Failed to fetch resume data.");

        const data = await response.json();
        const resumeObj = data?.resume || data;

        setResumeData(cleanResume(resumeObj));

        if (resumeObj.analysis?.atsScore !== undefined) {
          setAnalysis(formatAnalysis(resumeObj.analysis));
        }
      } catch (err) {
        console.error("❌ Resume fetch error:", err);
        setError("Unable to load resume data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchResumeData();
  }, [navigate]);

  const formatAnalysis = (rawAnalysis = {}) => ({
    atsScore:
      typeof rawAnalysis.atsScore === "number"
        ? Math.min(Math.max(Math.round(rawAnalysis.atsScore), 0), 100)
        : null,
    skillGaps:
      rawAnalysis.skillGaps ||
      rawAnalysis.skillGap?.missingSkills ||
      [],
    recommendations:
      rawAnalysis.recommendations ||
      rawAnalysis.skillGap?.recommendations ||
      (Array.isArray(rawAnalysis.suggestions)
        ? rawAnalysis.suggestions.join(" ")
        : ""),
    interviewQuestions: Array.isArray(rawAnalysis.interviewQuestions)
      ? rawAnalysis.interviewQuestions.slice(0, 20)
      : [],
  });

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (!resumeData?.personal?.email) return;
      if (analysis) return;

      try {
        setAnalysisLoading(true);

        const response = await fetch(
          `http://localhost:5000/api/analysis/${resumeData.personal.email}`
        );

        if (!response.ok) {
          // If rate limit error, try to get existing analysis from resume data
          if (response.status === 429) {
            console.warn("⚠️ Rate limit reached, checking for existing analysis");
            if (resumeData.analysis) {
              setAnalysis(formatAnalysis(resumeData.analysis));
              setError("Analysis rate limit reached. Showing cached results. Please try again later.");
            } else {
              throw new Error("Rate limit reached. Please try again later.");
            }
            return;
          }
          throw new Error("Failed to analyze resume.");
        }
        
        const data = await response.json();
        
        // Check if there's a warning in the response
        if (data.warning) {
          setError(data.warning);
        }
        
        setAnalysis(formatAnalysis(data));
      } catch (err) {
        console.error("❌ Error analyzing resume:", err);
        // Only set error if we don't already have analysis data
        if (!analysis && !resumeData?.analysis) {
          setError(err.message || "Unable to analyze resume. Please try again later.");
        } else if (resumeData?.analysis) {
          // Use existing analysis from resume data
          setAnalysis(formatAnalysis(resumeData.analysis));
          setError("Using cached analysis. New analysis unavailable due to rate limits.");
        }
      } finally {
        setAnalysisLoading(false);
      }
    };

    fetchAnalysis();
  }, [resumeData, analysis]);

  const hydratedResume = useMemo(() => {
    if (!resumeData) return null;

    return {
      ...resumeData,
      personal: {
        ...resumeData.personal,
        objective:
          resumeData.optimizedData?.objective ||
          resumeData.personal?.objective ||
          "",
      },
      skills:
        resumeData.optimizedData?.skills?.length
          ? resumeData.optimizedData.skills
          : resumeData.skills || [],
    };
  }, [resumeData]);

  // Calculate page count based on content height
  useEffect(() => {
    if (!showPreview || !contentRef.current) {
      setPageCount(1);
      return;
    }

    const calculatePages = () => {
      const content = contentRef.current;
      if (!content) return;

      // A4 dimensions: 210mm x 297mm (full page, no margins)
      const pageHeightMM = 297; // A4 height
      
      // Convert mm to pixels (assuming 96 DPI: 1mm ≈ 3.7795px)
      const mmToPx = 3.7795;
      const pageHeightPx = pageHeightMM * mmToPx; // Full page height
      
      const contentHeight = content.scrollHeight;
      const pages = Math.max(1, Math.ceil(contentHeight / pageHeightPx));
      setPageCount(pages);
    };

    // Calculate after a short delay to ensure content is rendered
    const timeoutId = setTimeout(calculatePages, 100);
    
    // Also recalculate on window resize
    window.addEventListener('resize', calculatePages);
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', calculatePages);
    };
  }, [showPreview, hydratedResume, selectedTemplate]);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setPrimaryColor(template.defaultColor);
    setShowPreview(true);
    setShowDownloadOptions(false);
  };

  const handleConfirm = () => setShowDownloadOptions(true);

  const handleDownloadPDF = async () => {
    const pagesContainer = document.getElementById("resume-preview");
    if (!pagesContainer) {
      console.error("Resume preview element not found");
      return;
    }

    try {
      const savedUser = JSON.parse(localStorage.getItem("user"));
      if (!savedUser?.email) {
        alert("User not found. Please login again.");
        return;
      }

      // Create PDF with proper margins
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 14; // 14mm margin on all sides (matches padding)
      const contentWidth = pageWidth - (margin * 2);
      const contentHeight = pageHeight - (margin * 2);

      // Get all visible page elements from the preview
      const pageElements = pagesContainer.querySelectorAll('.a4-resume-page');
      
      if (pageElements.length === 0) {
        console.error("No resume pages found");
        return;
      }

      // Get the scale wrapper to check for CSS scaling
      const scaleWrapper = pagesContainer.closest('.a4-scale-wrapper');
      const computedScale = scaleWrapper ? window.getComputedStyle(scaleWrapper).transform : null;
      
      // Temporarily remove scaling for accurate capture at actual size
      const originalTransform = scaleWrapper ? scaleWrapper.style.transform : '';
      if (scaleWrapper) {
        scaleWrapper.style.transform = 'scale(1)';
        // Wait for scale removal to take effect
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      // Capture each visible page individually to preserve exact layout
      for (let i = 0; i < pageElements.length; i++) {
        if (i > 0) {
          pdf.addPage();
        }

        const pageElement = pageElements[i];
        
        // Temporarily hide other pages to ensure clean capture
        pageElements.forEach((el, idx) => {
          if (idx !== i) {
            el.style.visibility = 'hidden';
            el.style.position = 'absolute';
            el.style.left = '-9999px';
          } else {
            el.style.visibility = 'visible';
            el.style.position = 'relative';
            el.style.left = 'auto';
          }
        });
        
        // Scroll the current page into view to ensure it's fully rendered
        pageElement.scrollIntoView({ behavior: 'instant', block: 'nearest' });
        
        // Wait for rendering to ensure everything is properly displayed
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Capture the entire page element at its natural size
        // The page element is 210mm x 297mm, html2canvas will capture it at that size
        const canvas = await html2canvas(pageElement, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: null,
          allowTaint: false,
          removeContainer: false,
          imageTimeout: 15000,
        });

        const imgData = canvas.toDataURL("image/png", 1.0);
        const imgProps = pdf.getImageProperties(imgData);
        
        // Calculate the aspect ratio of the captured image
        const imgAspectRatio = imgProps.width / imgProps.height;
        const a4AspectRatio = pageWidth / pageHeight; // 210/297 ≈ 0.707
        
        // Check if aspect ratios match (within small tolerance for rounding)
        const aspectRatioMatch = Math.abs(imgAspectRatio - a4AspectRatio) < 0.005;
        
        let finalWidth, finalHeight;
        
        if (aspectRatioMatch) {
          // Aspect ratios match - use exact A4 dimensions (no compression)
          finalWidth = pageWidth;   // 210mm
          finalHeight = pageHeight; // 297mm
        } else {
          // Aspect ratios don't match exactly - maintain image aspect ratio
          // Fit to page width first
          finalWidth = pageWidth;
          finalHeight = (imgProps.height * finalWidth) / imgProps.width;
          
          // If height exceeds page, fit to height instead
          if (finalHeight > pageHeight) {
            finalHeight = pageHeight;
            finalWidth = (imgProps.width * finalHeight) / imgProps.height;
          }
        }
        
        // Position to fill from top-left (no centering if dimensions match)
        const xPos = finalWidth < pageWidth ? (pageWidth - finalWidth) / 2 : 0;
        const yPos = finalHeight < pageHeight ? (pageHeight - finalHeight) / 2 : 0;
        
        // Add image to PDF - fills entire page without compression
        pdf.addImage(
          imgData,
          "PNG",
          xPos,
          yPos,
          finalWidth,
          finalHeight,
          undefined,
          "FAST"
        );
      }

      // Restore visibility of all pages
      pageElements.forEach((el) => {
        el.style.visibility = 'visible';
        el.style.position = 'relative';
        el.style.left = 'auto';
      });

      // Restore original transform
      if (scaleWrapper) {
        scaleWrapper.style.transform = originalTransform;
      }

      const fileName = `Resume_${selectedTemplate?.name || "Template"}.pdf`;
      pdf.save(fileName);

      // Track download in database
      try {
        await fetch("http://localhost:5000/api/downloads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: savedUser.email,
            templateId: selectedTemplate?.id || selectedTemplate?.name || "Unknown",
            templateName: selectedTemplate?.name || "Unknown",
          }),
        });
      } catch (downloadError) {
        console.error("Failed to track download:", downloadError);
        // Don't block the download if tracking fails
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };


  const renderTemplate = () => {
    if (!selectedTemplate) return null;
    if (!hydratedResume) return null;

    const Template = selectedTemplate.component;

    return (
      <Template
        resumeData={hydratedResume}
        primaryColor={primaryColor}
        bgColor={bgColor}
        textColor={textColor}
      />
    );
  };

  return (
    <>
      <Header />
      <div className="templates-container">
        <h2>Select a Resume Template</h2>

        {loading && <p>Fetching your resume data...</p>}
        {error && <p>{error}</p>}

        <div className="templates-grid">
          {templates.map((t) => (
            <div key={t.id} className="template-card">
              <img src={t.image} alt={t.name} />
              <h3>{t.name}</h3>
              <button onClick={() => handleTemplateSelect(t)}>Preview</button>
            </div>
          ))}
        </div>

        
        <div className="analysis-results">
          <h2>📊 Resume Analysis</h2>

          {analysisLoading && <p>Evaluating resume...</p>}

          {!analysisLoading && analysis && (
            <div className="analysis-grid">
              <div className="analysis-card">
                <h3>ATS Score</h3>
                <div className="ats-score-wrapper">
                  <div
                    className="ats-circle"
                    style={{
                      "--rotation": `${(analysis.atsScore / 100) * 180 + 180}deg`,
                    }}
                  >
                    {analysis.atsScore !== null ? `${analysis.atsScore}%` : "N/A"}
                  </div>
                </div>
              </div>

              <div className="analysis-card">
                <h3>Skill Gaps</h3>
                {analysis.skillGaps.length ? (
                  analysis.skillGaps.map((gap, i) => (
                    <span key={i} className="skill-tag">{gap}</span>
                  ))
                ) : (
                  <p>No major gaps 🎉</p>
                )}
              </div>

              <div className="analysis-card">
                <h3>Recommendations</h3>
                <div className="recommend-box">
                  {analysis.recommendations || "No additional suggestions."}
                </div>
              </div>

              <div className="analysis-card interview-wide">
                <h3>Possible Interview Questions</h3>
                {analysis.interviewQuestions.length ? (
                  <ol className="questions-list">
                    {analysis.interviewQuestions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ol>
                ) : (
                  <p>No interview questions available.</p>
                )}
              </div>
            </div>
          )}
        </div>

        
        {showPreview && selectedTemplate && (
          <div className="preview-modal" onClick={() => setShowPreview(false)}>
            <div className="preview-box" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedTemplate.name} Template Preview</h2>

              
              <div className="a4-preview-container">
                <div className="resume-scroll-wrapper">
                  <div className="a4-scale-wrapper">
                    <div className="resume-pages-container" id="resume-preview">
                      {loading ? (
                        <div className="a4-resume-page">
                          <p>Loading...</p>
                        </div>
                      ) : (
                        <>
                          
                          <div 
                            ref={contentRef}
                            className="resume-content-measure"
                          >
                            {renderTemplate()}
                          </div>
                          
                          
                          {Array.from({ length: pageCount }, (_, index) => {
                            
                            const pageHeightMM = 297; // Full A4 height
                            const mmToPx = 3.7795;
                            const pageHeightPx = pageHeightMM * mmToPx; // Full page height in pixels
                            const yOffset = -(index * pageHeightPx);
                            
                            return (
                              <div 
                                key={index}
                                className="a4-resume-page"
                                data-page={index + 1}
                              >
                                <div 
                                  className="resume-page-viewport"
                                  style={{ 
                                    height: `${pageHeightPx}px`,
                                    overflow: 'hidden',
                                    position: 'relative',
                                    width: '210mm'
                                  }}
                                >
                                  <div 
                                    className="resume-content-positioned"
                                    style={{ 
                                      transform: `translateY(${yOffset}px)`,
                                      width: '210mm',
                                      padding: '0',
                                      boxSizing: 'border-box'
                                    }}
                                  >
                                    {renderTemplate()}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>


              {!showDownloadOptions ? (
                <div className="preview-buttons">
                  <button onClick={handleConfirm}>Use This Template</button>
                  <button onClick={() => setShowPreview(false)}>Cancel</button>
                </div>
              ) : (
                <div className="download-section">
                  <h4>Download As:</h4>
                  <button onClick={handleDownloadPDF}>PDF</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default TemplatesPage;
*/
/* =====================================================================================*/

/*
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import ModernTemplate from "../templates/ModernTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";
import ProfessionalTemplate from "../templates/ProfessionalTemplate";
import SimpleTemplate from "../templates/SimpleTemplate";
import GradientTemplate from "../templates/GradientTemplate";

import "./TemplatePage.css";

const TemplatesPage = () => {
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [error, setError] = useState(null);

  // NEW COLOR CONTROLS
  const [primaryColor, setPrimaryColor] = useState("#2b4f81");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#000000");
  
  // Multi-page preview state
  const contentRef = useRef(null);
  const [pageCount, setPageCount] = useState(1);

  const templates = [
    {
      id: "modern-edge",
      name: "Modern Edge",
      component: ModernTemplate,
      image: "/templates/modern.webp",
      defaultColor: "#2b4f81",
    },
    {
      id: "minimal-focus",
      name: "Minimal Focus",
      component: MinimalTemplate,
      image: "/templates/minimal.webp",
      defaultColor: "#1b2c3d",
    },
    {
      id: "professional-slate",
      name: "Professional Slate",
      component: ProfessionalTemplate,
      image: "/templates/professional.png",
      defaultColor: "#3b2e41",
    },
    {
      id: "simple",
      name: "Simple",
      component: SimpleTemplate,
      image: "/templates/simple.png",
      defaultColor: "#2563eb",
    },
    {
      id: "creative-gradient",
      name: "Creative Gradient",
      component: GradientTemplate,
      image: "/templates/gradient.jpg",
      defaultColor: "#0f766e",
    },
  ];

  const cleanResume = (obj) => {
    if (!obj) return {};

    const cleaned = { ...obj };

    const sections = [
      "education",
      "experience",
      "skills",
      "projects",
      "languages",
      "certifications",
      "internships",
    ];

    cleaned.personal = cleaned.personal || {};

    Object.keys(cleaned.personal).forEach((k) => {
      if (!cleaned.personal[k]) delete cleaned.personal[k];
    });

    sections.forEach((section) => {
      if (Array.isArray(cleaned[section])) {
        cleaned[section] = cleaned[section].filter((item) => {
          if (typeof item === "string") return item.trim() !== "";
          if (typeof item === "object")
            return Object.values(item).some((v) => v && v !== "");
          return false;
        });
      }
    });

    return cleaned;
  };

  useEffect(() => {
    const fetchResumeData = async () => {
      try {
        setLoading(true);
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (!savedUser?.email) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          `http://localhost:5000/api/resume/${savedUser.email}`
        );

        if (!response.ok) throw new Error("Failed to fetch resume data.");

        const data = await response.json();
        const resumeObj = data?.resume || data;

        setResumeData(cleanResume(resumeObj));

        if (resumeObj.analysis?.atsScore !== undefined) {
          setAnalysis(formatAnalysis(resumeObj.analysis));
        }
      } catch (err) {
        console.error("❌ Resume fetch error:", err);
        setError("Unable to load resume data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchResumeData();
  }, [navigate]);

  const formatAnalysis = (rawAnalysis = {}) => ({
    atsScore:
      typeof rawAnalysis.atsScore === "number"
        ? Math.min(Math.max(Math.round(rawAnalysis.atsScore), 0), 100)
        : null,
    skillGaps:
      rawAnalysis.skillGaps ||
      rawAnalysis.skillGap?.missingSkills ||
      [],
    recommendations:
      rawAnalysis.recommendations ||
      rawAnalysis.skillGap?.recommendations ||
      (Array.isArray(rawAnalysis.suggestions)
        ? rawAnalysis.suggestions.join(" ")
        : ""),
    interviewQuestions: Array.isArray(rawAnalysis.interviewQuestions)
      ? rawAnalysis.interviewQuestions.slice(0, 20)
      : [],
  });

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (!resumeData?.personal?.email) return;
      if (analysis) return;

      try {
        setAnalysisLoading(true);

        const response = await fetch(
          `http://localhost:5000/api/analysis/${resumeData.personal.email}`
        );

        if (!response.ok) {
          // If rate limit error, try to get existing analysis from resume data
          if (response.status === 429) {
            console.warn("⚠️ Rate limit reached, checking for existing analysis");
            if (resumeData.analysis) {
              setAnalysis(formatAnalysis(resumeData.analysis));
              setError("Analysis rate limit reached. Showing cached results. Please try again later.");
            } else {
              throw new Error("Rate limit reached. Please try again later.");
            }
            return;
          }
          throw new Error("Failed to analyze resume.");
        }
        
        const data = await response.json();
        
        // Check if there's a warning in the response
        if (data.warning) {
          setError(data.warning);
        }
        
        setAnalysis(formatAnalysis(data));
      } catch (err) {
        console.error("❌ Error analyzing resume:", err);
        // Only set error if we don't already have analysis data
        if (!analysis && !resumeData?.analysis) {
          setError(err.message || "Unable to analyze resume. Please try again later.");
        } else if (resumeData?.analysis) {
          // Use existing analysis from resume data
          setAnalysis(formatAnalysis(resumeData.analysis));
          setError("Using cached analysis. New analysis unavailable due to rate limits.");
        }
      } finally {
        setAnalysisLoading(false);
      }
    };

    fetchAnalysis();
  }, [resumeData, analysis]);

  const hydratedResume = useMemo(() => {
    if (!resumeData) return null;

    return {
      ...resumeData,
      personal: {
        ...resumeData.personal,
        objective:
          resumeData.optimizedData?.objective ||
          resumeData.personal?.objective ||
          "",
      },
      skills:
        resumeData.optimizedData?.skills?.length
          ? resumeData.optimizedData.skills
          : resumeData.skills || [],
    };
  }, [resumeData]);

  // Calculate page count based on content height
  useEffect(() => {
    if (!showPreview || !contentRef.current) {
      setPageCount(1);
      return;
    }

    const calculatePages = () => {
      const content = contentRef.current;
      if (!content) return;

      // A4 dimensions: 210mm x 297mm (full page, no margins)
      const pageHeightMM = 297; // A4 height
      
      // Convert mm to pixels (assuming 96 DPI: 1mm ≈ 3.7795px)
      const mmToPx = 3.7795;
      const pageHeightPx = pageHeightMM * mmToPx; // Full page height
      
      const contentHeight = content.scrollHeight;
      const pages = Math.max(1, Math.ceil(contentHeight / pageHeightPx));
      setPageCount(pages);
    };

    // Calculate after a short delay to ensure content is rendered
    const timeoutId = setTimeout(calculatePages, 100);
    
    // Also recalculate on window resize
    window.addEventListener('resize', calculatePages);
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', calculatePages);
    };
  }, [showPreview, hydratedResume, selectedTemplate]);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setPrimaryColor(template.defaultColor);
    setShowPreview(true);
    setShowDownloadOptions(false);
  };

  const handleConfirm = () => setShowDownloadOptions(true);

  const handleDownloadPDF = async () => {
    const pagesContainer = document.getElementById("resume-preview");
    if (!pagesContainer) {
      console.error("Resume preview element not found");
      return;
    }

    try {
      const savedUser = JSON.parse(localStorage.getItem("user"));
      if (!savedUser?.email) {
        alert("User not found. Please login again.");
        return;
      }

      // Create PDF with proper margins
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 14; // 14mm margin on all sides (matches padding)
      const contentWidth = pageWidth - (margin * 2);
      const contentHeight = pageHeight - (margin * 2);

      // Get all visible page elements from the preview
      const pageElements = pagesContainer.querySelectorAll('.a4-resume-page');
      
      if (pageElements.length === 0) {
        console.error("No resume pages found");
        return;
      }

      // Get the scale wrapper to check for CSS scaling
      const scaleWrapper = pagesContainer.closest('.a4-scale-wrapper');
      const computedScale = scaleWrapper ? window.getComputedStyle(scaleWrapper).transform : null;
      
      // Temporarily remove scaling for accurate capture at actual size
      const originalTransform = scaleWrapper ? scaleWrapper.style.transform : '';
      if (scaleWrapper) {
        scaleWrapper.style.transform = 'scale(1)';
        // Wait for scale removal to take effect
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      // Capture each visible page individually to preserve exact layout
      for (let i = 0; i < pageElements.length; i++) {
        if (i > 0) {
          pdf.addPage();
        }

        const pageElement = pageElements[i];
        
        // Temporarily hide other pages to ensure clean capture
        pageElements.forEach((el, idx) => {
          if (idx !== i) {
            el.style.visibility = 'hidden';
            el.style.position = 'absolute';
            el.style.left = '-9999px';
          } else {
            el.style.visibility = 'visible';
            el.style.position = 'relative';
            el.style.left = 'auto';
          }
        });
        
        // Scroll the current page into view to ensure it's fully rendered
        pageElement.scrollIntoView({ behavior: 'instant', block: 'nearest' });
        
        // Wait for rendering to ensure everything is properly displayed
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Capture the entire page element at its natural size
        // The page element is 210mm x 297mm, html2canvas will capture it at that size
        const canvas = await html2canvas(pageElement, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: null,
          allowTaint: false,
          removeContainer: false,
          imageTimeout: 15000,
        });

        const imgData = canvas.toDataURL("image/png", 1.0);
        const imgProps = pdf.getImageProperties(imgData);
        
        // Calculate the aspect ratio of the captured image
        const imgAspectRatio = imgProps.width / imgProps.height;
        const a4AspectRatio = pageWidth / pageHeight; // 210/297 ≈ 0.707
        
        // Check if aspect ratios match (within small tolerance for rounding)
        const aspectRatioMatch = Math.abs(imgAspectRatio - a4AspectRatio) < 0.005;
        
        let finalWidth, finalHeight;
        
        if (aspectRatioMatch) {
          // Aspect ratios match - use exact A4 dimensions (no compression)
          finalWidth = pageWidth;   // 210mm
          finalHeight = pageHeight; // 297mm
        } else {
          // Aspect ratios don't match exactly - maintain image aspect ratio
          // Fit to page width first
          finalWidth = pageWidth;
          finalHeight = (imgProps.height * finalWidth) / imgProps.width;
          
          // If height exceeds page, fit to height instead
          if (finalHeight > pageHeight) {
            finalHeight = pageHeight;
            finalWidth = (imgProps.width * finalHeight) / imgProps.height;
          }
        }
        
        // Position to fill from top-left (no centering if dimensions match)
        const xPos = finalWidth < pageWidth ? (pageWidth - finalWidth) / 2 : 0;
        const yPos = finalHeight < pageHeight ? (pageHeight - finalHeight) / 2 : 0;
        
        // Add image to PDF - fills entire page without compression
        pdf.addImage(
          imgData,
          "PNG",
          xPos,
          yPos,
          finalWidth,
          finalHeight,
          undefined,
          "FAST"
        );
      }

      // Restore visibility of all pages
      pageElements.forEach((el) => {
        el.style.visibility = 'visible';
        el.style.position = 'relative';
        el.style.left = 'auto';
      });

      // Restore original transform
      if (scaleWrapper) {
        scaleWrapper.style.transform = originalTransform;
      }

      const fileName = `Resume_${selectedTemplate?.name || "Template"}.pdf`;
      pdf.save(fileName);

      // Track download in database
      try {
        await fetch("http://localhost:5000/api/downloads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: savedUser.email,
            templateId: selectedTemplate?.id || selectedTemplate?.name || "Unknown",
            templateName: selectedTemplate?.name || "Unknown",
          }),
        });
      } catch (downloadError) {
        console.error("Failed to track download:", downloadError);
        // Don't block the download if tracking fails
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };


  const renderTemplate = () => {
    if (!selectedTemplate) return null;
    if (!hydratedResume) return null;

    const Template = selectedTemplate.component;

    return (
      <Template
        resumeData={hydratedResume}
        primaryColor={primaryColor}
        bgColor={bgColor}
        textColor={textColor}
      />
    );
  };

  return (
    <>
      <Header />
      <div className="templates-container">
        <h2>Select a Resume Template</h2>

        {loading && <p>Fetching your resume data...</p>}
        {error && <p>{error}</p>}

        <div className="templates-grid">
          {templates.map((t) => (
            <div key={t.id} className="template-card">
              <img src={t.image} alt={t.name} />
              <h3>{t.name}</h3>
              <button onClick={() => handleTemplateSelect(t)}>Preview</button>
            </div>
          ))}
        </div>

    
        <div className="analysis-results">
          <h2>📊 Resume Analysis</h2>

          {analysisLoading && <p>Evaluating resume...</p>}

          {!analysisLoading && analysis && (
            <div className="analysis-grid">
              <div className="analysis-card">
                <h3>ATS Score</h3>
                <div className="ats-score-wrapper">
                  <div
                    className="ats-circle"
                    style={{
                      "--rotation": `${(analysis.atsScore / 100) * 180 + 180}deg`,
                    }}
                  >
                    {analysis.atsScore !== null ? `${analysis.atsScore}%` : "N/A"}
                  </div>
                </div>
              </div>

              <div className="analysis-card">
                <h3>Skill Gaps</h3>
                {analysis.skillGaps.length ? (
                  analysis.skillGaps.map((gap, i) => (
                    <span key={i} className="skill-tag">{gap}</span>
                  ))
                ) : (
                  <p>No major gaps 🎉</p>
                )}
              </div>

              <div className="analysis-card">
                <h3>Recommendations</h3>
                <div className="recommend-box">
                  {analysis.recommendations || "No additional suggestions."}
                </div>
              </div>

              <div className="analysis-card interview-wide">
                <h3>Possible Interview Questions</h3>
                {analysis.interviewQuestions.length ? (
                  <ol className="questions-list">
                    {analysis.interviewQuestions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ol>
                ) : (
                  <p>No interview questions available.</p>
                )}
              </div>
            </div>
          )}
        </div>

        
        {showPreview && selectedTemplate && (
          <div className="preview-modal" onClick={() => setShowPreview(false)}>
            <div className="preview-box" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedTemplate.name} Template Preview</h2>

              
              <div className="a4-preview-container">
                <div className="resume-scroll-wrapper">
                  <div className="a4-scale-wrapper">
                    <div className="resume-pages-container" id="resume-preview">
                      {loading ? (
                        <div className="a4-resume-page">
                          <p>Loading...</p>
                        </div>
                      ) : (
                        <>
                          
                          <div 
                            ref={contentRef}
                            className="resume-content-measure"
                          >
                            {renderTemplate()}
                          </div>
                          
                          
                          {Array.from({ length: pageCount }, (_, index) => {
                            
                            const pageHeightMM = 297; // Full A4 height
                            const mmToPx = 3.7795;
                            const pageHeightPx = pageHeightMM * mmToPx; // Full page height in pixels
                            const yOffset = -(index * pageHeightPx);
                            
                            return (
                              <div 
                                key={index}
                                className="a4-resume-page"
                                data-page={index + 1}
                              >
                                <div 
                                  className="resume-page-viewport"
                                  style={{ 
                                    height: `${pageHeightPx}px`,
                                    overflow: 'hidden',
                                    position: 'relative',
                                    width: '210mm'
                                  }}
                                >
                                  <div 
                                    className="resume-content-positioned"
                                    style={{ 
                                      transform: `translateY(${yOffset}px)`,
                                      width: '210mm',
                                      padding: '0',
                                      boxSizing: 'border-box'
                                    }}
                                  >
                                    {renderTemplate()}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>


              {!showDownloadOptions ? (
                <div className="preview-buttons">
                  <button onClick={handleConfirm}>Use This Template</button>
                  <button onClick={() => setShowPreview(false)}>Cancel</button>
                </div>
              ) : (
                <div className="download-section">
                  <h4>Download As:</h4>
                  <button onClick={handleDownloadPDF}>PDF</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default TemplatesPage;
*/


import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import ModernTemplate from "../templates/ModernTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";
import ProfessionalTemplate from "../templates/ProfessionalTemplate";
import SimpleTemplate from "../templates/SimpleTemplate";
import GradientTemplate from "../templates/GradientTemplate";

import "./TemplatePage.css";

const TemplatesPage = () => {
  const navigate = useNavigate();

  /* ---------------- STATE ---------------- */
  const [resumeData, setResumeData] = useState(null);
  const [editableResume, setEditableResume] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const [loading, setLoading] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [error, setError] = useState(null);

  const [primaryColor, setPrimaryColor] = useState("#2b4f81");
  const [bgColor] = useState("#ffffff");
  const [textColor] = useState("#000000");

  const previewRef = useRef(null);

  /* ---------------- TEMPLATES ---------------- */
  const templates = [
    { id: "modern", name: "Modern Edge", component: ModernTemplate, image: "/templates/modern.webp", defaultColor: "#2b4f81" },
    { id: "minimal", name: "Minimal Focus", component: MinimalTemplate, image: "/templates/minimal.webp", defaultColor: "#1b2c3d" },
    { id: "professional", name: "Professional Slate", component: ProfessionalTemplate, image: "/templates/professional.png", defaultColor: "#3b2e41" },
    { id: "simple", name: "Simple", component: SimpleTemplate, image: "/templates/simple.png", defaultColor: "#2563eb" },
    { id: "gradient", name: "Creative Gradient", component: GradientTemplate, image: "/templates/gradient.jpg", defaultColor: "#0f766e" },
  ];

  /* ---------------- CLEAN DATA ---------------- */
  const cleanResume = (obj) => {
    if (!obj) return {};
    const cleaned = { ...obj };
    cleaned.personal = cleaned.personal || {};
    Object.keys(cleaned.personal).forEach(
      (k) => !cleaned.personal[k] && delete cleaned.personal[k]
    );
    return cleaned;
  };

  /* ---------------- FETCH RESUME ---------------- */
  useEffect(() => {
    const fetchResume = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.email) return navigate("/login");

        const res = await fetch(`http://localhost:5000/api/resume/${user.email}`);
        const data = await res.json();
        const cleaned = cleanResume(data.resume || data);

        setResumeData(cleaned);
        if (cleaned.analysis) setAnalysis(formatAnalysis(cleaned.analysis));
      } catch {
        setError("Failed to load resume data");
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, [navigate]);

  /* ---------------- ANALYSIS FORMAT ---------------- */
  const formatAnalysis = (a = {}) => ({
    atsScore: typeof a.atsScore === "number" ? Math.round(a.atsScore) : null,
    skillGaps: a.skillGaps || [],
    recommendations: a.recommendations || "",
    interviewQuestions: Array.isArray(a.interviewQuestions)
      ? a.interviewQuestions
      : [],
  });

  /* ---------------- HYDRATED RESUME ---------------- */
  const hydratedResume = useMemo(() => {
    if (!resumeData) return null;
    return {
      ...resumeData,
      personal: {
        ...resumeData.personal,
        objective:
          resumeData.optimizedData?.objective ||
          resumeData.personal?.objective ||
          "",
      },
      skills:
        resumeData.optimizedData?.skills?.length
          ? resumeData.optimizedData.skills
          : resumeData.skills,
    };
  }, [resumeData]);

  /* ---------------- EDITABLE COPY ---------------- */
  useEffect(() => {
    if (hydratedResume) {
      setEditableResume(JSON.parse(JSON.stringify(hydratedResume)));
    }
  }, [hydratedResume]);

  /* ---------------- TEMPLATE SELECT ---------------- */
  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setPrimaryColor(template.defaultColor);
    setShowPreview(true);
    setIsEditMode(false);
  };

  /* ---------------- PDF DOWNLOAD ---------------- */
  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;

    const pdf = new jsPDF("p", "mm", "a4");
    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = 210;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Resume_${selectedTemplate.name}.pdf`);
  };

  /* ---------------- RENDER TEMPLATE ---------------- */
  const renderTemplate = () => {
    if (!selectedTemplate || !editableResume) return null;
    const Template = selectedTemplate.component;

    return (
      <Template
        resumeData={editableResume}
        primaryColor={primaryColor}
        bgColor={bgColor}
        textColor={textColor}
        isEditable={isEditMode}
        onEdit={setEditableResume}
      />
    );
  };

  return (
    <>
      <Header />

      <div className="templates-container">
        <h2>Select a Resume Template</h2>

        {loading && <p>Loading resume...</p>}
        {error && <p className="error">{error}</p>}

        {/* ---------------- TEMPLATE LIST ---------------- */}
        <div className="templates-grid">
          {templates.map((t) => (
            <div key={t.id} className="template-card">
              <img src={t.image} alt={t.name} />
              <h3>{t.name}</h3>
              <button onClick={() => handleTemplateSelect(t)}>
                Preview
              </button>
            </div>
          ))}
        </div>

        {/* ---------------- ANALYSIS ---------------- */}
        {!analysisLoading && analysis && (
          <div className="analysis-results">
            <h2>📊 Resume Analysis</h2>

            <div className="analysis-grid">
              <div className="analysis-card">
                <h3>ATS Score</h3>
                <div className="ats-circle">
                  {analysis.atsScore ?? "N/A"}%
                </div>
              </div>

              <div className="analysis-card">
                <h3>Skill Gaps</h3>
                {analysis.skillGaps.length
                  ? analysis.skillGaps.map((s, i) => (
                      <span key={i} className="skill-tag">{s}</span>
                    ))
                  : <p>No major gaps 🎉</p>}
              </div>

              <div className="analysis-card">
                <h3>Recommendations</h3>
                <p>{analysis.recommendations}</p>
              </div>

              <div className="analysis-card interview-wide">
                <h3>Possible Interview Questions</h3>
                <ol>
                  {analysis.interviewQuestions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- PREVIEW MODAL ---------------- */}
        {showPreview && (
          <div
            className="preview-modal"
            onClick={() => setShowPreview(false)}
          >
            <div
              className="preview-box"
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{selectedTemplate.name} Preview</h2>

              {/* SCROLLABLE A4 PREVIEW */}
              <div className="resume-scroll-wrapper">
                <div className="a4-preview" ref={previewRef}>
                  {renderTemplate()}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              {/*<div className="preview-buttons">
                {!isEditMode ? (
                  <>
                    <button onClick={() => setIsEditMode(true)}>
                      Edit
                    </button>
                    <button onClick={() => setShowPreview(false)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={handleDownloadPDF}>
                      Download PDF
                    </button>
                    <button onClick={() => setIsEditMode(false)}>
                      Done Editing
                    </button>
                  </>
                )}
              </div>*/}
              {/* ACTION BUTTONS */}
<div className="preview-buttons">
  {!isEditMode ? (
    <>
      <button onClick={handleDownloadPDF}>
        Download PDF
      </button>
      <button onClick={() => setIsEditMode(true)}>
        Edit
      </button>
      <button onClick={() => setShowPreview(false)}>
        Cancel
      </button>
    </>
  ) : (
    <>
      <button
        onClick={() => {
          // Persist changes to resumeData
          setResumeData(editableResume);
          setIsEditMode(false);
        }}
      >
        Done Editing
      </button>
    </>
  )}
</div>


            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default TemplatesPage;

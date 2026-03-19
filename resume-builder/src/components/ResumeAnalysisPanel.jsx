import React, { useState } from "react";

const ResumeAnalysisPanel = ({ resumeData }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!resumeData?.personal?.email) {
      setError("Missing resume email — cannot analyze.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `http://localhost:5000/api/resume/analysis/${resumeData.personal.email}`
      );
      if (!res.ok) throw new Error("Failed to analyze resume");

      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analysis-panel">
      <h3>Resume Insights</h3>
      <button
        onClick={handleAnalyze}
        className="analyze-btn"
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {analysis && (
        <div className="analysis-results">
          <h4>ATS Score: {analysis.atsScore}%</h4>
          <div
            style={{
              background: "#eee",
              borderRadius: "5px",
              height: "10px",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                width: `${analysis.atsScore}%`,
                height: "10px",
                background:
                  analysis.atsScore > 80
                    ? "green"
                    : analysis.atsScore > 50
                    ? "orange"
                    : "red",
              }}
            ></div>
          </div>

          <h4>Skill Gaps:</h4>
          {analysis.skillGaps.length > 0 ? (
            <ul>
              {analysis.skillGaps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          ) : (
            <p>No major skill gaps detected.</p>
          )}

          <h4>Improvement Suggestions:</h4>
          {analysis.suggestions.length > 0 ? (
            <ul>
              {analysis.suggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          ) : (
            <p>Your resume looks strong!</p>
          )}

          <h4>Possible Interview Questions:</h4>
          <ol>
            {analysis.interviewQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalysisPanel;

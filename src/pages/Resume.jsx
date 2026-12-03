import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "./Resume.css";

function Resume() {

  const [file, setFile] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [atsData, setAtsData] = useState(null);


  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0];

    setMessage("");
    setError("");
    setAtsData(null);

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a PDF file.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };


  const handleUpload = async () => {

    if (!file) {
      setError("Please select a resume PDF first.");
      return;
    }

    setUploading(true);
    setMessage("");
    setError("");
    setAtsData(null);

    try {

      const formData = new FormData();

      formData.append("file", file);

      const response = await api.post(
        "/resume/upload",
        formData
      );

      console.log("UPLOAD RESPONSE:", response.data);

      setMessage(
        response.data.message ||
        "Resume uploaded successfully."
      );

      setFile(null);

    } catch (error) {

      console.error("UPLOAD ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "Resume upload failed."
      );

    } finally {

      setUploading(false);

    }
  };


  const handleATSAnalysis = async () => {

    setAnalyzing(true);
    setError("");
    setAtsData(null);

    try {

      const response = await api.post("/ats/score");

      console.log("ATS RESPONSE:", response.data);

      setAtsData(response.data);

    } catch (error) {

      console.error("ATS ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "ATS analysis failed."
      );

    } finally {

      setAnalyzing(false);

    }
  };


  return (
    <>
      <Navbar />

      <div className="resume-page">

        {/* Header */}

        <header className="resume-header">

          <h1>Resume Analysis</h1>

          <p>
            Upload your resume and analyze its ATS compatibility.
          </p>

        </header>


        {/* Upload Card */}

        <section className="resume-card">

          <div className="resume-card-header">

            <h2>📄 Upload Your Resume</h2>

            <p>
              Upload your resume in PDF format to begin analysis.
            </p>

          </div>


          <label className="file-upload">

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
            />

            <span>
              Choose PDF Resume
            </span>

          </label>


          {file && (

            <div className="selected-file">

              <span>📎</span>

              <div>
                <strong>{file.name}</strong>
                <p>Ready to upload</p>
              </div>

            </div>

          )}


          <button
            className="primary-button"
            onClick={handleUpload}
            disabled={uploading || !file}
          >
            {uploading
              ? "Uploading..."
              : "Upload Resume"}
          </button>


          {message && (

            <div className="success-message">
              ✓ {message}
            </div>

          )}

        </section>


        {/* Error */}

        {error && (

          <div className="error-message">
            {error}
          </div>

        )}


        {/* ATS Analysis */}

        <section className="resume-card">

          <div className="resume-card-header">

            <h2>📊 ATS Analysis</h2>

            <p>
              Check how well your resume is optimized for
              Applicant Tracking Systems.
            </p>

          </div>


          <button
            className="primary-button"
            onClick={handleATSAnalysis}
            disabled={analyzing}
          >
            {analyzing
              ? "Analyzing Resume..."
              : "Run ATS Analysis"}
          </button>


          {atsData && (

            <div className="ats-result">

              {/* Score */}

              <div className="ats-score-card">

                <p>ATS Score</p>

                <div className="ats-score">
                  {atsData.ats_score}
                </div>

                <span>/100</span>

                <p className="score-description">
                  Resume compatibility
                </p>

              </div>


              {/* Breakdown */}

              <div className="ats-section">

                <h3>Score Breakdown</h3>

                <div className="breakdown-grid">

                  {Object.entries(
                    atsData.breakdown || {}
                  ).map(([category, score]) => (

                    <div
                      className="breakdown-item"
                      key={category}
                    >

                      <span>{category}</span>

                      <strong>
                        {score}
                      </strong>

                    </div>

                  ))}

                </div>

              </div>


              {/* Suggestions */}

              <div className="ats-section">

                <h3>💡 Suggestions</h3>

                <ul className="suggestions-list">

                  {(atsData.suggestions || []).map(
                    (suggestion, index) => (

                      <li key={index}>
                        {suggestion}
                      </li>

                    )
                  )}

                </ul>

              </div>

            </div>

          )}

        </section>

      </div>
    </>
  );
}

export default Resume;
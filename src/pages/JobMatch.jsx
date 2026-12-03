import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "./JobMatch.css";

function JobMatch() {

  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleMatch = async () => {

    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {

      const response = await api.post("/job-match/", {
        job_description: jobDescription
      });

      console.log("JOB MATCH RESPONSE:", response.data);

      setResult(response.data);

    } catch (error) {

      console.error("JOB MATCH ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "Unable to analyze job match."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <div className="job-match-page">

        {/* Header */}

        <header className="job-match-header">

          <h1>Job Match Analysis</h1>

          <p>
            Compare your uploaded resume with a job description
            and identify your strengths and skill gaps.
          </p>

        </header>


        {/* Job Description */}

        <section className="job-match-card">

          <h2>Job Description</h2>

          <p>
            Paste the job description below to analyze how well
            your resume matches the role.
          </p>


          <textarea
            className="job-description-input"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />


          <p className="character-count">
            {jobDescription.length} characters
          </p>


          <button
            className="job-match-button"
            onClick={handleMatch}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze Job Match"}
          </button>


          {error && (
            <div className="job-match-error">
              {error}
            </div>
          )}

        </section>


        {/* Results */}

        {result && (

          <div className="job-match-results">

            {/* Score */}

            <section className="job-match-score-card">

              <h3>Job Match Score</h3>

              <div className="job-match-score">
                {result.match_score}/100
              </div>

              <p className="job-match-score-description">
                Resume compatibility with this job
              </p>

            </section>


            {/* Skills */}

            <section className="skills-section">

              {/* Matched Skills */}

              <div className="job-match-analysis-card">

                <h2>Matched Skills</h2>

                <div className="job-match-skills">

                  {result.matched_skills.length > 0 ? (

                    result.matched_skills.map((skill, index) => (

                      <span
                        className="job-match-skill matched"
                        key={index}
                      >
                        {skill}
                      </span>

                    ))

                  ) : (

                    <p>No matching skills found.</p>

                  )}

                </div>

              </div>


              {/* Missing Skills */}

              <div className="job-match-analysis-card">

                <h2>Missing Skills</h2>

                <div className="job-match-skills">

                  {result.missing_skills.length > 0 ? (

                    result.missing_skills.map((skill, index) => (

                      <span
                        className="job-match-skill missing"
                        key={index}
                      >
                        {skill}
                      </span>

                    ))

                  ) : (

                    <p>No major missing skills found.</p>

                  )}

                </div>

              </div>

            </section>


            {/* Recommendations */}

            <section className="job-match-analysis-card">

              <h2>Recommendations</h2>

              <ul className="job-match-recommendations">

                {result.recommendations.map(
                  (recommendation, index) => (

                    <li key={index}>
                      {recommendation}
                    </li>

                  )
                )}

              </ul>

            </section>

          </div>

        )}

      </div>
    </>
  );
}

export default JobMatch;
import { useEffect, useState } from "react";
import api from "../services/api";
import "./Dashboard.css";
import Navbar from "../components/Navbar";

function Dashboard() {

  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchDashboard = async () => {

      try {

        const response = await api.get("/dashboard/");

        console.log("DASHBOARD RESPONSE:", response.data);

        setData(response.data);

      } catch (error) {

        console.error(error);

        setError("Unable to load dashboard.");

      }
    };

    fetchDashboard();

  }, []);


  if (error) {

    return (
      <>
        <Navbar />

        <div className="dashboard-state">
          <div className="state-card error-state">
            <div className="state-icon">!</div>
            <h2>Unable to load dashboard</h2>
            <p>Please try again.</p>
          </div>
        </div>
      </>
    );

  }


  if (!data) {

    return (
      <>
        <Navbar />

        <div className="dashboard-state">
          <div className="state-card">
            <div className="loading-spinner"></div>
            <h2>Loading your dashboard</h2>
            <p>Preparing your resume insights...</p>
          </div>
        </div>
      </>
    );

  }


  const matchedSkills = data.matched_skills || [];
  const missingSkills = data.missing_skills || [];
  const recommendations = data.recommendations || [];


  return (
    <>
      <Navbar />

      <main className="dashboard">

        {/* Hero Header */}

        <section className="dashboard-hero">

          <div>

            <div className="eyebrow">
              RESUME INTELLIGENCE
            </div>

            <h1>
              Your Resume Dashboard
            </h1>

            <p>
              Understand your resume performance, identify skill gaps,
              and improve your chances of matching the right opportunities.
            </p>

          </div>

          <div className="hero-badge">
            <span className="status-dot"></span>
            AI Analysis Ready
          </div>

        </section>


        {/* Score Cards */}

        <section className="scores">

          <div className="score-card ats-card">

            <div className="score-top">

              <div className="score-icon">
                ✓
              </div>

              <span className="score-label">
                ATS SCORE
              </span>

            </div>

            <div className="score-content">

              <div className="score">
                {data.ats_score ?? "N/A"}
                {data.ats_score !== null && (
                  <span>/100</span>
                )}
              </div>

              <p>
                Resume compatibility
              </p>

            </div>

            <div className="score-line">
              <div
                className="score-line-fill"
                style={{
                  width: `${data.ats_score || 0}%`
                }}
              ></div>
            </div>

          </div>


          <div className="score-card match-card">

            <div className="score-top">

              <div className="score-icon">
                ↗
              </div>

              <span className="score-label">
                JOB MATCH
              </span>

            </div>

            <div className="score-content">

              <div className="score">
                {data.job_match_score ?? "N/A"}
                {data.job_match_score !== null && (
                  <span>/100</span>
                )}
              </div>

              <p>
                Compatibility with target role
              </p>

            </div>

            <div className="score-line">
              <div
                className="score-line-fill"
                style={{
                  width: `${data.job_match_score || 0}%`
                }}
              ></div>
            </div>

          </div>

        </section>


        {/* Skill Overview */}

        <section className="section-heading">

          <div>
            <span>SKILLS ANALYSIS</span>
            <h2>Technical Skill Overview</h2>
          </div>

        </section>


        <section className="skills-section">

          {/* Matched Skills */}

          <div className="analysis-card">

            <div className="card-header">

              <div>
                <span className="card-kicker matched-kicker">
                  STRENGTHS
                </span>

                <h2>Matched Skills</h2>
              </div>

              <div className="skill-count matched-count">
                {matchedSkills.length}
              </div>

            </div>


            {matchedSkills.length > 0 ? (

              <div className="skills">

                {matchedSkills.map((skill, index) => (

                  <span
                    className="skill matched"
                    key={index}
                  >
                    <span className="skill-check">✓</span>
                    {skill}
                  </span>

                ))}

              </div>

            ) : (

              <div className="empty-content">
                No matched skills available yet.
              </div>

            )}

          </div>


          {/* Missing Skills */}

          <div className="analysis-card">

            <div className="card-header">

              <div>
                <span className="card-kicker missing-kicker">
                  SKILL GAPS
                </span>

                <h2>Missing Skills</h2>
              </div>

              <div className="skill-count missing-count">
                {missingSkills.length}
              </div>

            </div>


            {missingSkills.length > 0 ? (

              <div className="skills">

                {missingSkills.map((skill, index) => (

                  <span
                    className="skill missing"
                    key={index}
                  >
                    <span className="skill-warning">!</span>
                    {skill}
                  </span>

                ))}

              </div>

            ) : (

              <div className="empty-content">
                No major skill gaps detected.
              </div>

            )}

          </div>

        </section>


        {/* Recommendations */}

        <section className="analysis-card recommendations-card">

          <div className="card-header">

            <div>
              <span className="card-kicker recommendation-kicker">
                AI INSIGHTS
              </span>

              <h2>Resume Recommendations</h2>
            </div>

            <div className="recommendation-icon">
              ✦
            </div>

          </div>


          {recommendations.length > 0 ? (

            <div className="recommendations">

              {recommendations.map(
                (recommendation, index) => (

                  <div
                    className="recommendation"
                    key={index}
                  >

                    <div className="recommendation-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <p>
                      {recommendation}
                    </p>

                  </div>

                )
              )}

            </div>

          ) : (

            <div className="empty-content">
              No recommendations available yet.
            </div>

          )}

        </section>


        {/* Professional Summary */}

        <section className="analysis-card summary-card">

          <div className="card-header">

            <div>
              <span className="card-kicker summary-kicker">
                AI GENERATED
              </span>

              <h2>Professional Summary</h2>
            </div>

            <div className="summary-icon">
              ✦
            </div>

          </div>


          <div className="summary-content">

            <div className="quote-mark">
              “
            </div>

            <p className="summary">
              {data.summary ?? "No summary available."}
            </p>

          </div>

        </section>


        {/* Footer */}

        <footer className="dashboard-footer">

          <span>
            Resume AI Analyzer
          </span>

          <span>
            AI-powered career insights
          </span>

        </footer>

      </main>
    </>
  );
}

export default Dashboard;
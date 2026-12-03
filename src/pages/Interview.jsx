import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "./Interview.css";

function Interview() {

  const [jobRole, setJobRole] = useState("");
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateQuestions = async () => {

    if (!jobRole.trim()) {
      setError("Please enter a job role.");
      return;
    }

    setLoading(true);
    setError("");
    setQuestions(null);

    try {

      const response = await api.post(
        "/interview-questions/",
        {
          job_role: jobRole
        }
      );

      console.log("INTERVIEW RESPONSE:", response.data);

      setQuestions(response.data);

    } catch (error) {

      console.error("INTERVIEW ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "Unable to generate interview questions."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <div className="interview-page">

        {/* Header */}

        <header className="interview-header">

          <h1>Interview Preparation</h1>

          <p>
            Generate personalized interview questions based on
            your resume and target job role.
          </p>

        </header>


        {/* Target Role */}

        <section className="interview-card">

          <h2>Target Job Role</h2>

          <p>
            Enter the role you are preparing for.
          </p>

          <input
            className="interview-input"
            type="text"
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            placeholder="e.g. Python Developer"
          />

          <button
            className="interview-button"
            onClick={generateQuestions}
            disabled={loading}
          >
            {loading
              ? "Generating Questions..."
              : "Generate Interview Questions"}
          </button>

          {error && (
            <div className="interview-error">
              {error}
            </div>
          )}

        </section>


        {/* Generated Questions */}

        {questions && (

          <>

            {/* Technical */}

            <section className="question-card">

              <h2>💻 Technical Questions</h2>

              <ol className="question-list">

                {questions.technical_questions?.map(
                  (question, index) => (

                    <li key={index}>
                      {question}
                    </li>

                  )
                )}

              </ol>

            </section>


            {/* Project */}

            <section className="question-card">

              <h2>🚀 Project Questions</h2>

              <ol className="question-list">

                {questions.project_questions?.map(
                  (question, index) => (

                    <li key={index}>
                      {question}
                    </li>

                  )
                )}

              </ol>

            </section>


            {/* HR */}

            <section className="question-card">

              <h2>🤝 HR Questions</h2>

              <ol className="question-list">

                {questions.hr_questions?.map(
                  (question, index) => (

                    <li key={index}>
                      {question}
                    </li>

                  )
                )}

              </ol>

            </section>

          </>

        )}

      </div>
    </>
  );
}

export default Interview;
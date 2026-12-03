import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dept, setDept] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");

    try {

      const response = await api.post("/register", {
        name: name,
        email: email,
        password: password,
        dept: dept
      });

      console.log("REGISTER RESPONSE:", response.data);

      setMessage("Account created successfully.");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {

      console.error("REGISTER ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "Registration failed."
      );
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-brand">

          <h1>Resume AI</h1>

          <p>AI-powered resume analysis</p>

        </div>


        <h2>Create Account</h2>

        <p className="auth-description">
          Create an account to start using Resume AI Analyzer.
        </p>


        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}


        {message && (
          <div className="auth-error">
            {message}
          </div>
        )}


        <form onSubmit={handleRegister}>

          <div className="form-group">

            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />

          </div>


          <div className="form-group">

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

          </div>


          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

          </div>


          <div className="form-group">

            <label>Department</label>

            <input
              type="text"
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              placeholder="e.g. AI & DS"
              required
            />

          </div>


          <button
            type="submit"
            className="auth-button"
          >
            Create Account
          </button>

        </form>


        <div className="auth-footer">

          <p>
            Already have an account?
          </p>

          <button
            className="link-button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Register;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const response = await api.post("/login", {
        email: email,
        password: password
      });

      console.log("LOGIN RESPONSE:", response.data);

      const token = response.data.auth_token;

      if (!token) {
        setError("Login failed: token was not received.");
        return;
      }

      localStorage.setItem("authToken", token);

      console.log(
        "SAVED TOKEN:",
        localStorage.getItem("authToken")
      );

      navigate("/resume");

    } catch (error) {

      console.error("LOGIN ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "Login failed. Please check your credentials."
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


        <h2>Welcome Back</h2>

        <p className="auth-description">
          Login to access your Resume AI Analyzer dashboard.
        </p>


        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}


        <form onSubmit={handleLogin}>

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


          <button
            type="submit"
            className="auth-button"
          >
            Login
          </button>

        </form>


        <div className="auth-footer">

          <p>
            Don't have an account?
          </p>

          <button
            className="link-button"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div
        className="navbar-logo"
        onClick={() => handleNavigation("/dashboard")}
      >
        <span className="logo-icon">✦</span>
        <span>Resume AI</span>
      </div>


      {/* Desktop Navigation */}
      <div className="navbar-links">

        <button onClick={() => handleNavigation("/dashboard")}>
          Dashboard
        </button>

        <button onClick={() => handleNavigation("/resume")}>
          Resume
        </button>

        <button onClick={() => handleNavigation("/job-match")}>
          Job Match
        </button>

        <button onClick={() => handleNavigation("/interview")}>
          Interview
        </button>

        <button onClick={() => handleNavigation("/chat")}>
          AI Chat
        </button>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>


      {/* Mobile Menu Button */}
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>


      {/* Mobile Navigation */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

        <button onClick={() => handleNavigation("/dashboard")}>
          Dashboard
        </button>

        <button onClick={() => handleNavigation("/resume")}>
          Resume
        </button>

        <button onClick={() => handleNavigation("/job-match")}>
          Job Match
        </button>

        <button onClick={() => handleNavigation("/interview")}>
          Interview
        </button>

        <button onClick={() => handleNavigation("/chat")}>
          AI Chat
        </button>

        <button
          className="mobile-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
import { Link } from "react-router-dom";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>AI Interview Copilot</h2>
          <p>
            Practice smarter with AI-powered mock interviews,
            resume analysis, and instant feedback.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/interview">Interview</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>
            <FaEnvelope /> support@aiinterview.com
          </p>

          <div className="social-icons">
            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaInstagram />
            </a>
          </div>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 AI Interview Copilot. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const footerStyle = {
    marginTop: "40px",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,.12)",
    backdropFilter: "blur(15px)",
    color: "white",
    textAlign: "center",
  };

  const icons = {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
    marginBottom: "20px",
    fontSize: "25px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
  };

  return (
    <footer style={footerStyle}>
      <h3>Weatherly Dashboard</h3>

      <p>
        Live weather updates powered by OpenWeather API.
      </p>

      <div style={icons}>
        <a href="https://github.com/" aria-label="GitHub" style={linkStyle}>
          <FaGithub />
        </a>

        <a href="https://linkedin.com/" aria-label="LinkedIn" style={linkStyle}>
          <FaLinkedin />
        </a>

        <a href="mailto:" aria-label="Email" style={linkStyle}>
          <FaEnvelope />
        </a>
      </div>

      <small>
        © 2026 Weatherly. Built with React & Express.
      </small>
    </footer>
  );
};

export default Footer;
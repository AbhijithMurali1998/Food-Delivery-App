import React from "react";
import "../css/about.css";
import ab from "../assets/aboutback.jpg";

const About = () => {
  return (
    <div className="ab">
      <h2>About Feastopia</h2>
      <p>
        At Feastopia, we believe food is more than just sustenance—it’s an
        experience...
      </p>
      <p>Our platform partners with top-rated restaurants...</p>

      <p>Whether you're dining solo or planning a feast...</p>

      <div className="cb">
        <p className="pa">
          © {new Date().getFullYear()} Feastopia. All rights reserved.
        </p>
        <div className="social-icons">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://wa.me/yourwhatsappnumber"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp"></i>
          </a>
          <a
            href="https://www.threads.net"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-threads"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;

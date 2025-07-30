import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img 
                src="/public/footerlogo.jpg" 
                alt="MITS Logo" 
                className="footer-logo-img"
              />
              {/* <div className="footer-logo-text">
                <h3>MITS</h3>
                <span>Madanapalle Institute of Technology & Science</span>
              </div> */}
            </div>
            <p className="footer-description">
              Organizing National Level Article Presentation Contest to promote 
              research and innovation among students across India.
            </p>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-info">
              {/* <div className="contact-item">
                <span className="contact-icon">📧</span>
                <p>contest@mits.ac.in</p>
              </div> */}
              <div className="contact-item">
                {/* <span className="contact-icon">📞</span> */}
                {/* <p>+91 XXXXX XXXXX</p> */}
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <p>Madanapalle Institute of Technology & Science<br/>
                   Madanapalle, Andhra Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="quick-links">
              <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
                About Contest
              </button>
              <button onClick={() => document.getElementById('dates').scrollIntoView({ behavior: 'smooth' })}>
                Important Dates
              </button>
              <button onClick={() => document.getElementById('publication').scrollIntoView({ behavior: 'smooth' })}>
                Publication Info
              </button>
              <a href="https://shorturl.at/l1CDo" target="_blank" rel="noopener noreferrer">
                Register Now
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
             
              <a href="https://www.instagram.com/_cse_mits_?igsh=MWhiemZ5NXM5Ym5wOA==" className="social-link" aria-label="Instagram">
                <span className="social-icon">📷</span>
                Instagram
              </a>
              {/* <a href="#" className="social-link" aria-label="Twitter">
                <span className="social-icon">🐦</span>
                Twitter
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <span className="social-icon">📘</span>
                Facebook
              </a> */}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; 2025 Madanapalle Institute of Technology & Science. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
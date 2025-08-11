import React, { useState, useEffect } from 'react';
import './Home.css';
import logo from '../../assets/sponsors.jpg';
import registerLogo from '../../assets/regi.jpeg';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Contest Theme",
      content: "National Level Article Presentation Contest",
      subtitle: "Showcase your research and innovation",
      icon: "🎯"
    },
    {
      title: "1st Prize",
      content: "₹5,000",
      subtitle: "For the best article presentation",
      icon: "🥇"
    },
    {
      title: "2nd Prize",
      content: "₹3,000",
      subtitle: "For the second best presentation",
      icon: "🥈"
    },
    {
      title: "Consolidated Prizes",
      content: "3 × ₹1,000",
      subtitle: "Additional recognition awards",
      icon: "🏆"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="home" id="home">
      <marquee className="marquee-text" behavior="scroll" direction="left">
        Organized by Department of Computer Science & Engineering, MITS.
      </marquee>

      <div className="hero-banner">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">
              National Level Article Presentation Contest
            </h1>
            
            <div className="hero-subtitle">
              Sponsored by <br /> <span className="highlight-sponsor">Academic Decipher Press</span>
            </div>
            <p className="hero-description">
              Open to PhD, PG, UG, and Diploma students from all streams
            </p>
            <div className="hero-buttons">
              <a
  href="https://shorturl.at/l1CDo"
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn-primary"
>
  Register Now
</a>

              <div className="register-logo-wrapper">
                <img src={registerLogo} alt="Register Now Logo" className="register-logo" />
              </div>
            </div>
          </div>
        </div>
      </div>
         
      <div className="highlights-section">
        <div className="sponsor-section">
          <div className="sponsor-container">
            <a href="https://academicdecipher.in/">
              <img src={logo} alt="Academic Decipher Press Logo" className="sponsor-logo" />
            </a> 
            <p className="sponsor-text">
              Sponsored by <strong>Academic Decipher Press</strong>
            </p>
          </div>
        </div>

        <div className="container">
          <div className="slider-container">
            <div className="slide-content">
              <div className="slide-icon">{slides[currentSlide].icon}</div>
              <h3 className="slide-title">{slides[currentSlide].title}</h3>
              <div className="slide-main-content">{slides[currentSlide].content}</div>
              <p className="slide-subtitle">{slides[currentSlide].subtitle}</p>
            </div>

            <div className="slider-dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>

          <div className="quick-info">
            <div className="info-card">
              <h4>Registration Deadline</h4>
              <p>18th August 2025</p>
            </div>
            <div className="info-card">
              <h4>Registration Fee</h4>
              <p>₹100 (Offline) | ₹50 (Online)</p>
            </div>
            <div className="info-card">
              <h4>Team Size</h4>
              <p>Minimum 3 student authors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
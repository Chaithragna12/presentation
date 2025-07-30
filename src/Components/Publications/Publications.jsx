import React from 'react';
import './Publications.css';
import logo from '../../assets/sponsors.jpg'; 

const Publication = () => {
  return (
    <section className="publication" id="publication">
      <div className="container">
        <div className="section-header">
          <h2>Publication Opportunity</h2>
          <p>Get your research published with ISBN recognition</p>
        </div>

        <div className="publication-content">
          <div className="publication-main">
  <div className="publication-icon">📚</div>

  <div className="publication-text-with-logo">
    <div className="publication-text">
      <h3>Book Chapter Publication</h3>
      <p>
        All quality articles which are attractive (not just winners) will be published as book chapters by  
        <strong><a href="https://academicdecipher.in/"> Academic Decipher Press</a></strong> with official ISBN registration.
      </p>
    </div>
     <a href="https://academicdecipher.in/"> <img src={logo}  alt="Academic Decipher Logo" className="publication-inline-logo" /> </a>
   
  </div>
</div>


          <div className="publication-features">
            <div className="feature-card">
              <div className="feature-icon">📖</div>
              <h4>ISBN Registration</h4>
              <p>Your work will be published with official ISBN, making it globally recognizable and citable</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✍️</div>
              <h4>Author Recognition</h4>
              <p>Authors' names will appear on the chapter title page and in the content index</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h4>Quality Assurance</h4>
              <p>Only quality articles meeting publication standards will be selected for the book</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h4>Academic Impact</h4>
              <p>Enhance your academic profile with a published chapter in a recognized publication</p>
            </div>
          </div>

          <div className="publisher-info">
            <div className="publisher-card">
              <h4>Academic Decipher Press</h4>
              <p>
                A reputable academic publisher committed to disseminating quality research 
                and scholarly work across various disciplines. Your contribution will be part 
                of a professionally edited and formatted publication.
              </p>
              <div className="publisher-highlights">
                <span className="highlight">✓ Professional Editing</span>
                <span className="highlight">✓ Quality Formatting</span>
                <span className="highlight">✓ Global Distribution</span>
                <span className="highlight">✓ Academic Recognition</span>
              </div>
            </div>
          </div>

          <div className="publication-note">
            <div className="note-icon">ℹ️</div>
            <p>
              <strong>Note:</strong> Publication is subject to quality review and editorial standards. 
              Not all submitted articles may qualify for publication, but all quality work will be considered 
              regardless of contest ranking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publication;
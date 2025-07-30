import React from 'react';
import './About.css';

const About = () => {
  const evaluationCriteria = [
    "Originality and innovation of the research",
    "Quality of content and methodology",
    "Clarity of presentation and communication",
    "Relevance to current trends and applications",
    "Technical depth and accuracy",
    "Visual aids and presentation quality"
  ];

  const rules = [
    "Each team must have minimum 3 student authors",
    "One student from the team will collect and register the group",
    "Articles must be original and unpublished work",
    "Plagiarism will lead to immediate disqualification",
    "Registration fee: ₹100 (offline) or ₹50 (online)",
    "Late submissions will not be accepted",
    "Decision of judges will be final and binding"
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <h2>About the Contest</h2>
          <p>Everything you need to know about participating in our national level contest</p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="card-icon">🎓</div>
            <h3>Eligibility</h3>
            <p>Open to PhD, PG, UG, and Diploma students from any stream across India</p>
          </div>

          <div className="about-card">
            <div className="card-icon">👥</div>
            <h3>Team Composition</h3>
            <p>Minimum 3 student authors per article. One student will register for the entire group</p>
          </div>

          <div className="about-card">
            <div className="card-icon">💰</div>
            <h3>Registration Charges</h3>
            <p>₹100 for offline participation<br/>₹50 for online participation</p>
          </div>
        </div>

        <div className="rounds-section">
          <h3>Contest Rounds</h3>
          <div className="rounds-container">
            <div className="round-card">
              <div className="round-number">1</div>
              <div className="round-content">
                <h4>PDF Evaluation</h4>
                <p>Initial screening of submitted articles based on content quality, originality, and relevance</p>
              </div>
            </div>
            <div className="round-arrow">→</div>
            <div className="round-card">
              <div className="round-number">2</div>
              <div className="round-content">
                <h4>Hybrid Presentation</h4>
                <p>Top 10-20 groups will present their work in a hybrid format (online/offline)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="criteria-section">
          <h3>Evaluation Criteria</h3>
          <div className="criteria-grid">
            {evaluationCriteria.map((criterion, index) => (
              <div key={index} className="criteria-item">
                <div className="criteria-bullet">✓</div>
                <p>{criterion}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rules-section">
          <h3>Contest Rules</h3>
          <div className="rules-container">
            {rules.map((rule, index) => (
              <div key={index} className="rule-item">
                <span className="rule-number">{index + 1}</span>
                <p>{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
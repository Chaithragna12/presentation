import React from 'react';
import './ImpDates.css';

const ImportantDates = () => {
  const dates = [
    {
      event: "Registration Deadline",
      date: "18th August 2025",
      icon: "📝",
      status: "upcoming"
    },
    {
      event: "Article PDF Submission",
      date: "28th August 2025", 
      icon: "📄",
      status: "upcoming"
    },
    {
      event: "1st Round Result",
      date: "8th September 2025",
      icon: "📊",
      status: "upcoming"
    },
    {
      event: "2nd Round Presentation",
      date: "12th September 2025",
      icon: "🎤",
      status: "upcoming"
    },
    {
      event: "Final Result",
      date: "15th September 2025",
      icon: "🏆",
      status: "upcoming"
    }
  ];

  return (
    <section className="important-dates" id="dates">
      <div className="container">
        <div className="section-header">
          <h2>Important Dates</h2>
          <p>Mark your calendar with these crucial deadlines</p>
        </div>

        <div className="dates-container">
          <div className="timeline">
            {dates.map((item, index) => (
              <div key={index} className={`timeline-item ${item.status}`}>
                <div className="timeline-marker">
                  <div className="marker-icon">{item.icon}</div>
                </div>
                <div className="timeline-content">
                  <h3>{item.event}</h3>
                  <p className="date">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="registration-section">
          <div className="registration-card">
            <div className="registration-content">
              <h3>Ready to Participate?</h3>
              <p>Don't miss out on this opportunity to showcase your research and win exciting prizes!</p>
              <a 
                href="https://shorturl.at/l1CDo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn register-btn"
              >
                Register Now
              </a>
            </div>
            <div className="registration-icon">
              🚀
            </div>
          </div>
        </div>

        <div className="quick-reminders">
          <h3>Quick Reminders</h3>
          <div className="reminders-grid">
            <div className="reminder-card">
              <div className="reminder-icon">⏰</div>
              <h4>Registration Closes Soon</h4>
              <p>Make sure to register before 18th August 2025</p>
            </div>
            <div className="reminder-card">
              <div className="reminder-icon">👥</div>
              <h4>Team Formation</h4>
              <p>Minimum 3 student authors required per team</p>
            </div>
            <div className="reminder-card">
              <div className="reminder-icon">💳</div>
              <h4>Registration Fee</h4>
              <p>₹100 (offline) or ₹50 (online) per person</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImportantDates;
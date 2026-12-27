import profileImage from "./assets/sanjana-profile-avatar.png";
import React, { useState } from "react";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    { id: "school", title: "Schooling", icon: "📖" },
    { id: "intermediate", title: "Intermediate", icon: "🎓" },
    { id: "btech", title: "B.Tech", icon: "💻" },
    { id: "hackathon", title: "Hackathon", icon: "🏆" },
    { id: "projects", title: "Projects", icon: "🚀" },
    { id: "contact", title: "Contact", icon: "✉️" },
    { id: "about", title: "About Me", icon: "👩🏻‍💻" },
  ];

  const details = {
    about: {
  title: "About Me",
  subtitle: "A Little Introduction",
  content:
    "Hi, I'm Sanjana, a third-year B.Tech student pursuing Electronics and Communication Engineering at Anurag University, Hyderabad. I'm passionate about software development, artificial intelligence, and building practical solutions to real-world problems. I continuously strive to enhance my technical skills and explore emerging technologies.",
  extra: "Anurag University | B.Tech – ECE | CGPA: 8.54",
},

    school: {
      title: "Schooling",
      subtitle: "Secondary School Education",
content:
  "Completed my secondary education at Narayana School, developing a strong academic foundation and essential problem-solving skills.",
extra: "Narayana School | Academic Excellence: 10.0 GPA (Class X) 🏆",
},
    intermediate: {
  title: "Intermediate Education",
  subtitle: "Higher Secondary Education",
  content:
    "Completed my Intermediate education at Narayana Junior College, developing a strong foundation in Mathematics, Physics, and Chemistry.",
  extra: "Narayana Junior College | Academic Score: 930 Marks",
},

    btech: {
      title: "B.Tech Education",
      subtitle: "Currently pursuing",
      content:
        "I'm currently pursuing my third year of B.Tech in Electronics and Communication Engineering at Anurag University, Hyderabad.",
      extra: "Anurag University | ECE | CGPA 8.54",
    },

projects: {
  title: "My Projects",
  subtitle: "Building Solutions Through Technology",
  content:
    "I enjoy creating practical applications that address real-world challenges through technology and innovation.",
  extra:
    "🚗 RideSync – Smart Vehicle & Cab Booking System\nA web-based platform for searching, booking, and managing cab rides efficiently.\n\n🏥 Wound Healing Progress Tracker\nA healthcare application that helps patients track wound recovery and enables doctors to review progress and provide care guidance.\n\n📋 Internship Registration System\nA web-based application that simplifies student internship registration and application management.",
},

    
hackathon: {
  title: "Hackathon Experience",
  subtitle: "Avinya 2K25 – First Edition",
  content:
    "Participated in Avinya 2K25, a National-Level 24-Hour Hackathon in the AI in Healthcare domain as part of Team Code4care. We developed a Wound Healing Progress Tracker, a web-based healthcare solution designed to help patients monitor wound recovery through regular updates and photo uploads. The platform enables doctors to review patient progress, provide personalized feedback, and share care instructions. It aims to strengthen doctor-patient communication, support continuous follow-ups, and make wound monitoring more organized and accessible.",
  extra:
    "🏆 Team: Code4Care\n📅 September 2025\n💡 Project: Wound Healing Progress Tracker\n🚀 Domain: AI in Healthcare\n💻 Tech Stack: React.js | Java Spring Boot | MySQL",
},
    contact: {
  title: "Let's Connect",
  subtitle: "Always Open to Opportunities",
  content:
    "I'm eager to connect with professionals, explore internship opportunities, collaborate on projects, and expand my technical knowledge.",
  extra: "Let's connect and create something meaningful! ✨",
},
  };

  const selected = activeSection ? details[activeSection] : null;

  return (
    <div className="portfolio">

      {/* Background effects */}
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <main className="main-container">

        {/* LEFT SIDE */}
        <section className="intro-section">

          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <h1>
            Hi, I'm <span>Sanjana</span>
          </h1>

          <h2>
            B.Tech 3rd Year Student | Aspiring Software Developer
          </h2>

          <p className="intro-description">
            B.Tech third-year Electronics and Communication Engineering student at Anurag University, Hyderabad, with a strong interest in full-stack development, software engineering, and problem-solving. Skilled in Python, Java, MATLAB, Arduino, HTML, and CSS, with an academic CGPA of 8.54. Focused on enhancing technical skills, exploring emerging technologies, and developing practical solutions to real-world challenges.
          </p>

          <div className="social-links">
            <a
              href="https://github.com/sanjana-erra"
              target="_blank"
              rel="noreferrer"
            >
              <span>◉</span> GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span>in</span> LinkedIn
            </a>

            <a href="mailt:sanjana.erra2006@gmail.com">
              <span>✉</span> Email Me
            </a>
          </div>

          <p className="hint">
            Click the avatar or surrounding circles to explore my profile
            <span> →</span>
          </p>

        </section>

        {/* RIGHT SIDE - PROFILE ORBIT */}
        <section className="profile-section">

          <div className="orbit">

            <div className="orbit-ring"></div>

            {/* Central avatar */}
            <button
  className="avatar"
  onClick={() => setActiveSection("about")}
>
  <img
    src={profileImage}
    alt="Sanjana Profile"
    className="profile-image"
  />
</button>

            {/* Orbit buttons */}
            {sections.map((item, index) => (
              <button
                key={item.id}
                className={`orbit-item orbit-item-${index + 1} ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => setActiveSection(item.id)}
              >
                <span className="orbit-icon">{item.icon}</span>
                <span className="orbit-label">{item.title}</span>
              </button>
            ))}

          </div>

        </section>

      </main>

      {/* DETAILS POPUP */}
      {selected && (
        <div
          className="popup-overlay"
          onClick={() => setActiveSection(null)}
        >
          <div
            className="details-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setActiveSection(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="details-icon">
              {sections.find((item) => item.id === activeSection)?.icon}
            </div>

            <h2>{selected.title}</h2>
            <h3>{selected.subtitle}</h3>

            <p>{selected.content}</p>

            <div className="details-extra">
              {selected.extra.split("\n").map((line, index) => (
                <div key={index}>{line}</div>
              ))}
            </div>

            {activeSection === "projects" && (
  <div className="project-links">
    <a
      href="https://github.com/sanjana-erra"
      target="_blank"
      rel="noreferrer"
    >
      View GitHub →
    </a>
  </div>
)}

            {activeSection === "contact" && (
              <a
                className="contact-button"
                href="mailto:sanjana.erra2006@gmail.com"
              >
                Send Me an Email →
              </a>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 Sanjana</span>
        <span className="footer-divider">|</span>
        <span>Designed with 💜</span>
      </footer>

    </div>
  );
}

export default App;

import React from "react";
import "../styles/WorkExperience.css";

const WorkExperience = () => {
  return (
    <div className="container work-experience mt-5 mb-5">
      <h2 className="text-center mb-4 section-title">Work Experience</h2>

      {/* Experience 1 */}
      <div className="card mb-4 shadow-sm experience-card">
        <div className="card-body">
          <h5 className="card-title">MERN Stack Developer</h5>
          <h6 className="card-subtitle mb-2 text-muted">Corvit System, Faisalabad — <strong>03/2025 - Present</strong></h6>
          <ul className="experience-list">
            <li>Developing full-stack web applications using MongoDB, Express.js, React.js, and Node.js.</li>
            <li>Built secure, responsive interfaces with React, Redux Toolkit, and JWT-based authentication.</li>
            <li>Worked on RESTful APIs, database integration, and real-time data handling.</li>
            <li>Collaborated with senior developers on production-level features and debugging.</li>
            <li>Hands-on experience with Git, deployment tools (Vercel, Render), and modern JavaScript best practices.</li>
          </ul>
        </div>
      </div>

      {/* Experience 2 */}
      <div className="card mb-4 shadow-sm experience-card">
        <div className="card-body">
          <h5 className="card-title">Full Stack Development (MERN Course + Intern)</h5>
          <h6 className="card-subtitle mb-2 text-muted">Corvit System, Faisalabad — <strong>03/2025 – 06/2025</strong></h6>
          <ul className="experience-list">
            <li>Completed 3-month hands-on training in full-stack web development.</li>
            <li>Worked on MEAN/MERN stack technologies and completed an internship.</li>
          </ul>
        </div>
      </div>

      {/* Experience 3 */}
      <div className="card mb-4 shadow-sm experience-card">
        <div className="card-body">
          <h5 className="card-title">Full Stack Development (MERN Course and Intern)</h5>
          <h6 className="card-subtitle mb-2 text-muted">GamicaCloud (GCIT), Faisalabad — <strong>07/2024 – 02/2025</strong></h6>
          <ul className="experience-list">
            <li>Worked on live MERN stack projects under senior developer supervision.</li>
            <li>Gained practical experience in building RESTful APIs and frontend integration.</li>
            <li>Contributed to UI design, authentication features, and backend logic.</li>
            <li>Strengthened skills in Git, deployment, and debugging.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;

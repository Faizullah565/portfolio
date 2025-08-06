import React from "react";
import "../styles/FinalYearProject.css";

const FinalYearProject = () => {
  return (
    <div className="container final-year-project mt-5 mb-5">
      <h2 className="text-center mb-4 section-title">Final Year Project</h2>

      <div className="card shadow-sm project-card">
        <div className="card-body">
          <h5 className="card-title">
            AI-Based Food Recognition & Calorie Counter
          </h5>
          <h6 className="card-subtitle mb-3 text-muted">
            <strong>01/2025 – 06/2025</strong>
          </h6>
          <p className="card-text">
            Built using <strong>MERN Stack</strong> with a <strong>Python backend</strong>. Utilized <strong>TensorFlow</strong> and <strong>OpenCV</strong> for food image detection and nutritional analysis. Integrated <strong>Cloudinary</strong> for image uploads, <strong>Recharts</strong> for visual tracking, and enabled <strong>real-time notifications</strong> for meal logging.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinalYearProject;

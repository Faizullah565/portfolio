import React from 'react';
import { FaDownload } from 'react-icons/fa';
import '../styles/ResumeDownload.css'
const ResumeDownload = () => {
  return (
    <section className="text-center py-5 bg-light" id="resume">
      <div className="container">
        <h2 className="mb-4">📄 Download My Resume</h2>
        <p className="lead">
          Click the button below to download my latest resume in PDF format.
        </p>
        <a
          href="/FAIZULLAH-CV-Resume.pdf"
          download="FAIZULLAH-CV-Resume.pdf"
          className="btn btn-primary btn-lg mt-3"
        >
          <FaDownload className="me-2" />
          Download Resume
        </a>
      </div>
    </section>
  );
};

export default ResumeDownload;

import React from "react";
import { FaCertificate, FaCheckCircle, FaLanguage } from "react-icons/fa";
import { MdWorkspacesOutline } from "react-icons/md";
import "../styles/CertificationsAndSkills.css";

const CertificationsAndSkills = () => {
  return (
    <div className="container cert-skill-section mt-5 mb-5">
      <h2 className="text-center mb-4 section-title">Certifications, Skills & Languages</h2>

      <div className="row">
        {/* Certifications */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm cert-card">
            <div className="card-body">
              <h5 className="card-title text-primary"><FaCertificate className="me-2" />Certifications</h5>
              <ul className="icon-list">
                <li><FaCheckCircle /> MERN Stack - NAVTTC (Corvit System, Faisalabad)</li>
                <li><FaCheckCircle /> Application Development Workshop (GCUF)</li>
                <li><FaCheckCircle /> MERN Stack - Gamicacloud FSD</li>
                <li><FaCheckCircle /> C++ - Next Planner Skardu</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm cert-card">
            <div className="card-body">
              <h5 className="card-title text-success"><MdWorkspacesOutline className="me-2" />Technical & Soft Skills</h5>
              <ul className="icon-list">
                <li><FaCheckCircle /> MS Office</li>
                <li><FaCheckCircle /> Canva (Design & Presentations)</li>
                <li><FaCheckCircle /> Written & Verbal Communication</li>
                <li><FaCheckCircle /> Team Collaboration & Time Management</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="col-md-12">
          <div className="card shadow-sm cert-card">
            <div className="card-body">
              <h5 className="card-title text-warning"><FaLanguage className="me-2" />Languages</h5>
              <ul className="icon-list">
                <li><FaCheckCircle /> English</li>
                <li><FaCheckCircle /> Urdu</li>
                <li><FaCheckCircle /> Balti</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationsAndSkills;

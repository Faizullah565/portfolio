import React from "react";
import {
  FaReact,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPuzzlePiece,
} from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiJquery,
  SiExpress,
  SiPostman,
  SiMongodb,
  SiJsonwebtokens,
  SiThunderstore,
  SiCloudinary,
} from "react-icons/si";
import "../styles/SkillsTools.css";

const SkillsTools = () => {
  return (
    <div className="container skills-tools mt-5 mb-5">
      <h2 className="text-center mb-4 section-title">Skills & Tools</h2>

      <div className="row">
        {/* Frontend */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm skill-card">
            <div className="card-body">
              <h5 className="card-title text-primary">Frontend Technologies</h5>
              <ul className="icon-list">
                <li><FaReact /> React.js</li>
                <li><FaPuzzlePiece /> Context API</li>
                <li><FaBootstrap /> Bootstrap</li>
                <li><SiRedux /> Redux, Redux Toolkit</li>
                <li><SiTailwindcss /> Tailwind CSS</li>
                <li><FaHtml5 /> HTML5</li>
                <li><FaCss3Alt /> CSS3</li>
                <li><FaJs /> JavaScript</li>
                <li><SiJquery /> jQuery</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm skill-card">
            <div className="card-body">
              <h5 className="card-title text-success">Backend Technologies</h5>
              <ul className="icon-list">
                <li><FaNodeJs /> Node.js</li>
                <li><SiExpress /> Express.js</li>
                <li><SiJsonwebtokens /> JWT Authentication</li>
                <li><SiPostman /> Postman</li>
                <li><SiThunderstore /> Thunder Client</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Database */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm skill-card">
            <div className="card-body">
              <h5 className="card-title text-warning">Database & Storage</h5>
              <ul className="icon-list">
                <li><SiMongodb /> MongoDB</li>
                <li><SiCloudinary /> Cloudinary</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Version Control */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm skill-card">
            <div className="card-body">
              <h5 className="card-title text-danger">Version Control</h5>
              <ul className="icon-list">
                <li><FaGitAlt /> Git</li>
                <li><FaGithub /> GitHub</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsTools;

import React from 'react';
import "../styles/About.css"
const About = () => {
  return (
    <div className="container py-5" data-aos="fade-down">
      <div className="row align-items-center">
        {/* Left Side - Profile Image */}
        <div className="col-md-5 mb-4 mb-md-0 text-center">
          <img
            src="./mypic.jpg"
            alt="My Profile"
            className="img-fluid rounded-circle shadow"
          />
        </div>

        {/* Right Side - About Text */}
        <div className="col-md-7">
          <h2>About Me</h2>
          <p>
            Results-driven <strong>MERN Stack Developer</strong> with hands-on experience in building scalable, high-performance web applications using React and Node.js. Proven ability to enhance user experience and application efficiency through clean code and practical solutions. Skilled in developing RESTful APIs, integrating MongoDB databases, and delivering full-stack solutions.
          </p>

          {/* Skills */}
          <h5 className="mt-4">Skills</h5>

          <div className="mb-2">
            <span>React</span>
            <div className="progress">
              <div className="progress-bar" style={{ width: '90%' }}>90%</div>
            </div>
          </div>

          <div className="mb-2">
            <span>Node.js & Express</span>
            <div className="progress">
              <div className="progress-bar bg-success" style={{ width: '85%' }}>85%</div>
            </div>
          </div>

          <div className="mb-2">
            <span>MongoDB</span>
            <div className="progress">
              <div className="progress-bar bg-warning" style={{ width: '80%' }}>80%</div>
            </div>
          </div>

          <div className="mb-2">
            <span>Bootstrap, Tailwind & Custom CSS</span>
            <div className="progress">
              <div className="progress-bar bg-info" style={{ width: '95%' }}>95%</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;

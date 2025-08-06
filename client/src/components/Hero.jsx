import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <div className="hero-section d-flex align-items-center justify-content-center text-center text-white" id="home">
      <div data-aos="fade-up">
        <h1 className="display-4">Hi, I'm <span className="text-warning">Faizullah</span></h1>
        <p className="lead">MERN Stack Developer | Freelancer | AI Enthusiast</p>
        <a href="/projects" className="btn btn-warning btn-lg mt-3">View My Work</a>
      </div>
    </div>
  );
};

export default Hero;

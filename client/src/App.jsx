import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

import AOS from 'aos';
import 'aos/dist/aos.css';
import Service from './pages/Service';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import WorkExperience from './components/WorkExperience';
import SkillsTools from './components/SkillsTools';
import Resume from './components/Resume';
import CertificationsAndSkills from './components/CertificationsAndSkills';
import Hobbies from './components/Hobbies';

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/service" element={<Service />} />
          <Route path="/experience" element={<WorkExperience />} />
          <Route path="/tech-stack" element={<SkillsTools />} />
          <Route path="/education" element={<Resume />} />
          <Route path="/certification" element={<CertificationsAndSkills />} />
          <Route path="/hobbies" element={<Hobbies />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
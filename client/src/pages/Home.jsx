import React from 'react'
import Hero from '../components/Hero'
import Projects from './Projects'
import About from './About'
import Contact from './Contact'
import Skills from '../components/Skills'
import Service from './Service'
import Resume from '../components/Resume'
import WorkExperience from '../components/WorkExperience'
import FinalYearProject from '../components/FinalYearProject'
import SkillsTools from '../components/SkillsTools'
import CertificationsAndSkills from '../components/CertificationsAndSkills'
import ResumeDownload from '../components/ResumeDownload'
import Layout from '../components/layout/Layout'

const Home = () => {
  return (
    <div>
      <Layout/>
      {/* <Hero /> */}
      {/* <About/>
      <WorkExperience/>
      <FinalYearProject/>
      <Projects/>
      <Service/>
      <Resume/>
      <SkillsTools/>
      <CertificationsAndSkills/>
      <ResumeDownload/>
      <Contact/> */}
    </div>
  )
}

export default Home
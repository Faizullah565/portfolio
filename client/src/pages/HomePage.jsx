import '../styles/HomwPage.css';
import Typewriter from 'typewriter-effect';
import Resume from "../assets/FAIZULLAH-CV-Resume.pdf";
import About from './About';
import WorkExperience from '../components/WorkExperience';
import SkillsTools from '../components/SkillsTools';
import Projects from './Projects';
import Contact from './Contact';

const HomePage = ({ toggle }) => {
    return (
        <>
        <div className={toggle ? "container-fluid home-container home-container-expand" : "container-fluid home-container"}>
            <div className="container home-content">
                <h2>Hi 👋 I'm a</h2>
                <h1>
                    <Typewriter
                        options={{
                            strings: [
                                'MERN Stack Developer!',
                                'Full Stack Developer!',
                                "ReactJS Developer!"
                            ],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </h1>

                <div className="home-buttons">
                    <button className="btn btn-primary  hire-me">Hire Me</button>
                    <a href={Resume} download="Faizullah_Resume.pdf" className="btn btn-success my-resume">My Resume</a>
                </div>
            </div>
        </div>
            <About/>
            <WorkExperience/>
            <SkillsTools/>
            <Projects/>
            <Contact/>
        </>
    );
};

export default HomePage;

import React from 'react'
import '../../styles/Menus.css'
import { FcAbout, FcBiotech, FcBusinessContact, FcHome, FcPortraitMode, FcReadingEbook, FcVoicePresentation } from "react-icons/fc";
import { BsProjector } from "react-icons/bs";
import { GrCertificate } from "react-icons/gr";
import { RxHobbyKnife } from "react-icons/rx";
import { Link } from 'react-router-dom'
const Menus = ({ toggle }) => {

    return (
        <>
            {toggle ?
                <>
                    <div className="navbar-profile-pic">
                        <img src="./mypic.jpg" alt="Profile Pic" />
                    </div>
                    <div className="nav-items">
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to=''>
                                    <FcHome />Home
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to='about'>
                                <FcAbout />About
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="experience">
                                <FcPortraitMode />Work Experience
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="tech-stack">
                                <FcBiotech />Tech Stack
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to='education'>
                                <FcReadingEbook />Education
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="projects">
                                <BsProjector />Projects
                                </Link>
                            </div>
                        </div>
                        {/* <div className="nav-item">
                            <div className="nav-link">
                                <Link to='testimonial'>
                                <FcVoicePresentation />Testimonial
                                </Link>
                            </div>
                        </div> */}
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to='certification'>
                                <GrCertificate />Certification
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="hobbies">
                                <RxHobbyKnife />Hobbies
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="contact">
                                <FcBusinessContact />Contact
                                </Link>
                            </div>
                        </div>

                    </div>
                </> :
                <>
                    <div className="nav-items">
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to=''>
                                    <FcHome />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to='about'>
                                <FcAbout />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="experience">
                                <FcPortraitMode />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="tech-stack">
                                <FcBiotech />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to='education'>
                                <FcReadingEbook />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="projects">
                                <BsProjector />
                                </Link>
                            </div>
                        </div>
                        {/* <div className="nav-item">
                            <div className="nav-link">
                                <Link to='testimonial'>
                                <FcVoicePresentation />
                                </Link>
                            </div>
                        </div> */}
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to='certification'>
                                <GrCertificate />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="hobbies">
                                <RxHobbyKnife />
                                </Link>
                            </div>
                        </div>
                        <div className="nav-item">
                            <div className="nav-link">
                                <Link to="contact">
                                <FcBusinessContact />
                                </Link>
                            </div>
                        </div>

                    </div>
                </>
            }

        </>
    )
}

export default Menus
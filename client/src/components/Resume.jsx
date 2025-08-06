import React from 'react'
import ResumeDownload from './ResumeDownload'

const Resume = () => {
    return (
        <div className="container py-5" data-aos="fade-left">
            <h3 className="mb-4">My Education & Journey</h3>

            <div className="timeline">
                {[
                    {
                        title: "MERN Stack Developer",
                        org: "Freelance / Remote",
                        time: "2023 - Present",
                        desc: "Developed multiple full-stack apps using MongoDB, Express, React, and Node.js.",
                    },
                    {
                        title: "Bachelors in Software Engineering",
                        org: "GCUF, Pakistan",
                        time: "2019 - 2023",
                        desc: "Graduated with strong foundation in software design, data structures, and project work.",
                    },
                ].map((item, i) => (
                    <div className="card mb-3 shadow-sm" key={i}>
                        <div className="card-body">
                            <h5 className="card-title">{item.title}</h5>
                            <h6 className="card-subtitle mb-2 text-muted">
                                {item.org} — <span className="text-info">{item.time}</span>
                            </h6>
                            <p className="card-text">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
            <ResumeDownload/>
        </div>

    )
}

export default Resume
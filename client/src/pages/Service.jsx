import React from 'react'

const Service = () => {
    return (
        <div className="container py-5" data-aos="zoom-out">
            <h3 className="mb-4">What I Offer</h3>

            <div className="row">
                {[
                    {
                        icon: "💻",
                        title: "Full-Stack Web Development",
                        desc: "Responsive websites using MERN stack with clean and efficient code.",
                    },
                    {
                        icon: "🎨",
                        title: "UI/UX Design",
                        desc: "Beautiful interfaces built with Bootstrap, AOS, and animations.",
                    },
                    {
                        icon: "⚙️",
                        title: "API Integration",
                        desc: "RESTful APIs, 3rd party APIs (e.g., email, payment, authentication).",
                    },
                ].map((service, i) => (
                    <div key={i} className="col-md-4 mb-4">
                        <div className="card text-center p-4 shadow-sm h-100">
                            <div className="display-4">{service.icon}</div>
                            <h5 className="mt-3">{service.title}</h5>
                            <p>{service.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Service
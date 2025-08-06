import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Food Recognition App',
      description: 'An AI-powered MERN stack app that recognizes food from images and counts calories.',
      image: './AI-food.PNG',
      link: 'https://your-deployed-app.com',
    },
    {
  title: 'Advocate Connect',
  description: 'A MERN stack-based lawyer-client platform with advanced search, filters, authentication, lawyer profiles, and appointment booking.',
  image: './Advocate-Connect.png',
  link: 'https://advocate-connect.vercel.app/',
},
    {
      title: 'E-Commerce Shoe Store',
      description: 'A full-stack shoe store built using MERN stack with authentication and admin dashboard.',
      image: 'https://via.placeholder.com/400x200',
      link: 'https://your-shoe-store.com',
    },
    {
      title: 'Tourism Trip Booking System',
      description: 'A web app for booking tours with microservices architecture and admin features.',
      image: 'https://via.placeholder.com/400x200',
      link: 'https://your-tour-app.com',
    },
  ];

  return (
    <div className="container py-5" data-aos="fade-up">
      <h2 className="mb-4">My Projects</h2>
      <p className="mb-5">Here are some of my featured projects showcasing frontend, backend, and AI integration.</p>

      <div className="row">
        {projects.map((project, idx) => (
          <div className="col-md-4 mb-4" key={idx}>
            <div className="card h-100 shadow-sm border-0">
              <img
                src={project.image}
                className="card-img-top"
                alt={project.title}
                style={{ objectFit: 'cover', height: '200px' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{project.title}</h5>
                <p className="card-text flex-grow-1">{project.description}</p>
                <a href={project.link} className="btn btn-primary mt-auto" target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;

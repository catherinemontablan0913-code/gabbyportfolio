import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Portfolio",
      description:
        "A personal portfolio website built with React to showcase skills, projects, and personal information. Features a clean black and green design with responsive layout.",
      technologies: ["React", "CSS", "React Router", "Docker"],
      link: "#",
    },
  ];

  return (
    <div className="projects-container">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="technologies">
              <strong>Technologies:</strong> {project.technologies.join(", ")}
            </div>
            <a href={project.link} className="project-link">
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;

import React from "react";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaRobot,
  FaDumbbell,
} from "react-icons/fa";

const projects = [
  {
    title: "Meet Matteo",
    subtitle: "An AI-powered introduction",
    description:
      "An interactive AI-powered application that allows visitors to explore my professional background, technical skills and personal interests through a conversational interface.",
    technologies: ["Python", "Gradio", "LLM", "AI"],
    status: "Live",
    icon: FaRobot,
    links: [
      {
        label: "Live demo",
        url: "https://meet-matteo.onrender.com",
        icon: FaExternalLinkAlt,
      },
    ],
  },
];
// {
//   title: "FitPlatform",
//   subtitle: "Fitness management platform",
//   description:
//     "A personal project focused on designing and building a fitness platform, exploring backend architecture, REST APIs and modern application development.",
//   technologies: ["TypeScript", "Node.js", "Express", "PostgreSQL"],
//   status: "In development",
//   icon: FaDumbbell,
//   links: [
//     {
//       label: "GitHub",
//       url: "https://github.com/matteomelotti/fitplatform",
//       icon: FaGithub,
//     },
//   ],
// },

const Projects = () => {
  return (
    <section className="section projects-section" id="projects">
      <div className="container projects-container">
        <span className="projects-heading">PROJECTS</span>

        <div className="projects-grid">
          {projects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <article className="project-card">
                <div className="project-card-top">
                  <div className="project-icon">
                    <ProjectIcon />
                  </div>

                  <span className="project-status">{project.status}</span>
                </div>

                <div className="project-content">
                  <h2>{project.title}</h2>
                  <h3>{project.subtitle}</h3>

                  <p>{project.description}</p>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.links.map((link) => {
                    const LinkIcon = link.icon;

                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                        <LinkIcon />
                      </a>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

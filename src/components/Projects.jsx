import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiFolder, FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-section section">
      <div className="container">
        <h2 className="section-title text-gradient">Featured Projects</h2>
        
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <div key={project.id} className="project-card glass-panel">
              <div className="project-header">
                <FiFolder className="folder-icon" />
                <div className="project-links">
                  <FiGithub className="icon-link" />
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <FiExternalLink className="icon-link" />
                    </a>
                  ) : (
                    <FiExternalLink className="icon-link" />
                  )}
                </div>
              </div>
              
              <h3 className="project-title">{project.title}</h3>
              <p className="project-tech">{project.techStack}</p>
              
              <ul className="project-desc">
                {project.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

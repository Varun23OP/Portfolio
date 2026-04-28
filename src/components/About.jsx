import React from 'react';
import { portfolioData } from '../data/portfolioData';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <h2 className="section-title text-gradient">About Me</h2>
        
        <div className="about-content glass-panel">
          <div className="about-text">
            <p>{portfolioData.summary}</p>
          </div>
          
          <div className="about-details">
            <div className="detail-item">
              <span className="label">Name:</span>
              <span className="value">{portfolioData.name}</span>
            </div>
            <div className="detail-item">
              <span className="label">Location:</span>
              <span className="value">{portfolioData.location}</span>
            </div>
            <div className="detail-item">
              <span className="label">Email:</span>
              <span className="value">{portfolioData.email}</span>
            </div>
            <div className="detail-item">
              <span className="label">Languages:</span>
              <span className="value">{portfolioData.languages.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

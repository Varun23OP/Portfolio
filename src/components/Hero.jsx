import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section section">
      <div className="hero-container container">
        <div className="hero-content animate-fade-in">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name text-gradient">{portfolioData.name}</h1>
          <h2 className="hero-role">{portfolioData.role}</h2>
          <p className="hero-desc">
            Passionate about data-driven solutions and building impactful software. 
            Currently specializing in Big Data Analytics.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight className="ml-2" />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image glass-panel">
            <img src="/profile.png" alt={portfolioData.name} />
          </div>
          <div className="glow-effect"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

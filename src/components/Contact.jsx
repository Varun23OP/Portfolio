import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  return (
    <footer id="contact" className="contact-section section">
      <div className="container">
        <h2 className="section-title text-gradient">Get In Touch</h2>
        
        <div className="contact-content glass-panel">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p className="contact-desc">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <FiMail className="info-icon" />
                <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
              </div>
              <div className="info-item">
                <FiPhone className="info-icon" />
                <a href={`tel:${portfolioData.phone}`}>{portfolioData.phone}</a>
              </div>
              <div className="info-item">
                <FiMapPin className="info-icon" />
                <span>{portfolioData.location}</span>
              </div>
            </div>
          </div>
          
          <div className="social-links">
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="social-btn glass-panel">
              <FiGithub />
              <span>GitHub</span>
            </a>
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn glass-panel">
              <FiLinkedin />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          <p className="built-with">Built with React & Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;

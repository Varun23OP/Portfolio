import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiAward } from 'react-icons/fi';
import './Certifications.css';

const Certifications = () => {
  return (
    <section id="certifications" className="certifications-section section">
      <div className="container">
        <h2 className="section-title text-gradient">Certifications</h2>
        
        <div className="cert-grid">
          {portfolioData.certifications.map((cert, index) => (
            <div key={index} className="cert-card glass-panel">
              <FiAward className="cert-icon text-gradient" />
              <p className="cert-title">{cert}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

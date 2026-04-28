import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiBriefcase, FiBook } from 'react-icons/fi';
import './ExperienceEducation.css';

const TimelineItem = ({ data, type }) => (
  <div className="timeline-item">
    <div className="timeline-dot text-gradient">
      {type === 'exp' ? <FiBriefcase /> : <FiBook />}
    </div>
    <div className="timeline-content glass-panel">
      <div className="timeline-header">
        <h3 className="timeline-title">{type === 'exp' ? data.role : data.degree}</h3>
        <span className="timeline-duration">{data.duration}</span>
      </div>
      <h4 className="timeline-org">{type === 'exp' ? data.company : data.institution}</h4>
      <p className="timeline-loc">{data.location}</p>
      
      {data.description && (
        <ul className="timeline-desc">
          {data.description.map((desc, i) => (
            <li key={i}>{desc}</li>
          ))}
        </ul>
      )}
      
      {data.cgpa && (
        <p className="timeline-cgpa">CGPA: <span>{data.cgpa}</span></p>
      )}
    </div>
  </div>
);

const ExperienceEducation = () => {
  return (
    <section id="experience" className="timeline-section section">
      <div className="container">
        <div className="timeline-grid">
          <div className="timeline-column">
            <h2 className="section-title text-gradient">Experience</h2>
            <div className="timeline">
              {portfolioData.experience.map(exp => (
                <TimelineItem key={exp.id} data={exp} type="exp" />
              ))}
            </div>
          </div>
          
          <div className="timeline-column">
            <h2 className="section-title text-gradient">Education</h2>
            <div className="timeline">
              {portfolioData.education.map(edu => (
                <TimelineItem key={edu.id} data={edu} type="edu" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;

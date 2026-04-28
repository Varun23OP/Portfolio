import React from 'react';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const SkillCategory = ({ title, skills }) => (
  <div className="skill-category glass-panel">
    <h3>{title}</h3>
    <div className="skills-grid">
      {skills.map((skill, index) => (
        <span key={index} className="skill-badge">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const { languages, databases, coreConcepts, softSkills, other } = portfolioData.skills;

  return (
    <section id="skills" className="skills-section section">
      <div className="container">
        <h2 className="section-title text-gradient">Technical & Soft Skills</h2>
        
        <div className="skills-container">
          <SkillCategory title="Programming Languages" skills={languages} />
          <SkillCategory title="Databases" skills={databases} />
          <SkillCategory title="Core Concepts" skills={coreConcepts} />
          <SkillCategory title="Soft Skills" skills={softSkills} />
          <SkillCategory title="Other Activities" skills={other} />
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FaBuilding, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './pages.css';

const ExperiencePage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Corporate DBA', 'Community Leadership', 'Social Impact'];

  const filteredExperience = filter === 'All'
    ? portfolioData.experience
    : portfolioData.experience.filter((exp) => exp.category === filter);

  return (
    <div className="page-container experience-page">
      <div className="page-header">
        <span className="page-badge">career_roadmap.sql</span>
        <h1 className="page-title">Work Experience & Leadership</h1>
        <p className="page-subtitle">
          Professional database administration roles, event leadership in cloud communities, and social outreach initiatives.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`btn-secondary ${filter === cat ? 'active-filter-btn' : ''}`}
            style={{
              borderColor: filter === cat ? 'var(--cyan)' : 'var(--border)',
              background: filter === cat ? 'rgba(89, 194, 192, 0.1)' : 'var(--surface-2)',
              color: filter === cat ? 'var(--cyan)' : 'var(--text-dim)',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Timeline List */}
      <div className="timeline-container" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {filteredExperience.map((item) => (
          <div key={item.id} className="sql-card experience-card" style={{ borderLeft: item.status === 'active' ? '4px solid var(--green)' : '4px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <div>
                <span className="card-tag">{item.category}</span>
                <h2 style={{ margin: '6px 0 4px 0', fontSize: '22px', color: 'var(--text)' }}>
                  {item.role}
                </h2>
                <div style={{ fontSize: '16px', color: 'var(--amber)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaBuilding /> {item.org}
                </div>
              </div>

              <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                <div style={{ color: 'var(--cyan)', display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
                  <FaCalendarAlt /> {item.when}
                </div>
                <div style={{ color: 'var(--text-faint)', display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end', marginTop: '4px' }}>
                  <FaMapMarkerAlt /> {item.location}
                </div>
                {item.status === 'active' && (
                  <span style={{ display: 'inline-block', marginTop: '8px', color: 'var(--green)', background: 'rgba(126, 231, 135, 0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>
                    ● ACTIVE ROLE
                  </span>
                )}
              </div>
            </div>

            <div style={{ marginTop: '16px' }}>
              <h3 style={{ fontSize: '14px', color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>
                -- Key Responsibilities & Contributions:
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)', fontSize: '14px', lineHeight: '1.7' }}>
                {item.bullets.map((b, idx) => (
                  <li key={idx} style={{ marginBottom: '8px' }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperiencePage;

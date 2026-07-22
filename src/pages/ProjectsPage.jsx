import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { FaSearch, FaArrowRight, FaCode, FaExternalLinkAlt } from 'react-icons/fa';
import './pages.css';

const ProjectsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web & Fullstack', 'C/C++ & Systems', 'Java & Database'];

  const filteredProjects = portfolioData.projects.filter((proj) => {
    const matchesCategory = activeCategory === 'All' || proj.category === activeCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container projects-page">
      <div className="page-header">
        <span className="page-badge">projects_catalog.sql</span>
        <h1 className="page-title">Engineering Projects</h1>
        <p className="page-subtitle">
          Explore software systems, database projects, web portals, and low-level C/C++ console applications.
        </p>
      </div>

      {/* Search & Filter Control Bar */}
      <div style={{ background: 'var(--surface)', padding: '20px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: '32px' }}>
        <div className="projects-filter-bar">
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
            <input
              type="text"
              placeholder="Search by project name or tech (e.g. SQL, C++, React)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px 10px 40px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                color: 'var(--text)',
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  cursor: 'pointer',
                  border: activeCategory === cat ? '1px solid var(--cyan)' : '1px solid var(--border)',
                  background: activeCategory === cat ? 'rgba(89, 194, 192, 0.1)' : 'var(--surface-2)',
                  color: activeCategory === cat ? 'var(--cyan)' : 'var(--text-dim)',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="sql-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <FaCode size={40} className="text-amber" style={{ marginBottom: '16px' }} />
          <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)' }}>0 rows returned</h3>
          <p style={{ color: 'var(--text-dim)', margin: 0 }}>
            No projects matched query criteria <span style={{ color: 'var(--cyan)' }}>"{searchTerm}"</span>. Try adjusting your search term.
          </p>
        </div>
      ) : (
        <div className="card-grid">
          {filteredProjects.map((proj) => (
            <div key={proj.id} className="sql-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="card-tag">{proj.category}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-faint)' }}>
                  SELECT #{proj.id}
                </span>
              </div>

              <h2 className="card-title">{proj.title}</h2>
              <p className="card-desc">{proj.desc}</p>

              <div className="tag-pills">
                {proj.tags.map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
                <Link to={`/projects/${proj.id}`} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Deep Dive <FaArrowRight />
                </Link>
                {proj.linkUrl && (
                  <a href={proj.linkUrl} target="_blank" rel="noreferrer" className="btn-secondary" aria-label="External Link">
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;

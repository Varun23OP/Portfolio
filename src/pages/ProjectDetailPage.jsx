import { useParams, Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { FaArrowLeft, FaArrowRight, FaCheckCircle, FaExternalLinkAlt, FaGithub, FaDatabase } from 'react-icons/fa';
import './pages.css';

const ProjectDetailPage = () => {
  const { id } = useParams();

  const projectIndex = portfolioData.projects.findIndex((p) => p.id === id);
  const project = portfolioData.projects[projectIndex];

  if (!project) {
    return (
      <div className="page-container">
        <Link to="/projects" className="back-link">
          <FaArrowLeft /> Back to projects catalog
        </Link>
        <div className="sql-card" style={{ padding: '48px', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--amber)' }}>ERROR 404: PROJECT_NOT_FOUND</h2>
          <p style={{ color: 'var(--text-dim)' }}>No project record matching ID '{id}' was located in database catalog.</p>
          <Link to="/projects" className="btn-primary" style={{ marginTop: '16px' }}>
            Return to Projects
          </Link>
        </div>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? portfolioData.projects[projectIndex - 1] : null;
  const nextProject = projectIndex < portfolioData.projects.length - 1 ? portfolioData.projects[projectIndex + 1] : null;

  return (
    <div className="page-container project-detail-page">
      <Link to="/projects" className="back-link">
        <FaArrowLeft /> /projects/{project.queryName}
      </Link>

      <div className="page-header" style={{ marginBottom: '24px' }}>
        <span className="page-badge">{project.category}</span>
        <h1 className="page-title">{project.title}</h1>
        <div className="tag-pills" style={{ marginTop: '12px' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="pill">{tag}</span>
          ))}
        </div>
      </div>

      {/* Main Details Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '28px' }}>
        {/* Overview Box */}
        <div className="sql-card">
          <h2 style={{ fontSize: '20px', color: 'var(--amber)', marginTop: 0 }}>
            -- Project Overview & Objective
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text)', lineHeight: '1.7' }}>
            {project.longDesc || project.desc}
          </p>

          {project.linkUrl && (
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
              <a href={project.linkUrl} target="_blank" rel="noreferrer" className="btn-primary">
                Live Preview / Repo <FaExternalLinkAlt />
              </a>
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                  GitHub Code <FaGithub />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Features Box */}
        {project.features && (
          <div className="sql-card" style={{ borderLeft: '4px solid var(--cyan)' }}>
            <h2 style={{ fontSize: '20px', color: 'var(--cyan)', marginTop: 0 }}>
              Key System Features
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              {project.features.map((feat, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <FaCheckCircle className="text-cyan" style={{ marginTop: '4px', flexShrink: 0 }} />
                  <span style={{ fontSize: '14px', color: 'var(--text)', lineHeight: '1.5' }}>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture & Database Schema */}
        {project.schemaCode && (
          <div className="sql-card" style={{ borderLeft: '4px solid var(--purple)' }}>
            <h2 style={{ fontSize: '20px', color: 'var(--purple)', marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaDatabase /> Technical Architecture & Data Schema
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginBottom: '12px' }}>
              {project.architectureNotes}
            </p>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-faint)', marginBottom: '6px' }}>
              schema_preview.sql:
            </div>
            <pre className="code-block">{project.schemaCode}</pre>
          </div>
        )}
      </div>

      {/* Prev / Next Project Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '48px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
        {prevProject ? (
          <Link to={`/projects/${prevProject.id}`} className="btn-secondary">
            <FaArrowLeft /> Prev: {prevProject.title}
          </Link>
        ) : (
          <div></div>
        )}

        {nextProject ? (
          <Link to={`/projects/${nextProject.id}`} className="btn-secondary">
            Next: {nextProject.title} <FaArrowRight />
          </Link>
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailPage;

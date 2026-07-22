import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { portfolioData } from '../data/portfolioData';
import { FaArrowRight, FaDatabase, FaLaptopCode, FaAward, FaBriefcase } from 'react-icons/fa';
import './pages.css';

const HomePage = () => {
  return (
    <div className="page-container home-page">
      {/* Hero Terminal Header */}
      <Hero />

      {/* Quick Stats Bar */}
      <section className="home-stats-bar">
        <div className="stat-card">
          <FaDatabase className="stat-icon text-amber" />
          <div className="stat-number">Reliance DBA</div>
          <div className="stat-label">Enterprise SQL DBA Intern</div>
        </div>

        <div className="stat-card">
          <FaLaptopCode className="stat-icon text-cyan" />
          <div className="stat-number">4+ Core Systems</div>
          <div className="stat-label">C++, Java DBMS, Web & SQL</div>
        </div>

        <div className="stat-card">
          <FaAward className="stat-icon text-purple" />
          <div className="stat-number">8+ Credentials</div>
          <div className="stat-label">Cisco, IBM & Skills Network</div>
        </div>

        <div className="stat-card">
          <FaBriefcase className="stat-icon text-green" />
          <div className="stat-number">AWS Cloud Club</div>
          <div className="stat-label">Event Manager @ Ganpat Univ</div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="home-section">
        <div className="section-head-bar">
          <div>
            <span className="page-badge">featured_projects.sql</span>
            <h2 className="section-title">Selected Engineering Work</h2>
          </div>
          <Link to="/projects" className="link-with-arrow">
            View All Projects <FaArrowRight />
          </Link>
        </div>

        <div className="card-grid">
          {portfolioData.projects.map((proj) => (
            <div key={proj.id} className="sql-card project-home-card">
              <span className="card-tag">{proj.category}</span>
              <h3 className="card-title">{proj.title}</h3>
              <p className="card-desc">{proj.desc}</p>
              
              <div className="tag-pills">
                {proj.tags.map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>

              <div className="card-actions" style={{ marginTop: '20px' }}>
                <Link to={`/projects/${proj.id}`} className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                  View Full Details <FaArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Bio Snippet */}
      <section className="home-section bio-snippet-box">
        <div className="bio-content">
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
            <img
              src="/profile.png"
              alt="Varun Vishwakarma"
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                border: '2px solid var(--amber)',
                boxShadow: '0 0 12px rgba(232, 163, 61, 0.25)',
                objectFit: 'cover'
              }}
            />
            <div>
              <span className="page-badge" style={{ marginBottom: '4px' }}>executive_summary.md</span>
              <h2 style={{ margin: '4px 0 0 0', fontSize: '22px' }}>SQL Database Administrator & Big Data Specialist</h2>
            </div>
          </div>

          <p>{portfolioData.about[0]}</p>
          <p>{portfolioData.about[1]}</p>
          
          <div className="bio-buttons">
            <Link to="/about" className="btn-primary">
              Read Full Bio & Academic Profile <FaArrowRight />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

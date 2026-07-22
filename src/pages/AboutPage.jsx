import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { FaGraduationCap, FaLanguage, FaTableTennis, FaMusic, FaCloud, FaArrowRight } from 'react-icons/fa';
import './pages.css';

const AboutPage = () => {
  return (
    <div className="page-container about-page">
      <div className="page-header">
        <span className="page-badge">about_me.sql</span>
        <h1 className="page-title">About Varun Vishwakarma</h1>
        <p className="page-subtitle">
          Computer Science Engineering Student, SQL Database Administrator Intern at Reliance Industries, and Cloud Community Manager.
        </p>
      </div>

      {/* Bio Grid */}
      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
        {/* Main Narrative with Profile Avatar */}
        <div className="sql-card">
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
            <img
              src="/profile.png"
              alt="Varun Vishwakarma"
              style={{
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                border: '2px solid var(--amber)',
                boxShadow: '0 0 16px rgba(232, 163, 61, 0.2)',
                objectFit: 'cover'
              }}
            />
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '24px', color: 'var(--amber)', margin: '0 0 6px 0' }}>
                Varun Vishwakarma
              </h2>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--cyan)' }}>
                B.Tech CSE (Big Data Analytics) · Ex-Reliance SQL DBA
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-faint)', marginTop: '4px' }}>
                Ahmedabad / Jamnagar, Gujarat, India
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: '18px', color: 'var(--text)', marginTop: '20px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
            -- Professional Overview & Philosophy
          </h2>
          {portfolioData.about.map((paragraph, idx) => (
            <p key={idx} style={{ fontSize: '15px', color: 'var(--text)', lineHeight: '1.7', marginBottom: '16px' }}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Education Highlight Card */}
        <div className="sql-card" style={{ borderLeft: '4px solid var(--cyan)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <FaGraduationCap size={28} className="text-cyan" />
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--text)' }}>
                {portfolioData.education.degree}
              </h2>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-dim)' }}>
                {portfolioData.education.institution} · {portfolioData.education.location}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', margin: '20px 0' }}>
            <div style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: '6px', fontFamily: 'var(--font-mono)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-faint)' }}>Duration</div>
              <div style={{ color: 'var(--text)', fontWeight: 600 }}>{portfolioData.education.duration}</div>
            </div>
            <div style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: '6px', fontFamily: 'var(--font-mono)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-faint)' }}>CGPA</div>
              <div style={{ color: 'var(--amber)', fontWeight: 700, fontSize: '16px' }}>{portfolioData.education.cgpa} / 10.0</div>
            </div>
          </div>

          <h3 style={{ fontSize: '15px', color: 'var(--amber)', marginBottom: '12px' }}>Relevant Coursework:</h3>
          <div className="tag-pills">
            {portfolioData.education.coursework.map((course) => (
              <span key={course} className="pill" style={{ borderColor: 'var(--cyan)' }}>
                {course}
              </span>
            ))}
          </div>
        </div>

        {/* Community & Leadership Card */}
        <div className="sql-card" style={{ borderLeft: '4px solid var(--purple)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <FaCloud size={28} className="text-purple" />
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--text)' }}>
                Leadership & Cloud Community
              </h2>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-dim)' }}>
                Event Manager — AWS Cloud Club, Ganpat University
              </div>
            </div>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '14px', lineHeight: '1.6' }}>
            As Event Manager for the official AWS Cloud Club at Ganpat University, I organize technical hands-on workshops, cloud certification guidance sessions, and speaker events for student developers.
          </p>
        </div>

        {/* Interests & Languages Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {/* Languages */}
          <div className="sql-card">
            <h3 style={{ fontSize: '18px', color: 'var(--text)', marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaLanguage className="text-cyan" /> Spoken Languages
            </h3>
            <div className="tag-pills">
              {portfolioData.languages.map((lang) => (
                <span key={lang} className="pill" style={{ fontSize: '14px', padding: '6px 12px' }}>
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Hobbies & Research */}
          <div className="sql-card">
            <h3 style={{ fontSize: '18px', color: 'var(--text)', marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaMusic className="text-amber" /> Research & Athletics
            </h3>
            <div style={{ fontSize: '14px', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaMusic className="text-purple" /> AI Research: Symbolic Music generation
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaTableTennis className="text-green" /> Sports: Table Tennis & Badminton Player
              </div>
            </div>
          </div>
        </div>

        {/* Next Call to Action */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
          <Link to="/experience" className="btn-primary">
            Explore Experience Roadmap <FaArrowRight />
          </Link>
          <Link to="/skills" className="btn-secondary">
            View Technical Skills
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

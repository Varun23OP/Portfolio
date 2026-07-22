import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FaCopy, FaCheck } from 'react-icons/fa';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('engineer');
  const [copied, setCopied] = useState(false);

  const queryPresets = {
    engineer: {
      query: "SELECT * FROM engineers WHERE name = 'Varun Vishwakarma';",
      result: [
        { key: "name", value: "Varun Vishwakarma" },
        { key: "role", value: "Ex-Reliance SQL DBA · Data Analyst · Big Data CSE" },
        { key: "location", value: "Ahmedabad / Jamnagar, Gujarat, India" },
        { key: "university", value: "Ganpat University (B.Tech CSE - 7.20 CGPA)" },
        { key: "status", value: "Available for Database & Analytics Roles" }
      ]
    },
    skills: {
      query: "SELECT category, count(*) FROM skills GROUP BY category;",
      result: [
        { key: "databases", value: "SQL Server, T-SQL, MySQL, DBMS, Performance Tuning" },
        { key: "languages", value: "C, C++, Java, Python, JavaScript, SQL" },
        { key: "cloud_networking", value: "AWS Academy Graduate, CCNA Networks" },
        { key: "soft_skills", value: "Problem Solving, Leadership, Event Management" }
      ]
    },
    experience: {
      query: "SELECT role, company, duration FROM experience ORDER BY date DESC;",
      result: [
        { key: "role_1", value: "SQL Database Administrator @ Reliance Industries (May-Jul 2026)" },
        { key: "role_2", value: "Event Manager @ AWS Cloud Club (Mar 2026 — Present)" },
        { key: "role_3", value: "Community Advocacy Intern @ Jivanamasteya NGO (Jun 2025)" }
      ]
    }
  };

  const currentPreset = queryPresets[activeTab];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="hero">
      <div className="console">
        <div className="console-tab">
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span className="filename">{portfolioData.console.filename}</span>
            <span style={{ fontSize: '11px', color: 'var(--green)' }}>● {portfolioData.console.status}</span>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => setActiveTab('engineer')}
              style={{
                background: activeTab === 'engineer' ? 'var(--amber)' : 'var(--surface-2)',
                color: activeTab === 'engineer' ? '#0b0e14' : 'var(--text-dim)',
                border: 'none',
                padding: '2px 8px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              engineer.sql
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              style={{
                background: activeTab === 'skills' ? 'var(--cyan)' : 'var(--surface-2)',
                color: activeTab === 'skills' ? '#0b0e14' : 'var(--text-dim)',
                border: 'none',
                padding: '2px 8px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              skills.sql
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              style={{
                background: activeTab === 'experience' ? 'var(--purple)' : 'var(--surface-2)',
                color: activeTab === 'experience' ? '#0b0e14' : 'var(--text-dim)',
                border: 'none',
                padding: '2px 8px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              history.sql
            </button>
          </div>
        </div>

        <div className="console-body">
          <div className="console-line">
            &gt;{' '}
            <span style={{ color: 'var(--cyan)', fontWeight: 600 }}>
              {currentPreset.query}
            </span>
          </div>

          <div className="result show" id="result-block" style={{ marginTop: '12px' }}>
            {currentPreset.result.map((row, idx) => (
              <div className="result-row" key={idx}>
                <span className="result-key">{row.key}</span>
                <span className="result-val">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h1 className="name">{portfolioData.name}</h1>
      <p className="role">
        B.Tech CSE (Big Data Analytics)
        <span className="sep">/</span>
        SQL Database Administrator
        <span className="sep">/</span>
        Data Analyst
      </p>

      <div className="hero-cta" style={{ gap: '12px' }}>
        <a className="btn btn-primary" href={`mailto:${portfolioData.email}`}>
          Email me
        </a>
        <button className="btn btn-ghost" onClick={handleCopyEmail} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          {copied ? <><FaCheck className="text-green" /> Copied Email</> : <><FaCopy /> Copy Email</>}
        </button>
        <a
          className="btn btn-ghost"
          href={portfolioData.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
        <a
          className="btn btn-ghost"
          href={portfolioData.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn ↗
        </a>
      </div>
    </header>
  );
};

export default Hero;

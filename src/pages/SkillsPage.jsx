import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FaTerminal, FaCertificate, FaExternalLinkAlt, FaCheck, FaSearch } from 'react-icons/fa';
import './pages.css';

const SkillsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [queryInput, setQueryInput] = useState("SELECT * FROM skills;");
  const [searchFilter, setSearchFilter] = useState('');

  const handleQueryChange = (category, queryStr) => {
    setSelectedCategory(category);
    setQueryInput(queryStr);
  };

  const handleCustomQuery = (e) => {
    const val = e.target.value;
    setQueryInput(val);

    const lower = val.toLowerCase();
    if (lower.includes("programming")) setSelectedCategory('programming');
    else if (lower.includes("database")) setSelectedCategory('database');
    else if (lower.includes("core_concepts")) setSelectedCategory('core_concepts');
    else if (lower.includes("soft_skills")) setSelectedCategory('soft_skills');
    else if (lower.includes("events_and_sports")) setSelectedCategory('events_and_sports');
    else if (lower.includes("research")) setSelectedCategory('research');
    else setSelectedCategory('ALL');
  };

  const filteredSchemas = (selectedCategory === 'ALL'
    ? portfolioData.skillsSchema
    : portfolioData.skillsSchema.filter((item) => item.head === selectedCategory)
  ).map((schema) => {
    if (!searchFilter.trim()) return schema;
    const matchingChips = schema.chips.filter((chip) =>
      chip.toLowerCase().includes(searchFilter.toLowerCase())
    );
    return { ...schema, chips: matchingChips };
  }).filter((schema) => schema.chips.length > 0);

  return (
    <div className="page-container skills-page">
      <div className="page-header">
        <span className="page-badge">skills_matrix.sql</span>
        <h1 className="page-title">Skills & Credentials</h1>
        <p className="page-subtitle">
          Database administration, programming languages, core computer science concepts, and verified certifications.
        </p>
      </div>

      {/* Interactive SQL Skill Console */}
      <div className="sql-card" style={{ marginBottom: '40px', background: '#080a0f', borderLeft: '4px solid var(--amber)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--amber)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaTerminal /> Live Interactive SQL Skill Console
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--green)' }}>
            ● status: connected
          </span>
        </div>

        {/* Editable SQL Input */}
        <div style={{ background: 'var(--surface-2)', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--amber)', fontSize: '14px', fontWeight: 600 }}>&gt;</span>
          <input
            type="text"
            value={queryInput}
            onChange={handleCustomQuery}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--cyan)',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px'
            }}
          />
        </div>

        {/* Query Presets */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => handleQueryChange('ALL', "SELECT * FROM skills;")}
            style={{
              padding: '6px 12px',
              borderRadius: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              cursor: 'pointer',
              border: selectedCategory === 'ALL' ? '1px solid var(--amber)' : '1px solid var(--border)',
              background: selectedCategory === 'ALL' ? 'rgba(232, 163, 61, 0.15)' : 'var(--surface-2)',
              color: selectedCategory === 'ALL' ? 'var(--amber)' : 'var(--text-dim)'
            }}
          >
            SELECT * (ALL)
          </button>
          {portfolioData.skillsSchema.map((cat) => (
            <button
              key={cat.head}
              onClick={() => handleQueryChange(cat.head, `SELECT * FROM skills WHERE category = '${cat.head}';`)}
              style={{
                padding: '6px 12px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                cursor: 'pointer',
                border: selectedCategory === cat.head ? '1px solid var(--cyan)' : '1px solid var(--border)',
                background: selectedCategory === cat.head ? 'rgba(89, 194, 192, 0.15)' : 'var(--surface-2)',
                color: selectedCategory === cat.head ? 'var(--cyan)' : 'var(--text-dim)'
              }}
            >
              WHERE category = '{cat.head}'
            </button>
          ))}
        </div>
      </div>

      {/* Real-time Skill Keyword Filter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <h2 style={{ fontSize: '22px', color: 'var(--text)', margin: 0 }}>
          Skill Datasets ({filteredSchemas.length} categories)
        </h2>

        <div style={{ position: 'relative', width: '260px' }}>
          <FaSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', fontSize: '13px' }} />
          <input
            type="text"
            placeholder="Filter skills (e.g. SQL, Python)..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 12px 6px 34px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text)',
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Rendered Skill Schema Tables */}
      {filteredSchemas.length === 0 ? (
        <div className="sql-card" style={{ textAlign: 'center', padding: '32px', marginBottom: '60px' }}>
          <p style={{ color: 'var(--text-dim)', margin: 0 }}>No skills matched criteria <span style={{ color: 'var(--amber)' }}>"{searchFilter}"</span></p>
        </div>
      ) : (
        <div className="card-grid" style={{ marginBottom: '60px' }}>
          {filteredSchemas.map((schema) => (
            <div key={schema.head} className="sql-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--amber)', fontFamily: 'var(--font-mono)' }}>
                  {schema.head}
                </h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--purple)' }}>
                  {schema.type}
                </span>
              </div>

              <div className="tag-pills" style={{ marginTop: '16px' }}>
                {schema.chips.map((chip) => (
                  <span key={chip} className="pill" style={{ padding: '6px 12px', fontSize: '13px' }}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications Section */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <span className="page-badge">verified_credentials.sql</span>
        <h2 style={{ fontSize: '28px', color: 'var(--text)', margin: '8px 0 0 0' }}>
          Certifications & Professional Badges
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {portfolioData.certifications.map((cert, idx) => (
          <div key={idx} className="sql-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <FaCertificate className="text-amber" size={20} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-faint)' }}>
                  ID #{idx + 101}
                </span>
              </div>
              <h3 style={{ fontSize: '16px', color: 'var(--text)', margin: '0 0 8px 0', lineHeight: '1.4' }}>
                {cert.name}
              </h3>
              {cert.issuer && (
                <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginBottom: '16px' }}>
                  Issued by: {cert.issuer}
                </div>
              )}
            </div>

            {cert.url ? (
              <a
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ justifyContent: 'center', marginTop: '12px', fontSize: '13px' }}
              >
                Verify Credential <FaExternalLinkAlt />
              </a>
            ) : (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--green)', marginTop: '12px' }}>
                <FaCheck /> Certificate Completed
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsPage;

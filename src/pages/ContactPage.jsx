import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaTerminal } from 'react-icons/fa';
import './pages.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-container contact-page">
      <div className="page-header">
        <span className="page-badge">connect.sql</span>
        <h1 className="page-title">Get In Touch</h1>
        <p className="page-subtitle">
          Have a question, database project, or internship opportunity? Drop a message directly to my console inbox.
        </p>
      </div>

      <div className="contact-grid">
        {/* Contact Information & Channels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="sql-card">
            <h2 style={{ fontSize: '20px', color: 'var(--amber)', marginTop: 0 }}>
              -- Contact Information
            </h2>
            <p style={{ color: 'var(--text-dim)', fontSize: '14px', lineHeight: '1.6' }}>
              Feel free to connect regarding SQL database administration, big data analytics, hackathons, or software development.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
              <a href={`mailto:${portfolioData.email}`} className="system-info-item" style={{ textDecoration: 'none' }}>
                <span className="info-key" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaEnvelope className="text-cyan" /> Direct Email:
                </span>
                <span className="info-val" style={{ color: 'var(--cyan)' }}>{portfolioData.email}</span>
              </a>

              <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="system-info-item" style={{ textDecoration: 'none' }}>
                <span className="info-key" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaLinkedin className="text-purple" /> LinkedIn Profile:
                </span>
                <span className="info-val">linkedin.com/in/varun-vishwakarma</span>
              </a>

              <a href={portfolioData.github} target="_blank" rel="noreferrer" className="system-info-item" style={{ textDecoration: 'none' }}>
                <span className="info-key" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaGithub className="text-green" /> GitHub Repository:
                </span>
                <span className="info-val">github.com/Varun23OP</span>
              </a>

              <div className="system-info-item">
                <span className="info-key" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaMapMarkerAlt className="text-amber" /> Base Location:
                </span>
                <span className="info-val">{portfolioData.footer.location}</span>
              </div>
            </div>
          </div>

          {/* Terminal Statement */}
          <div className="sql-card" style={{ background: '#080a0f', borderLeft: '4px solid var(--green)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-faint)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaTerminal className="text-green" /> query_execution.sql
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--green)' }}>
              INSERT INTO conversations (name, email, timestamp)<br />
              VALUES ('{formData.name || 'guest'}', '{formData.email || 'user@domain.com'}', NOW());
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="sql-card">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <FaCheckCircle size={48} className="text-green" style={{ marginBottom: '16px' }} />
              <h2 style={{ color: 'var(--text)', margin: '0 0 8px 0' }}>Transaction Committed!</h2>
              <p style={{ color: 'var(--text-dim)', fontSize: '14px', lineHeight: '1.6' }}>
                Thank you, <strong style={{ color: 'var(--amber)' }}>{formData.name}</strong>. Your message has been inserted into the conversation queue. I'll get back to you shortly at <span style={{ color: 'var(--cyan)' }}>{formData.email}</span>.
              </p>
              <button
                onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                className="btn-secondary"
                style={{ marginTop: '20px' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '20px', color: 'var(--text)', marginTop: 0 }}>Send Message</h2>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '6px' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Smith"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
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

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '6px' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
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

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '6px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Database Consultation / Project Opportunity"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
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

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '6px' }}>
                  Message Content *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your query or project details here..."
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    borderRadius: '6px',
                    color: 'var(--text)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '8px' }}>
                Execute INSERT Statement <FaPaperPlane />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

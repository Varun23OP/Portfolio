import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="app-footer">
      <div className="wrap">
        <div className="footer-terminal-box">
          <div className="footer-comment">{portfolioData.footer.queryComment}</div>
          <div className="footer-sql">{portfolioData.footer.sqlInsert}</div>
          <div className="footer-status-tag">
            <span className="status-dot"></span> 1 row affected · query executed cleanly
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col brand-col">
            <h3 className="footer-logo">
              varun<span className="dot">.sql</span>
            </h3>
            <p className="footer-bio">
              SQL Database Administrator & Data Analytics Specialist. Building resilient database systems, scalable queries, and software solutions.
            </p>
            <div className="footer-socials">
              <a href={portfolioData.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href={`mailto:${portfolioData.email}`} aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="footer-col links-col">
            <h4 className="footer-heading">sitemap.sql</h4>
            <ul className="footer-links">
              <li><Link to="/">/ home</Link></li>
              <li><Link to="/about">/ about</Link></li>
              <li><Link to="/experience">/ experience</Link></li>
              <li><Link to="/projects">/ projects</Link></li>
              <li><Link to="/skills">/ skills & certs</Link></li>
              <li><Link to="/contact">/ contact</Link></li>
            </ul>
          </div>

          <div className="footer-col info-col">
            <h4 className="footer-heading">system_info</h4>
            <div className="system-info-item">
              <span className="info-key">Location:</span>
              <span className="info-val">{portfolioData.footer.location}</span>
            </div>
            <div className="system-info-item">
              <span className="info-key">Status:</span>
              <span className="info-val text-green">Ex-Reliance SQL DBA</span>
            </div>
            <div className="system-info-item">
              <span className="info-key">University:</span>
              <span className="info-val">Ganpat University (B.Tech CSE)</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} {portfolioData.name}. All systems operational.
          </div>
          <button className="back-top-btn" onClick={scrollToTop} aria-label="Back to top">
            top <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

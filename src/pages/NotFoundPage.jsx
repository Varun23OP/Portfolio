import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome, FaFolderOpen } from 'react-icons/fa';
import './pages.css';

const NotFoundPage = () => {
  return (
    <div className="page-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="sql-card" style={{ maxWidth: '600px', width: '100%', padding: '48px 32px', textAlign: 'center', borderLeft: '4px solid var(--amber)' }}>
        <FaExclamationTriangle size={56} className="text-amber" style={{ marginBottom: '20px' }} />
        
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--amber)', fontSize: '14px', marginBottom: '8px' }}>
          ERROR 404: TABLE_OR_ROUTE_NOT_FOUND
        </div>

        <h1 style={{ fontSize: '28px', color: 'var(--text)', margin: '0 0 12px 0' }}>
          Query Path Invalid
        </h1>

        <p style={{ color: 'var(--text-dim)', fontSize: '15px', lineHeight: '1.6', marginBottom: '28px' }}>
          The requested URL path does not exist in the route schema or catalog index.
        </p>

        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-primary">
            <FaHome /> Return to Home
          </Link>
          <Link to="/projects" className="btn-secondary">
            <FaFolderOpen /> Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;

import { portfolioData } from '../data/portfolioData';

const Certifications = () => {
  return (
    <section id="certifications">
      <p className="eyebrow reveal">select * from certifications</p>
      <h2 className="section-title reveal">Certifications</h2>
      <div className="cert-list reveal">
        {portfolioData.certifications.map((cert, idx) => {
          if (cert.url) {
            return (
              <a
                className="cert-item"
                key={idx}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ok">✓</span> {cert.name}
              </a>
            );
          }
          return (
            <div className="cert-item" key={idx}>
              <span className="ok">✓</span> {cert.name}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Certifications;

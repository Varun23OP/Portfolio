import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects">
      <p className="eyebrow reveal">select * from projects</p>
      <h2 className="section-title reveal">Projects</h2>
      <div className="proj-grid reveal">
        {portfolioData.projects.map((proj) => (
          <div className="proj-card" key={proj.id}>
            <p className="proj-query">
              SELECT * FROM projects WHERE name = <span className="str">'{proj.queryName}'</span>;
            </p>
            <div className="proj-title">{proj.title}</div>
            <p className="proj-desc">{proj.desc}</p>
            <div className="proj-tags">
              {proj.tags.map((tag, idx) => (
                <span className="chip" key={idx}>
                  {tag}
                </span>
              ))}
            </div>
            {proj.linkUrl && (
              <a
                className="proj-link"
                href={proj.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {proj.linkText}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

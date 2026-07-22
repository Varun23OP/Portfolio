import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience">
      <p className="eyebrow reveal">select * from experience order by start_date desc</p>
      <h2 className="section-title reveal">Experience</h2>

      <div className="reveal">
        {portfolioData.experience.map((item) => (
          <div className="exp-item" key={item.id}>
            <div className="exp-when">
              {item.when}
              <br />
              {item.location}
              {item.status && <div className="status">{item.status}</div>}
            </div>
            <div>
              <div className="exp-role">{item.role}</div>
              <div className="exp-org">{item.org}</div>
              <div className="exp-desc">
                <ul>
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

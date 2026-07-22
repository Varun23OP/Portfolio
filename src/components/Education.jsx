import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const { education, languages } = portfolioData;

  return (
    <section id="education">
      <p className="eyebrow reveal">select * from education</p>
      <h2 className="section-title reveal">Education</h2>
      <div className="edu-row reveal">
        <div>
          <div className="edu-title">{education.degree}</div>
          <div className="edu-org">{education.institution}</div>
        </div>
        <div className="edu-meta">
          {education.duration}
          <br />
          {education.location}
          <br />
          CGPA <span className="cgpa">{education.cgpa}</span>
        </div>
      </div>

      <div style={{ marginTop: '26px' }}>
        <p className="eyebrow reveal">select language from languages</p>
        <div className="lang-row reveal">
          {languages.map((lang, idx) => (
            <span className="chip" key={idx}>
              {lang}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

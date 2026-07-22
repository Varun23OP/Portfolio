import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills">
      <p className="eyebrow reveal">describe skills</p>
      <h2 className="section-title reveal">Skills</h2>
      <div className="schema reveal">
        {portfolioData.skillsSchema.map((col, idx) => (
          <div className="schema-col" key={idx}>
            <div className="schema-head">
              {col.head} <span className="type">{col.type}</span>
            </div>
            <div className="schema-rows">
              {col.chips.map((chip, cIdx) => (
                <span className="chip" key={cIdx}>
                  {chip}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

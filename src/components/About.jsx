import { portfolioData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about">
      <p className="eyebrow reveal">summary</p>
      <h2 className="section-title reveal">About</h2>
      <div className="about-block reveal">
        {portfolioData.about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
};

export default About;

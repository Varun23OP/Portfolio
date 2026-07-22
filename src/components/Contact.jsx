import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const { email, github, linkedin, footer } = portfolioData;

  return (
    <footer id="contact">
      <div className="footer-inner reveal">
        <p className="footer-query">
          {footer.queryComment}
          <br />
          {footer.sqlInsert}
        </p>
        <div className="footer-links">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            github.com/Varun23OP
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            linkedin.com/in/varun-vishwakarma-b563731b2
          </a>
        </div>
        <p className="footer-note">{footer.location}</p>
      </div>
    </footer>
  );
};

export default Contact;

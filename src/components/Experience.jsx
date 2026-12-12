import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import {
  education,
  earlierRoles,
  experiences,
  profile,
} from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="section surface-light">
      <div className="container">
        <div className="exp__top">
          <div>
            <span className="eyebrow">05 / Career Track</span>
            <h2 className="section-heading">
              14+ years across Healthcare, FinTech, Insurance &amp; Logistics.
            </h2>
          </div>

          <a
            href={profile.cvUrl}
            id="experience-download-cv"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary-light"
          >
            <Download size={16} />
            Download Full CV (PDF)
          </a>
        </div>

        <div className="timeline">
          {experiences.map((role, index) => (
            <motion.article
              key={role.id}
              className="timeline-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <div className="timeline-item__left">
                <span className="timeline-item__period">{role.period}</span>
                <div className="timeline-item__logo-wrap">
                  <img
                    src={role.logo}
                    alt={`${role.company} logo`}
                    loading="lazy"
                  />
                </div>
              </div>

              <div>
                <div className="timeline-item__header">
                  <h3 className="timeline-item__role">{role.title}</h3>
                  <span className="timeline-item__company">{role.company}</span>
                </div>

                <p className="timeline-item__summary">{role.summary}</p>

                <ul className="timeline-item__bullets">
                  {role.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="tag-list">
                  {role.skills.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="ledger-grid">
          <div>
            <h3 className="ledger-heading">
              Earlier Engineering Foundations (2011 – 2016)
            </h3>
            <div className="ledger-list">
              {earlierRoles.map((item) => (
                <div className="ledger-row" key={item.company}>
                  <span className="ledger-row__period">{item.period}</span>
                  <div>
                    <div className="ledger-row__title">
                      {item.title} · {item.company}
                    </div>
                    <div className="ledger-row__sub">{item.focus}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="ledger-heading">Education</h3>
            <div className="ledger-list">
              {education.map((item) => (
                <div className="ledger-row" key={item.degree}>
                  <span className="ledger-row__period">{item.period}</span>
                  <div>
                    <div className="ledger-row__title">{item.degree}</div>
                    <div className="ledger-row__sub">{item.institution}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

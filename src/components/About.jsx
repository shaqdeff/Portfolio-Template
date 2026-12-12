import { motion } from 'framer-motion';
import { aboutStory } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="section surface-light">
      <div className="container">
        <div className="about__grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">{aboutStory.eyebrow}</span>
            <h2 className="section-heading">{aboutStory.heading}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <p className="about__lead">{aboutStory.lead}</p>
            <div className="about__body">
              {aboutStory.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="pillars">
          {aboutStory.pillars.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              className="pillar"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <span className="pillar__num">{pillar.number}</span>
              <h3 className="pillar__title">{pillar.title}</h3>
              <p className="pillar__desc">{pillar.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

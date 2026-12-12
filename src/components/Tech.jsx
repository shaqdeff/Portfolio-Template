import { motion } from 'framer-motion';
import { techCategories } from '../data/portfolioData';

const Tech = () => {
  return (
    <section id="stack" className="section surface-dark">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">04 / Technical Stack</span>
          <h2 className="section-heading">
            Depth across enterprise backends, modern web, cloud, and AI tooling.
          </h2>
          <p className="section-intro">
            Built through 14+ years of shipping regulated enterprise platforms
            and high-growth FinTech products—now supercharged with AI-assisted
            engineering practices.
          </p>
        </div>

        <div className="stack__grid">
          {techCategories.map((category, index) => (
            <motion.article
              key={category.id}
              className={`stack-card ${
                index === 0 ? 'stack-card--featured' : ''
              }`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <div>
                <h3 className="stack-card__title">{category.title}</h3>
                <p className="stack-card__sub">{category.subtitle}</p>
              </div>

              <div className="stack-card__chips">
                {category.items.map((item) => (
                  <span className="stack-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tech;
